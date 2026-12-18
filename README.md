# Agency.ai

Digital agency web application built with React, Vite, Tailwind CSS v4, and a lightweight Node.js authentication backend.

## Overview

Agency.ai is a multi-section landing page and authentication flow for a digital agency. The repository contains a root npm wrapper (`package.json`) and the main application inside `Git-project/`, which includes the React frontend and a zero-dependency Node.js HTTP server (`server.js`) for user registration and login.

## Features

- **Landing Page Sections**: Hero showcase, service capabilities, portfolio highlights, team directory, contact form, and an interactive client review carousel (`react-slick`).
- **Internationalization**: Full UI translation in English (`en`), Russian (`ru`), and Romanian (`ro`) using `i18next` and `i18next-browser-languagedetector`.
- **Theme Switching**: Light and dark mode toggle persisted in `localStorage` and synchronized with system preferences.
- **Authentication**:
  - Registration and login forms with client-side validation.
  - Google OAuth integration via `@react-oauth/google` and `jwt-decode`.
  - Session state managed via React Context (`AuthorProvider`) and `localStorage`.
- **Local Auth Backend**: Node.js HTTP server (`Git-project/server.js`) with `crypto.scryptSync` password hashing and JSON file storage (`users.json`).

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite 8, React Router 7 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Localization | `i18next`, `react-i18next`, `i18next-browser-languagedetector` |
| Auth & UI | `@react-oauth/google`, `jwt-decode`, `react-slick`, `slick-carousel` |
| Backend | Node.js (`node:http`, `node:fs`, `node:crypto`) |
| Tooling | `oxlint` |

## Project Structure

```text
.
├── package.json                  # Root script forwarding `dev` to Git-project
└── Git-project/
    ├── index.html
    ├── package.json              # App dependencies and scripts
    ├── vite.config.js            # Vite + React + Tailwind CSS config
    ├── server.js                 # Local auth API server (port 3001)
    └── src/
        ├── App.jsx               # Routes and page layout
        ├── main.jsx              # App entry point, providers, i18n init
        ├── Translate.js          # i18next configuration and translations (en, ru, ro)
        ├── index.css             # Tailwind CSS entry and custom animations
        ├── assets/               # Images, icons, and asset exports
        ├── context/
        │   └── AuthorProvider.jsx # Auth context (user, Login, Logout)
        ├── Components/
        │   ├── Navbar.jsx
        │   ├── SwitchthemeBtn.jsx
        │   ├── Hero.jsx
        │   ├── Aboutsection.jsx
        │   ├── Services.jsx
        │   ├── Theteam.jsx
        │   ├── Reachsection.jsx
        │   └── Comments.jsx
        └── pages/
            ├── Login.jsx
            └── Registration.jsx
```

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd aiagency
```

2. Install dependencies inside `Git-project`:

```bash
npm --prefix Git-project install
```

## Configuration

Create a `.env` file in `Git-project/.env` with your Google OAuth Client ID:

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

## Usage

Run the backend server and the Vite development server in separate terminals.

Start the backend API (`http://localhost:3001`):

```bash
npm --prefix Git-project run server
```

Start the frontend (`http://localhost:5173`):

```bash
npm run dev
```

## API Documentation

The local backend server in `Git-project/server.js` runs on port `3001` and persists users to `Git-project/users.json`.

### `POST /api/register`

Registers a new user.

**Request body:**

```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Responses:**
- `201 Created` — returns `{ "message": "Registration successful", "user": { "id", "username", "email", "createdAt" } }`
- `400 Bad Request` — invalid input (`username < 3` chars, missing email, or `password < 6` chars)
- `409 Conflict` — username or email already exists

### `POST /api/login`

Authenticates an existing user.

**Request body:**

```json
{
  "username": "johndoe",
  "password": "password123"
}
```

**Responses:**
- `200 OK` — returns `{ "message": "Login successful", "user": { "id", "username", "email", "createdAt" } }`
- `401 Unauthorized` — invalid username or password

### `GET /api/users`

Returns the list of registered users without password hashes.

**Response:**

```json
{
  "count": 1,
  "users": [
    {
      "id": "uuid",
      "username": "johndoe",
      "email": "john@example.com",
      "createdAt": "2026-12-18T12:00:00.000Z"
    }
  ]
}
```

## Available Scripts

From the repository root:

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite dev server inside `Git-project` |

Inside `Git-project/` (or via `npm --prefix Git-project run <script>`):

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run server` | Starts the Node.js auth server on port `3001` |
| `npm run build` | Builds the production bundle into `Git-project/dist` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs `oxlint` across the project |
