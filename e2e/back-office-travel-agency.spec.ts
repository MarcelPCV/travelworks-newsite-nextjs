import { devices, expect, test } from '@playwright/test';

test.use({ ...devices['iPhone 13'] });

test.beforeEach(async ({ page }) => {
  await page.route('**/*', (route) =>
    new URL(route.request().url()).hostname === 'localhost' ? route.continue() : route.abort(),
  );
});

const locales = [
  {
    path: '/travel-agency-software/back-office-travel-agency',
    label: 'Reports Features',
    destination: '/travel-agency-software/dashboard-reports',
    tripLabel: "Discover Trip n'Touch",
    tripDestination: '/travel-agency-software/trip-n-trouch',
  },
  {
    path: '/fr/logiciel-agence-voyage/back-office-agence-voyage',
    label: 'Fonctionnalités du rapport',
    destination: '/fr/logiciel-agence-voyage/tableau-de-bord-rapports',
    tripLabel: "Découvrir Trip n'Touch",
    tripDestination: '/fr/logiciel-agence-voyage/trip-n-trouch',
  },
  {
    path: '/en-au/travel-agency-software/back-office-travel-agency',
    label: 'Reports Features',
    destination: '/en-au/travel-agency-software/dashboard-reports',
    tripLabel: "Discover Trip n'Touch",
    tripDestination: '/en-au/travel-agency-software/trip-n-trouch',
  },
];

for (const { path, label, destination, tripLabel, tripDestination } of locales) {
  test(`reports link keeps the locale for ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.getByTestId('consent-banner-reject-button').click();
    const button = page.getByRole('button', { name: label });
    await expect(button.locator('..')).toHaveAttribute('href', destination);
    await button.click();
    await expect(page).toHaveURL(destination);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test(`Trip n'Touch link keeps the locale for ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.getByTestId('consent-banner-reject-button').click();
    const button = page.getByRole('button', { name: tripLabel });
    await expect(button.locator('..')).toHaveAttribute('href', tripDestination);
    await button.click();
    await expect(page).toHaveURL(tripDestination);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}

test('defers the video request on mobile until the video is near the viewport', async ({ page }) => {
  let videoRequests = 0;
  await page.route('https://www.youtube-nocookie.com/**', (route) => {
    videoRequests++;
    return route.abort();
  });

  await page.goto(locales[0].path, { waitUntil: 'networkidle' });
  const video = page.locator('iframe[src*="youtube-nocookie.com"]');
  await expect(video).toHaveAttribute('loading', 'lazy');
  expect(videoRequests).toBe(0);

  await video.scrollIntoViewIfNeeded();
  await expect.poll(() => videoRequests).toBeGreaterThan(0);
});
