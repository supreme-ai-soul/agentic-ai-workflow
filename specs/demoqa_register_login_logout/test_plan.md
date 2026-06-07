# Test Plan — demoqa_register_login_logout

## Summary
This test plan covers the DemoQA Book Store authentication flow: register a new user, log in with that user, and log out securely.

## Scenarios

### TC-01 | Register a new user and navigate back to login
- Priority: High
- Type: Positive

Given the user is on the registration page
When they enter valid First Name, Last Name, UserName, and Password
And they click Register
Then the application should display "User Register Successfully"
And the user should be able to navigate back to the login page via the Back to Login link.

Steps:
1. Navigate to https://demoqa.com/register.
2. Fill First Name with a valid name.
3. Fill Last Name with a valid surname.
4. Fill UserName with a unique generated username.
5. Fill Password with a valid password.
6. Click Register.
7. Verify success confirmation appears.
8. Click Back to Login.
9. Verify the page URL is https://demoqa.com/login.

Data Matrix:
- firstName: Demo
- lastName: QA
- userName: demoqa_user_<timestamp>
- password: ValidPass1!

Risk Assessment:
- Medium risk due to the registration page containing a reCAPTCHA element, which is handled by API-backed user creation for automation.

---

### TC-02 | Login with the newly registered user
- Priority: High
- Type: Positive

Given a newly registered user exists
When the user enters valid credentials on the login page
Then they should be redirected to the profile page
And the profile page should show their UserName and a Logout button.

Steps:
1. Navigate to https://demoqa.com/login.
2. Enter the generated UserName.
3. Enter the generated Password.
4. Click Login.
5. Verify the page URL is https://demoqa.com/profile.
6. Verify the profile displays the logged-in username.
7. Verify the Logout button is visible.

Data Matrix:
- userName: demoqa_user_<timestamp>
- password: ValidPass1!

Risk Assessment:
- Low risk if valid credentials are supplied; watch for login rate limits or stale cached sessions.

---

### TC-03 | Logout ends the session and protects the profile page
- Priority: High
- Type: Edge

Given the user is authenticated and on the profile page
When they click Logout
Then they should be redirected to the login page
And accessing https://demoqa.com/profile again should show the unauthenticated state.

Steps:
1. Log in with valid credentials.
2. Click Logout on the profile page.
3. Verify the page URL is https://demoqa.com/login.
4. Navigate to https://demoqa.com/profile.
5. Verify the profile page shows the unauthenticated message.

Data Matrix:
- userName: demoqa_user_<timestamp>
- password: ValidPass1!

Risk Assessment:
- Medium risk because logout protection behavior may vary between redirect and unauthenticated page state. This test captures the exact expected behavior.
