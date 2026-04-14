# React Lab Starter

A small React + Express starter you can clone and modify for lab exams.

## What it demonstrates
- React components
- Props and state
- Hooks (`useState`, `useEffect`)
- Event handling and controlled forms
- React Router
- External CSS + CSS Module + inline styles
- Express REST API
- Easy deployment to GitHub

## Project structure
```text
react-lab-starter/
├─ client/
│  ├─ index.html
│  ├─ package.json
│  ├─ vite.config.js
│  └─ src/
│     ├─ main.jsx
│     ├─ App.jsx
│     ├─ components/
│     └─ styles/
└─ server/
   ├─ index.js
   └─ package.json
```

## How to run

### 1) Start the backend
```bash
cd server
npm install
npm start
```

### 2) Start the frontend
Open a second terminal:
```bash
cd client
npm install
npm run dev
```

The frontend will run on Vite and call the Express API through the proxy.

## Easy modifications
- Change workshop names in `server/index.js`
- Add or remove form fields in `client/src/components/FeedbackForm.jsx`
- Change the summary layout in `client/src/components/FeedbackSummary.jsx`
- Replace the topic with any lab question you get

## Sample exam idea
A college wants a React-based event feedback portal where students select a workshop, enter details, submit feedback, and view the submitted summary on a separate route.
