import { expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(
  page: import('@playwright/test').Page,
) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test.describe('mobile viewport', () => {
  test.skip(({ isMobile }) => !isMobile, 'Mobile Chromium only');

  test('opens, uses, and closes the collapsed menu with accessible state', async ({
    page,
  }) => {
    await page.goto('/');

    const menuButton = page.getByRole('button', {
      name: /toggle menu/i,
      exact: true,
    });
    await expect(menuButton).toBeVisible();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const mobileNav = page.getByRole('navigation', { name: 'Main menu' });
    await expect(
      mobileNav.getByRole('link', { name: 'Destinations', exact: true }),
    ).toBeVisible();

    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(mobileNav).toHaveCount(0);

    await menuButton.click();
    await page
      .getByRole('navigation', { name: 'Main menu' })
      .getByRole('link', { name: 'Destinations', exact: true })
      .click();
    await expect(page).toHaveURL(/\/destinations/);
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  test('booking calendar and form remain usable without horizontal overflow', async ({
    page,
  }) => {
    await page.goto('/book');
    await expectNoHorizontalOverflow(page);

    const heading = page.getByRole('heading', {
      name: 'Choose travel dates',
      level: 2,
    });
    await expect(heading).toBeVisible();
    const calendarCard = heading.locator('xpath=..');

    const nextMonth = calendarCard.getByRole('button', {
      name: 'Next month',
    });
    await expect(nextMonth).toBeEnabled();
    await nextMonth.click();

    const previousMonth = calendarCard.getByRole('button', {
      name: 'Previous month',
    });
    await expect(previousMonth).toBeEnabled();

    const enabledDays = calendarCard
      .locator('button:not([disabled])')
      .filter({ hasText: /^\d+$/ });
    await expect(enabledDays.first()).toBeVisible();
    await enabledDays.nth(0).click();
    await enabledDays.nth(1).click();

    await expect(calendarCard.getByText(/\d+ days?/, { exact: false })).toBeVisible();
    await expectNoHorizontalOverflow(page);

    await page.getByLabel('Region').selectOption({ index: 0 });
    await page.getByLabel('Travellers').fill('2');
    await page.getByLabel('Name').fill('Mobile Visitor');
    await page.getByLabel('Email').fill('mobile@example.com');
    await expect(page.getByRole('button', { name: 'Request this booking' })).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test('key pages do not overflow horizontally', async ({ page }) => {
    for (const path of ['/', '/destinations', '/book']) {
      await page.goto(path);
      await expectNoHorizontalOverflow(page);
    }
  });
});
