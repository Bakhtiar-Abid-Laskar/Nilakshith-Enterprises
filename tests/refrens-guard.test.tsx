// DO NOT MODIFY: Refrens banner is frozen
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer } from '@/components/Footer';

const EXPECTED_SNIPPET_SHA256 =
  '1ea7c7202c86b76fb36fa3dacc7e7981aa3ab725873fa269a610943c813c1766';
const EXPECTED_IMAGE_SHA256 =
  'b1fb57c8422c884b1e118577772cf7a601ca12f9c32bf14b88df89d17481ed18';

describe('Refrens footer banner freeze guard', () => {
  it('matches the frozen refrens-banner.html SHA-256 byte-for-byte', () => {
    const snippetPath = path.join(
      process.cwd(),
      'src',
      'components',
      'footer',
      'refrens-banner.html'
    );
    const bytes = fs.readFileSync(snippetPath);
    const actualSha256 = crypto.createHash('sha256').update(bytes).digest('hex');
    expect(bytes.length).toBe(426);
    expect(actualSha256).toBe(EXPECTED_SNIPPET_SHA256);
  });

  it('matches public/assets/img/refrens-accounting-software.webp SHA-256 byte-for-byte', () => {
    const imgPath = path.join(
      process.cwd(),
      'public',
      'assets',
      'img',
      'refrens-accounting-software.webp'
    );
    const bytes = fs.readFileSync(imgPath);
    const actualSha256 = crypto.createHash('sha256').update(bytes).digest('hex');
    expect(bytes.length).toBe(216950);
    expect(actualSha256).toBe(EXPECTED_IMAGE_SHA256);
  });

  it('renders the exact Refrens anchor and image inside Footer', () => {
    const { container } = render(<Footer />);
    const wrapper = container.querySelector('.footer__powered-by');
    expect(wrapper).not.toBeNull();

    const anchor = wrapper?.querySelector('a');
    expect(anchor?.getAttribute('href')).toBe(
      'https://www.refrens.com/free-accounting-software'
    );
    expect(anchor?.getAttribute('target')).toBe('_blank');
    expect(anchor?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(anchor?.getAttribute('aria-label')).toBe(
      'Accounting Software Powered by Refrens'
    );

    const img = anchor?.querySelector('img');
    expect(img?.getAttribute('src')).toBe('/assets/img/refrens-accounting-software.webp');
    expect(img?.getAttribute('alt')).toBe('Accounting Software Powered by Refrens');
    expect(img?.getAttribute('class')).toBe('footer__refrens-badge');
    expect(img?.getAttribute('loading')).toBe('lazy');
    expect(img?.getAttribute('width')).toBe('100');
    expect(img?.getAttribute('height')).toBe('36');
  });
});
