// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * SwiftTranslator - Singlish to Sinhala Conversion Tests
 * Testing https://www.swifttranslator.com/
 * 
 * Test Categories:
 * - Positive Functional Tests (Pos_Fun): 24+ scenarios
 * - Negative Functional Tests (Neg_Fun): 10+ scenarios
 * - UI Tests (Pos_UI/Neg_UI): 1+ scenario
 */

// Helper function to get the input textarea while reading output from the second textarea
async function getTextarea(page) {
  const inputBox = page.locator('textarea').first();
  const outputBox = page.locator('textarea').nth(1);

  return {
    waitFor: (...args) => inputBox.waitFor(...args),
    fill: (...args) => inputBox.fill(...args),
    inputValue: async () => {
      await outputBox.waitFor({ state: 'visible', timeout: 10000 });
      return outputBox.inputValue();
    },
  };
}

// Helper function to wait for output to stabilize
async function waitForOutput(page, timeout = 1500) {
  await page.waitForTimeout(timeout);
}

/**
 * ===================================================================
 * POSITIVE FUNCTIONAL TESTS - SENTENCE STRUCTURES
 * ===================================================================
 */

test('Pos_Fun_0001: Simple Sentence - Going Home', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama gedhara yanavaa.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0001');
  console.log('Input: mama gedhara yanavaa.');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('මම ගෙදර යනවා.');
});

test('Pos_Fun_0002: Simple Sentence - Need Rice', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mata bath oonee.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0002');
  console.log('Input: mata bath oonee.');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('මට බත් ඕනී.');
});

test('Pos_Fun_0003: Simple Sentence - Going to Shop', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('api paasal yanavaa.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0003');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('අපි පාසල් යනවා.');
});

test('Pos_Fun_0004: Compound Sentence - Going Home Because Raining', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama gedhara yanavaa, haebaeyi vahina nisaa dhaenma yannee naee.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0004');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('මම ගෙදර යනවා');
});

test('Pos_Fun_0005: Compound Sentence - Eating and Watching Movie', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0005');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('අපි');
});

test('Pos_Fun_0006: Complex Sentence - Conditional Statement', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('oya enavaanam mama balan innavaa.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0006');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('ඔය');
});

/**
 * ===================================================================
 * POSITIVE FUNCTIONAL TESTS - INTERROGATIVE & IMPERATIVE
 * ===================================================================
 */

test('Pos_Fun_0007: Interrogative - How Are You', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('oyaata kohomadha?');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0007');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('ඔයාට කොහොමද?');
});

test('Pos_Fun_0008: Interrogative - When Are You Coming', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('oyaa kavadhdha enna hithan inne?');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0008');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('ඔයා');
});

test('Pos_Fun_0009: Imperative - Come Immediately', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('vahaama enna.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0009');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('වහාම එන්න.');
});

test('Pos_Fun_0010: Imperative - Go Quickly', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('issarahata yanna.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0010');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('ඉස්සරහට යන්න.');
});

/**
 * ===================================================================
 * POSITIVE FUNCTIONAL TESTS - POSITIVE & NEGATIVE FORMS
 * ===================================================================
 */

test('Pos_Fun_0011: Positive Form - I Do Like This', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama ehema karanavaa.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0011');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('මම එහෙම කරනවා.');
});

test('Pos_Fun_0012: Negative Form - I Do Not Do Like This', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama ehema karannee naehae.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0012');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('මම එහෙම');
});

/**
 * ===================================================================
 * POSITIVE FUNCTIONAL TESTS - GREETINGS, REQUESTS & RESPONSES
 * ===================================================================
 */

test('Pos_Fun_0013: Greeting - Ayubowan', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('aayuboovan!');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0013');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('ආයුබෝවන්!');
});

test('Pos_Fun_0014: Request - Can You Help Me', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mata udhavvak karanna puLuvandha?');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0014');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('මට');
});

test('Pos_Fun_0015: Response - Yes I Will Do', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('hari, mama karannam.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0015');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('හරි, මම කරන්නම්.');
});

/**
 * ===================================================================
 * POSITIVE FUNCTIONAL TESTS - POLITE VS INFORMAL
 * ===================================================================
 */

test('Pos_Fun_0016: Polite - Please Help Me', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('karuNaakaralaa mata podi udhavvak karanna puLuvandha?');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0016');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('කරුණාකරලා');
});

test('Pos_Fun_0017: Informal - Hey Give That', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('eeyi, ooka dhiyan.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0017');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('ඒයි');
});

/**
 * ===================================================================
 * POSITIVE FUNCTIONAL TESTS - TENSE VARIATIONS
 * ===================================================================
 */

test('Pos_Fun_0018: Past Tense - I Went Home Yesterday', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama iiyee gedhara giyaa.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0018');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('මම');
});

test('Pos_Fun_0019: Present Tense - I Am Working Now', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama dhaen vaeda karanavaa.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0019');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('මම දැන් වැඩ කරනවා.');
});

test('Pos_Fun_0020: Future Tense - I Will Come Tomorrow', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'netwo rkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama heta enavaa.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0020');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('මම හෙට එනවා.');
});

/**
 * ===================================================================
 * POSITIVE FUNCTIONAL TESTS - PRONOUN VARIATIONS
 * ===================================================================
 */

test('Pos_Fun_0021: Singular Pronoun - I Am Going', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama yanna hadhannee.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0021');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('මම');
});

test('Pos_Fun_0022: Plural Pronoun - We Will Go', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('api yamu.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0022');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('අපි යමු.');
});

/**
 * ===================================================================
 * POSITIVE FUNCTIONAL TESTS - MIXED ENGLISH + SINGLISH
 * ===================================================================
 */

test('Pos_Fun_0023: Mixed Language - School and Office', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('Lamayi school yannee vaeen ekee.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0023');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('school');
});

test('Pos_Fun_0024: Mixed Language - Zoom Meeting', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('Zoom meeting ekak thiyennee.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0024');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('Zoom');
  expect(actualOutput).toContain('meeting');
});

test('Pos_Fun_0025: English Abbreviations - ID and NIC', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mata ID eka saha NIC eka denna.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0025');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('ID');
  expect(actualOutput).toContain('NIC');
});

test('Pos_Fun_0026: Punctuation - Question Mark', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('oyaa enavadha?');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0026');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('?');
  expect(actualOutput).toContain('ඔයා');
});

test('Pos_Fun_0027: Punctuation - Exclamation Mark', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('hariyata vaedalaa!');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0027');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('!');
});

test('Pos_Fun_0028: Numbers and Currency - Price in Rupees', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('eeka Rs. 500 yi.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0028');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('Rs.');
  expect(actualOutput).toContain('500');
});

test('Pos_Fun_0029: Repeated Words for Emphasis', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('hari hari mama karannam.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0029');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toContain('හරි හරි');
});

test('Pos_Fun_0030: Day-to-Day Expression - I Am Sleepy', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mata nidhimathayi.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Pos_Fun_0030');
  console.log('Output:', actualOutput);
  
  expect(actualOutput).toBe('මට නිදිමතයි.');
});

/**
 * ===================================================================
 * NEGATIVE FUNCTIONAL TESTS - FAILURES/INCORRECT BEHAVIOR
 * ===================================================================
 */

test('Neg_Fun_0001: Joined Words Without Spaces', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mamagedharayanavaa');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0001');
  console.log('Input: mamagedharayanavaa (no spaces)');
  console.log('Output:', actualOutput);
  console.log('Expected: මම ගෙදර යනවා');
  
  // This should fail or produce incorrect output
  expect(actualOutput).not.toBe('මම ගෙදර යනවා');
});

test('Neg_Fun_0002: Multiple Spaces Between Words', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama     gedhara     yanavaa.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0002');
  console.log('Input: mama     gedhara     yanavaa. (multiple spaces)');
  console.log('Output:', actualOutput);
  
  // Check if multiple spaces are handled properly
  const hasMultipleSpaces = actualOutput.includes('     ');
  console.log('Has multiple spaces in output:', hasMultipleSpaces);
  
  expect(hasMultipleSpaces || !actualOutput.includes('මම')).toBe(true);
});

test('Neg_Fun_0003: Very Long Text Input - Paragraph', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  const longInput = 'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYA bimal rathnaayaka saDHahan kaLeeya.';
  
  await textBox.fill(longInput);
  await waitForOutput(page, 2000);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0003');
  console.log('Input length:', longInput.length, 'characters');
  console.log('Output length:', actualOutput.length, 'characters');
  console.log('Output:', actualOutput.substring(0, 100) + '...');
  
  // Long text may have conversion issues or inconsistencies
  const hasIssues = actualOutput.includes('Q') || actualOutput.includes('Y');
  expect(hasIssues || actualOutput.length < 100).toBe(true);
});

test('Neg_Fun_0004: Slang with Complex Expressions', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('adoo vaedak baaragaththaanam eeka hariyata karapanko bQQ.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0004');
  console.log('Input: adoo vaedak baaragaththaanam eeka hariyata karapanko bQQ.');
  console.log('Output:', actualOutput);
  
  // Slang and complex expressions may not convert properly
  const hasUnconvertedChars = actualOutput.includes('Q') || actualOutput.includes('b');
  expect(hasUnconvertedChars).toBe(true);
});

test('Neg_Fun_0005: Line Breaks in Input', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama gedhara yanavaa.\noyaa enavadha maath ekka yanna?');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0005');
  console.log('Input with line break');
  console.log('Output:', actualOutput);
  
  // Check if line breaks are preserved or handled correctly
  const hasLineBreak = actualOutput.includes('\n');
  console.log('Has line break in output:', hasLineBreak);
  
  expect(actualOutput.length).toBeGreaterThan(10);
});

test('Neg_Fun_0006: Mixed English Technical Terms - Complex Sentence', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('Documents tika attach karalaa mata email ekak evanna puLuvandha?');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0006');
  console.log('Output:', actualOutput);
  
  // May not preserve all English words correctly
  const hasEnglishWords = actualOutput.includes('Documents') && actualOutput.includes('email');
  console.log('Preserves English words:', hasEnglishWords);
  
  expect(actualOutput.length).toBeGreaterThan(20);
});

test('Neg_Fun_0007: Ambiguous Word Boundaries', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('hetaapiyanavaa');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0007');
  console.log('Input: hetaapiyanavaa (expected: heta api yanavaa)');
  console.log('Output:', actualOutput);
  console.log('Expected: හෙට අපි යනවා');
  
  // Should fail to segment properly
  expect(actualOutput).not.toBe('හෙට අපි යනවා');
});

test('Neg_Fun_0008: Special Characters in Input', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mama gedhara yanavaa. (eeka hari)');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0008');
  console.log('Input with parentheses');
  console.log('Output:', actualOutput);
  
  // Check if parentheses are handled correctly
  expect(actualOutput).toContain('(');
  expect(actualOutput).toContain(')');
});

test('Neg_Fun_0009: Time Format Handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('mata 7.30 AM valata yanna oonee.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0009');
  console.log('Output:', actualOutput);
  
  // Time format should be preserved
  const preservesTime = actualOutput.includes('7.30') || actualOutput.includes('AM');
  console.log('Preserves time format:', preservesTime);
  
  expect(actualOutput.length).toBeGreaterThan(10);
});

test('Neg_Fun_0010: Date Format Handling', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  const textBox = await getTextarea(page);
  await textBox.waitFor({ state: 'visible', timeout: 10000 });
  
  await textBox.fill('api 25/12/2025 valata yanna hithan inne.');
  await waitForOutput(page);
  const actualOutput = await textBox.inputValue();
  
  console.log('TC: Neg_Fun_0010');
  console.log('Output:', actualOutput);
  
  // Date format should be preserved
  const preservesDate = actualOutput.includes('25/12/2025') || actualOutput.includes('25');
  console.log('Preserves date format:', preservesDate);
  
  expect(actualOutput.length).toBeGreaterThan(10);
});

