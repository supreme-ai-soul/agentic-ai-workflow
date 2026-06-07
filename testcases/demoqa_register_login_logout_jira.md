# Jira Tickets — Register, Login & Logout (DemoQA Book Store)

**Application:** DemoQA Book Store
**URLs:** `https://demoqa.com/register` · `https://demoqa.com/login` · `https://demoqa.com/profile`

---

## Ticket 1 — Register a New User

**Summary:** Register a new user via the Book Store registration form

**Description:**
As a new visitor, I want to register an account on the Book Store application so that I can later log in and access the store. The registration form on `https://demoqa.com/register` collects First Name, Last Name, UserName, and Password.

**Preconditions:**
- User is on `https://demoqa.com/register`
- UserName is not already registered

**Steps to reproduce / test:**
1. Navigate to `https://demoqa.com/register`.
2. Enter a valid value in **First Name**.
3. Enter a valid value in **Last Name**.
4. Enter a unique value in **UserName**.
5. Enter a password meeting the policy (min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char) in **Password**.
6. Complete the reCAPTCHA.
7. Click **Register**.

**Acceptance criteria:**
- All four fields are mandatory; submitting empty fields shows a red error indicator on the empty field.
- Password not meeting the policy is rejected with a clear message.
- A successful registration shows a confirmation ("User Register Successfully") and the user can proceed to login.
- Attempting to register an existing UserName returns an appropriate error.
- **Back to Login** navigates to `https://demoqa.com/login`.

---

## Ticket 2 — Login with the Newly Registered User

**Summary:** Log in with a registered user on the Book Store application

**Description:**
As a registered user, I want to log in with my UserName and Password so that I can access my profile and the Book Store.

**Preconditions:**
- A valid account exists (from Ticket 1)
- User is on `https://demoqa.com/login`

**Steps to reproduce / test:**
1. Navigate to `https://demoqa.com/login`.
2. Enter the registered **UserName**.
3. Enter the corresponding **Password**.
4. Click **Login**.

**Acceptance criteria:**
- Valid credentials log the user in and redirect to the **Profile** page (`https://demoqa.com/profile`).
- The logged-in UserName is displayed and a **Logout** button is visible.
- Invalid credentials show "Invalid username or password!" and the user stays on the login page.
- Empty fields trigger the required-field error indicators.
- **New User** button navigates to the registration page.

---

## Ticket 3 — Log Out the User

**Summary:** Log out an authenticated user from the Profile page

**Description:**
As a logged-in user, I want to log out so that my session is ended and my account is protected.

**Preconditions:**
- User is logged in and on the **Profile** page

**Steps to reproduce / test:**
1. From the Profile page, click **Logout**.

**Acceptance criteria:**
- Clicking **Logout** ends the session and redirects to `https://demoqa.com/login`.
- After logout, the Profile page is no longer accessible without re-authenticating (navigating back to `/profile` redirects to login or shows the unauthenticated state).
- Session/auth token is cleared so a browser back-navigation does not restore the logged-in view.

---

## Notes

- The three tickets form a dependency chain (register → login → logout). Capture the username/password created in Ticket 1 and reuse them downstream.
- For automation, generate a fresh unique username per run (e.g., timestamp suffix) to avoid "already registered" collisions.
- DemoQA's reCAPTCHA on the register page is the usual blocker for end-to-end UI automation; many teams handle registration via API setup and reserve the UI test for login/logout.
