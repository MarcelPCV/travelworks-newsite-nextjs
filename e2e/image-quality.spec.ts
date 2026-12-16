import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });

test('large product images select high-density variants', async ({ page }) => {
  await page.goto('/travel-agency-software/tour-online');

  const image = page.locator('img[src*="bundle3-touronline.webp"]');
  await image.scrollIntoViewIfNeeded();
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute('sizes', '(max-width: 1500px) 100vw, 1500px');
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
    .toBe(true);

  const imageUrl = new URL(await image.evaluate((img: HTMLImageElement) => img.currentSrc));
  expect(imageUrl.searchParams.get('q')).toBe('100');
  expect(Number(imageUrl.searchParams.get('w'))).toBeGreaterThanOrEqual(2880);
  expect(Number(imageUrl.searchParams.get('w'))).toBeLessThanOrEqual(3200);
});

test('homepage hero and showcase use higher-quality responsive images', async ({ page }) => {
  await page.goto('/');

  const hero = page.locator('img[src*="travelworks-technology-solutions-travel-agencies.webp"]');
  await expect(hero).toHaveAttribute('sizes', '(max-width: 1600px) 100vw, 1600px');
  await expect(hero).toHaveAttribute('srcset', /q=100/);

  const showcase = page.locator('img[src*="travelworks_bundle_home_en.webp"]');
  await expect(showcase).toHaveAttribute('sizes', '(max-width: 1024px) 100vw, 1024px');
  await expect(showcase).toHaveAttribute('srcset', /q=100/);

  const feature = page.locator(
    'img[src*="travelworks-pcvoyages-feature-backoffice.webp"]',
  );
  await expect(feature).toHaveAttribute('srcset', /q=100/);
});

test('smaller image blocks retain their width limit', async ({ page }) => {
  await page.goto('/travel-agency-software/trip-details');
  const image = page.locator('img[src*="colors-en.png"]');
  await expect(image).toHaveAttribute('sizes', '(max-width: 500px) 100vw, 500px');
});

test('optimized images retain support for the previous quality', async ({ request }) => {
  const url =
    '/_next/image?url=%2Fimages%2Fpages%2Fhome%2Fplatform-showcase%2Ftravelworks_bundle_home_en.webp&w=640';

  for (const quality of [75, 85, 100]) {
    const response = await request.get(`${url}&q=${quality}`, {
      headers: { Accept: 'image/webp' },
    });
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('image/webp');
  }
});
