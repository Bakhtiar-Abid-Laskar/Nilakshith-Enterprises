import { expect, test } from '@playwright/test';

test.describe('Premium Navy redesign verification', () => {
  test('No horizontal overflow across all required widths (320 to 1920)', async ({ page }) => {
    const widths = [320, 360, 390, 768, 1024, 1280, 1440, 1920];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ['/', '/services', '/cctv-security', '/contact']) {
        await page.goto(route);
        const hasOverflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });
        expect(hasOverflow, `Horizontal overflow on ${route} at ${width}px`).toBe(false);
      }
    }
  });

  test('On-site address fields are conditional on service selection', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('#form-onsite-address')).toHaveCount(0);

    await page.locator('#form-service').selectOption('Website Design & Development');
    await expect(page.locator('#form-onsite-address')).toHaveCount(0);

    await page.locator('#form-service').selectOption('Mobile App Development');
    await expect(page.locator('#form-onsite-address')).toHaveCount(0);

    await page.locator('#form-service').selectOption('CCTV & Security Surveillance Solutions');
    await expect(page.locator('#form-onsite-address')).toBeVisible();

    await page.locator('#form-service').selectOption('Solar Energy Solutions');
    await expect(page.locator('#form-onsite-address')).toBeVisible();
  });

  test('Dark dashed frame has solid navy background, mobile details are collapsed, and sticky bar hides near form after navigation', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const darkFrameBg = await page
      .locator('.ds-dashed-frame--dark')
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(darkFrameBg).toBe('rgb(11, 22, 40)');

    const firstDetails = page.locator('.ne-deepdive-mobile-details').first();
    await expect(firstDetails).toBeVisible();
    await expect(firstDetails).not.toHaveAttribute('open', '');
    await firstDetails.locator('summary').click();
    await expect(firstDetails).toHaveAttribute('open', '');

    await page.goto('/services');
    await page.locator('#sticky-mobile-cta a[href="/contact"]').click();
    await page.waitForURL('**/contact');
    await page.locator('#enquiry-form').scrollIntoViewIfNeeded();
    await expect(page.locator('#sticky-mobile-cta')).toHaveClass(/is-hidden/);
  });
});
