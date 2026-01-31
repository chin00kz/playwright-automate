// Quick test to understand how the translator works
const { test } = require('@playwright/test');

test('Inspect translator interface', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });

  // Take a screenshot
  await page.screenshot({ path: 'translator-page.png', fullPage: true });

  // Log all textareas
  const textareas = await page.locator('textarea').all();
  console.log('Number of textareas found:', textareas.length);

  for (let i = 0; i < textareas.length; i++) {
    const placeholder = await textareas[i].getAttribute('placeholder');
    const id = await textareas[i].getAttribute('id');
    const name = await textareas[i].getAttribute('name');
    console.log(`Textarea ${i}:`, { id, name, placeholder });
  }

  // Log all inputs
  const inputs = await page.locator('input[type="text"]').all();
  console.log('Number of text inputs found:', inputs.length);

  // Try a sample input and search for Sinhala output on the page
  if (textareas.length > 0) {
    await textareas[0].fill('mata bath oonee.');
    await page.waitForTimeout(1500);

    const sinhalaElements = await page.$$eval('*', (nodes) => {
      const sinhalaRegex = /[\u0D80-\u0DFF]/;
      return nodes
        .filter((n) => n && n.textContent && sinhalaRegex.test(n.textContent))
        .slice(0, 10)
        .map((n) => ({
          tag: n.tagName,
          id: n.id || null,
          className: n.className || null,
          text: n.textContent.trim().slice(0, 80),
        }));
    });

    console.log('Elements containing Sinhala text (first 10):', sinhalaElements);
  }

  // Wait to see the page
  await page.waitForTimeout(5000);
});
