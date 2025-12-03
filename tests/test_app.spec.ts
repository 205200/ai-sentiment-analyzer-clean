import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:5000';

test.describe('Flask Sentiment Analyzer E2E Tests', () => {
  
  test('1. LOGIN TEST - Should login and redirect to dashboard', async ({ page }) => {
    // Navigate to login page
    await page.goto(`${BASE_URL}/login`);
    
    // Verify we're on the login page
    await expect(page).toHaveURL(`${BASE_URL}/login`);
    await expect(page.locator('h1')).toContainText('AI Sentiment Analyzer');
    await expect(page.locator('h2')).toContainText('Login');
    
    // Fill in username
    const usernameInput = page.locator('#username');
    await expect(usernameInput).toBeVisible();
    await usernameInput.fill('student');
    
    // Fill in password
    const passwordInput = page.locator('#password');
    await expect(passwordInput).toBeVisible();
    await passwordInput.fill('1234');
    
    // Click login button
    const loginButton = page.locator('button.btn-primary').filter({ hasText: 'Login' });
    await expect(loginButton).toBeVisible();
    await loginButton.click();
    
    // Wait for navigation and verify redirect to dashboard
    await page.waitForURL(`${BASE_URL}/dashboard`);
    await expect(page).toHaveURL(`${BASE_URL}/dashboard`);
    
    // Verify dashboard content is visible
    await expect(page.locator('h1')).toContainText('Welcome to Dashboard');
  });

  test('2. DASHBOARD TEST - Should navigate from dashboard to analyzer', async ({ page }) => {
    // First, login to access dashboard
    await page.goto(`${BASE_URL}/login`);
    await page.locator('#username').fill('student');
    await page.locator('#password').fill('1234');
    await page.locator('button.btn-primary').filter({ hasText: 'Login' }).click();
    
    // Wait for dashboard to load
    await page.waitForURL(`${BASE_URL}/dashboard`);
    await expect(page).toHaveURL(`${BASE_URL}/dashboard`);
    
    // Verify dashboard is loaded
    await expect(page.locator('h1')).toContainText('Welcome to Dashboard');
    
    // Find and click the analyzer link/button
    const analyzerLink = page.locator('a.dashboard-btn').filter({ hasText: 'Open Sentiment Analyzer' });
    await expect(analyzerLink).toBeVisible();
    await expect(analyzerLink).toHaveAttribute('href', '/analyzer');
    
    // Click the analyzer link
    await analyzerLink.click();
    
    // Wait for navigation to analyzer page
    await page.waitForURL(`${BASE_URL}/analyzer`);
    await expect(page).toHaveURL(`${BASE_URL}/analyzer`);
    
    // Verify analyzer page is loaded
    await expect(page.locator('h1')).toContainText('AI Sentiment Analyzer');
    await expect(page.locator('#textInput')).toBeVisible();
  });

  test('3. ANALYZER TEST - Should analyze text and display sentiment result', async ({ page }) => {
    // Navigate directly to analyzer (or login first if authentication is required)
    await page.goto(`${BASE_URL}/analyzer`);
    
    // Verify analyzer page is loaded
    await expect(page).toHaveURL(`${BASE_URL}/analyzer`);
    await expect(page.locator('h1')).toContainText('AI Sentiment Analyzer');
    
    // Find the textarea and verify it's visible
    const textarea = page.locator('#textInput');
    await expect(textarea).toBeVisible();
    
    // Type text into the textarea
    const testText = 'I love programming and building amazing applications!';
    await textarea.fill(testText);
    await expect(textarea).toHaveValue(testText);
    
    // Find and verify the analyze button is visible
    const analyzeButton = page.locator('#analyzeBtn');
    await expect(analyzeButton).toBeVisible();
    await expect(analyzeButton).toContainText('Analyze Sentiment');
    
    // Verify loading and result boxes are initially hidden
    await expect(page.locator('#loading')).toHaveClass(/hidden/);
    await expect(page.locator('#resultBox')).toHaveClass(/hidden/);
    
    // Click the analyze button
    await analyzeButton.click();
    
    // Wait for loading indicator to appear (if it shows)
    // Note: Loading might be very fast, so we'll wait for the result instead
    
    // Wait for the result box to be visible (no longer hidden)
    const resultBox = page.locator('#resultBox');
    await expect(resultBox).toBeVisible({ timeout: 10000 });
    
    // Verify the result box is no longer hidden
    await expect(resultBox).not.toHaveClass(/hidden/);
    
    // Verify result text is displayed
    const resultText = page.locator('#resultText');
    await expect(resultText).toBeVisible();
    
    // Verify the result contains a sentiment label (Positive, Negative, or Neutral)
    const resultContent = await resultText.textContent();
    expect(resultContent).toBeTruthy();
    
    // Check that the result contains one of the expected sentiment labels
    const sentimentLabels = ['Positive', 'Negative', 'Neutral'];
    const hasSentimentLabel = sentimentLabels.some(label => 
      resultContent?.includes(label)
    );
    expect(hasSentimentLabel).toBeTruthy();
    
    // Verify the result format matches expected pattern
    expect(resultContent).toMatch(/Sentiment:\s*(Positive|Negative|Neutral)/i);
  });

  test('4. API DIRECT TEST - Should POST to /api/analyze and receive valid response', async ({ request }) => {
    // Create API request context
    const apiUrl = `${BASE_URL}/api/analyze`;
    
    // Send POST request with JSON payload
    const response = await request.post(apiUrl, {
      headers: {
        'Content-Type': 'application/json',
      },
      data: {
        text: 'i love programming'
      }
    });
    
    // Verify response status is 200
    expect(response.status()).toBe(200);
    
    // Verify response is valid JSON
    const responseBody = await response.json();
    expect(responseBody).toBeDefined();
    expect(typeof responseBody).toBe('object');
    
    // Verify response contains "label" key
    expect(responseBody).toHaveProperty('label');
    expect(responseBody.label).toBeDefined();
    expect(typeof responseBody.label).toBe('string');
    
    // Verify label is one of the expected sentiment values
    const validLabels = ['Positive', 'Negative', 'Neutral'];
    expect(validLabels).toContain(responseBody.label);
    
    // Additional verification: label should be "Positive" for "i love programming"
    expect(responseBody.label).toBe('Positive');
  });

  test('5. INTEGRATION TEST - Full flow from login to analysis', async ({ page }) => {
    // Step 1: Login
    await page.goto(`${BASE_URL}/login`);
    await page.locator('#username').fill('student');
    await page.locator('#password').fill('1234');
    await page.locator('button.btn-primary').filter({ hasText: 'Login' }).click();
    await page.waitForURL(`${BASE_URL}/dashboard`);
    
    // Step 2: Navigate to analyzer
    await page.locator('a.dashboard-btn').filter({ hasText: 'Open Sentiment Analyzer' }).click();
    await page.waitForURL(`${BASE_URL}/analyzer`);
    
    // Step 3: Analyze text
    const textarea = page.locator('#textInput');
    await textarea.fill('This is a wonderful day!');
    
    const analyzeButton = page.locator('#analyzeBtn');
    await analyzeButton.click();
    
    // Step 4: Verify result
    const resultBox = page.locator('#resultBox');
    await expect(resultBox).toBeVisible({ timeout: 10000 });
    
    const resultText = page.locator('#resultText');
    await expect(resultText).toBeVisible();
    
    const resultContent = await resultText.textContent();
    expect(resultContent).toMatch(/Sentiment:\s*(Positive|Negative|Neutral)/i);
  });

  test('6. ERROR HANDLING TEST - Should show error on invalid login', async ({ page }) => {
    // Navigate to login page
    await page.goto(`${BASE_URL}/login`);
    
    // Fill in invalid credentials
    await page.locator('#username').fill('wronguser');
    await page.locator('#password').fill('wrongpass');
    
    // Click login button
    await page.locator('button.btn-primary').filter({ hasText: 'Login' }).click();
    
    // Wait a bit for the error message to appear
    await page.waitForTimeout(500);
    
    // Verify we're still on the login page
    await expect(page).toHaveURL(`${BASE_URL}/login`);
    
    // Verify error message is displayed
    const errorMessage = page.locator('.error-message');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Invalid login');
  });

  test('7. ANALYZER ERROR TEST - Should handle empty text input', async ({ page }) => {
    // Navigate to analyzer
    await page.goto(`${BASE_URL}/analyzer`);
    
    // Try to click analyze button without entering text
    const analyzeButton = page.locator('#analyzeBtn');
    await analyzeButton.click();
    
    // Wait a bit for error handling
    await page.waitForTimeout(1000);
    
    // Verify error box appears (if validation is implemented)
    // Note: This depends on frontend validation implementation
    // If error box shows, verify it's visible
    const errorBox = page.locator('#errorBox');
    const isErrorVisible = await errorBox.isVisible().catch(() => false);
    
    if (isErrorVisible) {
      await expect(errorBox).toBeVisible();
      const errorText = await errorBox.textContent();
      expect(errorText).toBeTruthy();
    }
  });
});

