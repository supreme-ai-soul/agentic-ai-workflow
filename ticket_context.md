# Ticket Context — DemoQA Book Store Register/Login/Logout

## Ticket Overview
- Title: Register a New User / Login with the Newly Registered User / Log Out the User
- Application: DemoQA Book Store
- Base URLs:
  - Register: https://demoqa.com/register
  - Login: https://demoqa.com/login
  - Profile: https://demoqa.com/profile

## Description
This workflow covers the core authentication flows for the DemoQA Book Store application.
The user journey includes registering a new account, logging in with valid credentials, and logging out from the profile page.

## Acceptance Criteria
- Registration requires First Name, Last Name, UserName, and Password.
- Password policy: minimum 8 characters, at least one uppercase, one lowercase, one number, and one special character.
- Successful registration displays "User Register Successfully" and allows navigation to login.
- Back to Login link on the registration page returns the user to https://demoqa.com/login.
- Valid login credentials redirect the user to https://demoqa.com/profile.
- The logged-in profile page displays the username and a Logout button.
- Invalid login attempts show "Invalid username or password!" and keep the user on the login page.
- Logout ends the session, redirects to /login, and protects /profile from unauthenticated access.
- A browser back navigation after logout must not restore the logged-in profile view.

## Test Data Notes
- Generate fresh unique usernames per run to avoid collisions with existing accounts.
- DemoQA registration UI includes reCAPTCHA, so automation will use API-backed user creation for stable execution.

## Edge Cases
- Reusing an existing UserName should produce an API-level registration failure.
- Empty login fields should trigger required-field validation messages.
- Attempting `/profile` after logout should show the unauthenticated state rather than preserving session access.
