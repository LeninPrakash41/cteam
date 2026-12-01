# CSuite: Your Virtual AI Boardroom

## Local Development & Setup

Follow these steps to set up and run the application locally:

### 1. Clone the Repository & Install Dependencies
```bash
git clone https://github.com/LeninPrakash41/cteam.git
cd cteam
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and set `GEMINI_API_KEY`.

`GEMINI_API_KEY` is read **only by the server**. The browser never receives it:
all model traffic (including the Live voice websocket) is proxied through
`/api/genai`, which attaches the key server-side. Do not add a `VITE_`-prefixed
copy of it — anything with that prefix is compiled into the public bundle.

### 3. Run the Development Server
```bash
npm run dev
```
The server listens on port `3000` by default; set `PORT` to change it
(`PORT=5000 npm run dev`). Open the port shown in your terminal.

## Authentication

Accounts are email + password, held in the `users` table with scrypt-hashed
passwords. A successful sign-in issues a session token stored as an HttpOnly
cookie (`csuite_session`, 30 days); only the SHA-256 hash of the token is kept
server-side.

Every `/api` route requires a valid session apart from `/api/health`, the
`/api/auth/*` endpoints and `/api/at/voice` (the inbound Africa's Talking
webhook). Beyond authentication, each request is checked for ownership: a
workspace, and every agent, message, task, goal, asset and resolution inside it,
is reachable only by the user who owns the company. `ownerId` is always taken
from the session, never from the request body or query string.

Websocket upgrades (`/api/frontend/stream` and the Gemini Live relay) are
authenticated with the same cookie and rejected with `401` without it.

## Reproducible Testing Instructions

To thoroughly test the application and its features, please follow these step-by-step instructions:

### 1. Access the Application
- Open your browser to the local development URL.
- Click **"Take your seat"** to create an account, or **"Log in"** if you already have one.
- Passwords must be at least 8 characters.

### 2. Onboarding (First-time users)
- If this is your first time logging in, you will be directed to the Onboarding screen.
- Enter a **Company Name** (e.g., "Acme Corp").
- Select an **Industry** and **Category** from the dropdowns.
- Provide a brief description of your startup and its current challenges.
- Click **"Generate C-Suite"**. The AI will assemble a specialized executive team based on your inputs.

### 3. Workspace Dashboard
- Once onboarded, you will land on the Dashboard.
- **Verify Company Info:** Check that your company details and board size are correctly displayed.
- **Action Items:** Test the action items by adding a new task, toggling its completion status, and deleting it.
- **Edit Description:** Try editing your company description using the pencil icon.

### 4. The Boardroom (Voice & Text Chat)
- Navigate to the **Boardroom** via the sidebar or the dashboard link.
- **Text Chat:** Type a message or question in the input box and press send. Verify that the AI executives respond contextually.
- **Voice Discussion:** 
  - Click **"Start Voice Discussion"** (ensure you grant microphone permissions in your browser).
  - Speak naturally to your board. You can interrupt them while they are speaking, and they will adapt to your interruptions.
  - Check the visualizer on your "Founder" tile to ensure your microphone input is being registered.
- **Resource Sharing:** Click the "+" icon next to the chat input to share a link or upload a text/markdown file. Verify that the board acknowledges and discusses the shared content.

### 5. Strategic Goals
- Navigate to the **Goals** section from the sidebar.
- Enter a high-level objective (e.g., "Expand market share by 15%").
- Click **"Generate SMART Goals & KPIs"**.
- Verify that the AI generates actionable SMART goals and KPIs.
- Test toggling the completion status of these goals and KPIs to see the celebration animations.

### 6. The Board (Team Profiles)
- Navigate to the **Team** section.
- Review the generated profiles, roles, bios, and expertise of your AI executive team.
- Test the "Regenerate Avatar" button on any agent's card to ensure the avatar updates correctly.


## Seeded Demo Accounts

These two accounts are created on first boot for local testing. They are
convenience fixtures for development — change or remove them before deploying.

| Account | Email | Password |
| --- | --- | --- |
| System Admin (`admin_01`) | `admin@csuite.ai` | `AdminPassword123!` |
| Founder (`user_default_123`) | `founder@example.com` | `FounderPassword123!` |