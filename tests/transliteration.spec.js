const { test, expect } = require('@playwright/test');

test('Pos_Fun_0004: Simple Singular Sentence Transliteration', async ({ page }) => {
  // 1. Increase the navigation timeout in case the internet is slow
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });

  // 2. Use a more general locator if the ID is failing. 
  // Often, these translators use a <textarea>.
  const textBox = page.locator('textarea').first(); 
  
  // Wait for it to be visible before interacting
  await textBox.waitFor({ state: 'visible', timeout: 10000 });

  // 3. Enter Singlish text 
  await textBox.fill('mata bath oonee.'); 

  // 4. SwiftTranslator updates the value attribute in real-time 
  // We add a small delay to allow the real-time conversion to trigger
  await page.waitForTimeout(1000); 
  const actualOutput = await textBox.inputValue(); 
  
  console.log('Actual Output for Excel:', actualOutput);

  // 5. Validation for Status column
  expect(actualOutput).toBe('මට බත් ඕනී.'); 
});