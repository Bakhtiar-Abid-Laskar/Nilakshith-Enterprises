import { createRequire } from 'node:module';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(new URL('../package.json', import.meta.url));
const sharp = require('sharp');

const ROOT = process.cwd();
const MANIFEST_PATH = path.join(ROOT, 'content', 'assets-manifest.json');
const OUT_PROJECTS_DIR = path.join(ROOT, 'public', 'images', 'projects');
const OUT_CERTS_DIR = path.join(ROOT, 'public', 'images', 'certificates');
const DATA_DIR = path.join(ROOT, 'src', 'data');

/**
 * Pixel redaction & safe-crop instructions evaluated solely against processed COPIES.
 * Coordinates are fractions (0..1) of rotated source dimensions so they stay resolution-independent.
 */
const COPY_TRANSFORMS = {
  'cert-cisco-networking-basics-2024': {
    blurs: [
      { x: 0.215, y: 0.735, w: 0.095, h: 0.13, label: 'Scan-to-Verify QR code' },
      { x: 0.535, y: 0.735, w: 0.25, h: 0.075, label: 'Signatory signature' },
    ],
  },
  'cert-apn-solar-distributor-appointment': {
    blurs: [
      { x: 0.84, y: 0.77, w: 0.12, h: 0.13, label: 'Authorized signatory signature overlapping seal' },
    ],
  },
  'cert-tgm-network-infrastructure-2023': {
    blurs: [
      { x: 0.215, y: 0.155, w: 0.135, h: 0.025, label: 'Certificate verification serial' },
      { x: 0.22, y: 0.74, w: 0.155, h: 0.024, label: 'Student registration ID' },
      { x: 0.7, y: 0.695, w: 0.175, h: 0.06, label: 'Authorised signatory signature' },
    ],
  },
  'cert-tgm-ccna-2023': {
    blurs: [
      { x: 0.215, y: 0.155, w: 0.135, h: 0.025, label: 'Certificate verification serial' },
      { x: 0.22, y: 0.74, w: 0.155, h: 0.024, label: 'Student registration ID' },
      { x: 0.7, y: 0.695, w: 0.175, h: 0.06, label: 'Authorised signatory signature' },
    ],
  },
  'cert-tgm-palo-alto-firewall-2023': {
    blurs: [
      { x: 0.215, y: 0.155, w: 0.135, h: 0.025, label: 'Certificate verification serial' },
      { x: 0.22, y: 0.74, w: 0.155, h: 0.024, label: 'Student registration ID' },
      { x: 0.7, y: 0.695, w: 0.175, h: 0.06, label: 'Authorised signatory signature' },
    ],
  },
  'photo-wall-rack-switches-router': {
    crop: { x: 0.095, y: 0.0, w: 0.905, h: 0.97, label: 'Crop fingers & floor cord clutter on left/bottom' },
    blurs: [
      { x: 0.62, y: 0.175, w: 0.23, h: 0.065, label: 'Upper router hostname label' },
      { x: 0.565, y: 0.4, w: 0.24, h: 0.045, label: 'Lower router hostname label' },
      { x: 0.035, y: 0.87, w: 0.06, h: 0.125, label: 'Vertical distributor cabinet sticker' },
    ],
  },
  'photo-ap-switch-bench-testing': {
    crop: { x: 0.03, y: 0.08, w: 0.85, h: 0.72, label: 'Crop foreground knees, plastic bottle & desk slip' },
  },
  'photo-twin-wall-network-cabinets': {
    blurs: [
      { x: 0.17, y: 0.335, w: 0.17, h: 0.065, label: 'Internal rack identifier label' },
    ],
  },
};

const ASSET_SLUGS = {
  'photo-ceiling-wifi-ap-conduit': 'corridor-ceiling-wireless-ap-conduit',
  'photo-wall-rack-switches-router': 'wall-mount-network-rack-aruba-fiber',
  'photo-solar-rooftop-array-red-tin': 'rooftop-mono-perc-solar-array-installation',
  'photo-engineer-structured-rack-cctv': 'structured-42u-rack-and-cctv-monitor',
  'photo-ap-switch-bench-testing': 'cisco-ap-dlink-switch-commissioning-bench',
  'photo-twin-wall-network-cabinets': 'dual-wall-mount-network-rack-cabinets',
  'photo-server-room-dual-racks': 'enterprise-server-room-dual-42u-racks',
  'photo-wall-mounted-wireless-ap-casing': 'wall-mounted-wifi-ap-pvc-trunking',
  'recognition-airtel-authorised-partner-poster': 'airtel-authorised-partner-nilakshith-enterprise',
  'photo-dressed-42u-floor-rack': 'dressed-42u-server-rack-cat6-fiber',
  'photo-solar-inverter-bos-wall': 'k-solare-inverter-acdb-dcdb-net-meter-wall',
  'cert-cisco-networking-basics-2024': 'cisco-networking-basics-certificate-2024',
  'cert-apn-solar-distributor-appointment': 'apn-solar-distributor-partner-certificate',
  'cert-tgm-network-infrastructure-2023': 'tgm-network-infrastructure-training-2023',
  'cert-tgm-ccna-2023': 'tgm-ccna-network-associate-training-2023',
  'cert-tgm-palo-alto-firewall-2023': 'tgm-palo-alto-firewall-training-2023',
};

const PROJECT_WIDTHS = [480, 768, 1200, 1920];
const CERT_WIDTHS = [640, 1200];

function sha256File(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

async function applyCropAndRedactions(sourcePath, transformCfg) {
  let base = sharp(sourcePath).rotate();
  const baseMeta = await base.metadata();
  let curW = baseMeta.width;
  let curH = baseMeta.height;

  // Apply crop first (normalized to original oriented dimensions)
  if (transformCfg?.crop) {
    const { x, y, w, h } = transformCfg.crop;
    const left = Math.max(0, Math.round(x * curW));
    const top = Math.max(0, Math.round(y * curH));
    const width = Math.min(curW - left, Math.round(w * curW));
    const height = Math.min(curH - top, Math.round(h * curH));
    const croppedBuf = await base.extract({ left, top, width, height }).toBuffer();
    base = sharp(croppedBuf);
    const croppedMeta = await base.metadata();
    curW = croppedMeta.width;
    curH = croppedMeta.height;
  }

  let workingBuf = await base.toBuffer();

  // Composite heavy blurred patches over flagged sensitive coordinates
  if (transformCfg?.blurs?.length) {
    const composites = [];
    for (const box of transformCfg.blurs) {
      const left = Math.max(0, Math.round(box.x * curW));
      const top = Math.max(0, Math.round(box.y * curH));
      const width = Math.max(8, Math.min(curW - left, Math.round(box.w * curW)));
      const height = Math.max(8, Math.min(curH - top, Math.round(box.h * curH)));

      // Extract patch, downscale -> heavy Gaussian blur -> resize back for irreversible redaction
      const patchBuf = await sharp(workingBuf)
        .extract({ left, top, width, height })
        .resize(Math.max(4, Math.round(width / 10)), Math.max(4, Math.round(height / 10)), {
          fit: 'fill',
        })
        .resize(width, height, { kernel: 'nearest' })
        .blur(8)
        .toBuffer();

      composites.push({ input: patchBuf, left, top });
    }
    workingBuf = await sharp(workingBuf).composite(composites).toBuffer();
  }

  return { buffer: workingBuf, width: curW, height: curH };
}

async function createBlurDataUrl(buffer, width, height) {
  const aspect = height / width;
  const thumbW = 16;
  const thumbH = Math.max(8, Math.round(thumbW * aspect));
  const thumb = await sharp(buffer)
    .resize(thumbW, thumbH, { fit: 'fill' })
    .webp({ quality: 45 })
    .toBuffer();
  return `data:image/webp;base64,${thumb.toString('base64')}`;
}

async function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

  // Capture source checksums BEFORE reading/processing to prove originals remain byte-identical
  const sourceChecksumsBefore = new Map();
  for (const asset of manifest.assets) {
    sourceChecksumsBefore.set(asset.sourcePath, sha256File(asset.sourcePath));
  }

  fs.mkdirSync(OUT_PROJECTS_DIR, { recursive: true });
  fs.mkdirSync(OUT_CERTS_DIR, { recursive: true });
  fs.mkdirSync(DATA_DIR, { recursive: true });

  // Clean previous outputs for full idempotency
  for (const dir of [OUT_PROJECTS_DIR, OUT_CERTS_DIR]) {
    for (const f of fs.readdirSync(dir)) {
      fs.unlinkSync(path.join(dir, f));
    }
  }

  const processedAssets = new Map();
  const reportRows = [];

  for (const asset of manifest.assets) {
    if (asset.status !== 'publish') {
      continue;
    }

    const slug = ASSET_SLUGS[asset.id] || asset.id;
    const isCert = asset.type === 'certificate';
    const outDir = isCert ? OUT_CERTS_DIR : OUT_PROJECTS_DIR;
    const urlBase = isCert ? '/images/certificates' : '/images/projects';
    const targetWidths = isCert ? CERT_WIDTHS : PROJECT_WIDTHS;

    const transformCfg = COPY_TRANSFORMS[asset.id];
    const { buffer, width: origW, height: origH } = await applyCropAndRedactions(
      asset.sourcePath,
      transformCfg
    );
    const blurDataURL = await createBlurDataUrl(buffer, origW, origH);

    const emittedWidths = targetWidths.filter((w) => w <= origW);
    if (emittedWidths.length === 0 || emittedWidths[emittedWidths.length - 1] < origW) {
      // Include one capped largest width <= 1920 when source isn't divisible by breakpoints
      const maxCap = Math.min(origW, isCert ? 1200 : 1920);
      if (!emittedWidths.includes(maxCap)) emittedWidths.push(maxCap);
    }
    emittedWidths.sort((a, b) => a - b);

    const variants = {};
    for (const w of emittedWidths) {
      const h = Math.round((origH * w) / origW);
      const webpName = `${slug}-${w}w.webp`;
      const avifName = `${slug}-${w}w.avif`;
      const webpPath = path.join(outDir, webpName);
      const avifPath = path.join(outDir, avifName);

      // Sharp strips all EXIF/ICC/XMP metadata automatically when .withMetadata() is NOT called
      await sharp(buffer)
        .resize(w, h, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: w >= 1200 ? 82 : 80, effort: 5 })
        .toFile(webpPath);

      await sharp(buffer)
        .resize(w, h, { fit: 'inside', withoutEnlargement: true })
        .avif({ quality: w >= 1200 ? 64 : 62, effort: 4 })
        .toFile(avifPath);

      const webpMeta = await sharp(webpPath).metadata();
      if (webpMeta.exif || webpMeta.xmp || webpMeta.iptc) {
        throw new Error(`Metadata leak detected in ${webpPath}`);
      }

      variants[w] = {
        webp: `${urlBase}/${webpName}`,
        avif: `${urlBase}/${avifName}`,
        width: webpMeta.width,
        height: webpMeta.height,
        webpBytes: fs.statSync(webpPath).size,
        avifBytes: fs.statSync(avifPath).size,
      };
    }

    // Primary canonical asset copy for <Image src={...} />
    const primaryW = emittedWidths[emittedWidths.length - 1];
    const primaryVariant = variants[primaryW];
    const cardW = emittedWidths.find((w) => w >= 640 && w <= 1200) || primaryW;
    const cardVariant = variants[cardW];

    // Enforce size budgets (<200KB card, <500KB hero/large)
    if (cardVariant.webpBytes > 200 * 1024) {
      throw new Error(`Card asset exceeds 200KB: ${cardVariant.webp} (${cardVariant.webpBytes}B)`);
    }
    if (primaryVariant.webpBytes > 500 * 1024) {
      throw new Error(
        `Large asset exceeds 500KB: ${primaryVariant.webp} (${primaryVariant.webpBytes}B)`
      );
    }

    const record = {
      id: asset.id,
      slug,
      type: asset.type,
      category: asset.category,
      title: asset.title,
      description: asset.description,
      altText: asset.altText,
      caption: asset.caption,
      tags: asset.tags,
      groupId: asset.groupId,
      locationHint: asset.locationHint,
      dateHint: asset.dateHint,
      heroCandidate: Boolean(asset.heroCandidate),
      qualityScore: asset.qualityScore,
      redacted: Boolean(transformCfg?.blurs?.length || transformCfg?.crop),
      redactionNotes: [
        ...(transformCfg?.crop ? [transformCfg.crop.label] : []),
        ...(transformCfg?.blurs ? transformCfg.blurs.map((b) => b.label) : []),
      ],
      src: primaryVariant.webp,
      cardSrc: cardVariant.webp,
      avifSrc: primaryVariant.avif,
      width: primaryVariant.width,
      height: primaryVariant.height,
      blurDataURL,
      variants,
      ...(isCert
        ? {
            issuer: asset.issuer,
            recipient: asset.recipient,
            issueDate: asset.issueDate,
            expiryDate: asset.expiryDate,
            scope: asset.scope,
            sealsAndLogos: asset.sealsAndLogos || [],
            expiryStatus: asset.expiryStatus,
          }
        : {}),
    };

    processedAssets.set(asset.id, record);
    reportRows.push({
      id: asset.id,
      type: asset.type,
      slug,
      dims: `${primaryVariant.width}x${primaryVariant.height}`,
      cardKB: (cardVariant.webpBytes / 1024).toFixed(1),
      largeKB: (primaryVariant.webpBytes / 1024).toFixed(1),
      redacted: record.redacted,
    });
  }

  // Verify source folder SHA-256 checksums are 100% unchanged after run
  for (const [srcPath, beforeHash] of sourceChecksumsBefore.entries()) {
    const afterHash = sha256File(srcPath);
    if (beforeHash !== afterHash) {
      throw new Error(`CRITICAL: Source asset mutated! ${srcPath}`);
    }
  }

  // Build generated src/data/projects.ts & src/data/certificates.ts
  const projectRecords = [];
  for (const group of manifest.projectGroups || []) {
    const groupPhotos = group.assetIds
      .map((id) => processedAssets.get(id))
      .filter(Boolean);
    if (groupPhotos.length === 0) continue;

    const cover = processedAssets.get(group.coverAssetId) || groupPhotos[0];
    projectRecords.push({
      slug: group.suggestedSlug,
      groupId: group.groupId,
      title: group.title,
      category: group.category,
      locationHint: group.locationHint,
      cover,
      photos: groupPhotos,
    });
  }

  const certRecords = Array.from(processedAssets.values()).filter((a) => a.type === 'certificate');

  const projectsTs = `/* AUTO-GENERATED BY scripts/process-assets.mjs — DO NOT EDIT MANUALLY */

export interface ProcessedVariant {
  readonly webp: string;
  readonly avif: string;
  readonly width: number;
  readonly height: number;
  readonly webpBytes: number;
  readonly avifBytes: number;
}

export interface ProcessedProjectPhoto {
  readonly id: string;
  readonly slug: string;
  readonly type: 'project' | 'certificate';
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly altText: string;
  readonly caption: string;
  readonly tags: readonly string[];
  readonly groupId: string;
  readonly locationHint: string;
  readonly dateHint: string;
  readonly heroCandidate: boolean;
  readonly qualityScore: number;
  readonly redacted: boolean;
  readonly redactionNotes: readonly string[];
  readonly src: string;
  readonly cardSrc: string;
  readonly avifSrc: string;
  readonly width: number;
  readonly height: number;
  readonly blurDataURL: string;
  readonly variants: Record<number, ProcessedVariant>;
}

export interface ProcessedProjectGroup {
  readonly slug: string;
  readonly groupId: string;
  readonly title: string;
  readonly category: string;
  readonly locationHint: string;
  readonly cover: ProcessedProjectPhoto;
  readonly photos: readonly ProcessedProjectPhoto[];
}

export const GENERATED_PROJECT_PHOTOS: readonly ProcessedProjectPhoto[] = ${JSON.stringify(
    Array.from(processedAssets.values()).filter((a) => a.type === 'project'),
    null,
    2
  )} as const;

export const GENERATED_PROJECT_GROUPS: readonly ProcessedProjectGroup[] = ${JSON.stringify(
    projectRecords,
    null,
    2
  )} as const;
`;

  const certsTs = `/* AUTO-GENERATED BY scripts/process-assets.mjs — DO NOT EDIT MANUALLY */

export interface ProcessedCertificate {
  readonly id: string;
  readonly slug: string;
  readonly type: 'project' | 'certificate';
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly altText: string;
  readonly caption: string;
  readonly tags: readonly string[];
  readonly groupId: string;
  readonly locationHint: string;
  readonly dateHint: string;
  readonly heroCandidate: boolean;
  readonly qualityScore: number;
  readonly issuer: string;
  readonly recipient: string;
  readonly issueDate: string;
  readonly expiryDate: string;
  readonly scope: string;
  readonly sealsAndLogos: readonly string[];
  readonly expiryStatus: string;
  readonly redacted: boolean;
  readonly redactionNotes: readonly string[];
  readonly src: string;
  readonly cardSrc: string;
  readonly avifSrc: string;
  readonly width: number;
  readonly height: number;
  readonly blurDataURL: string;
  readonly variants: Record<
    number,
    {
      readonly webp: string;
      readonly avif: string;
      readonly width: number;
      readonly height: number;
      readonly webpBytes: number;
      readonly avifBytes: number;
    }
  >;
}

export const GENERATED_CERTIFICATES: readonly ProcessedCertificate[] = ${JSON.stringify(
    certRecords,
    null,
    2
  )} as const;
`;

  fs.writeFileSync(path.join(DATA_DIR, 'projects.ts'), projectsTs, 'utf8');
  fs.writeFileSync(path.join(DATA_DIR, 'certificates.ts'), certsTs, 'utf8');

  console.log('Processed assets summary:');
  console.table(reportRows);
  console.log(
    `Verified ${sourceChecksumsBefore.size} source SHA-256 checksums unchanged. Emitted ${projectRecords.length} project groups and ${certRecords.length} certificates.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
