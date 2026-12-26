# AI Assistant 🤖

An AI-powered chatbot built with React and Appwrite, designed to provide an interactive conversational experience with persistent chat history.

## 🚀 Overview

AI Assistant is a full-stack chatbot application that allows users to interact with an AI model, manage multiple conversations, and revisit previous chats.

The application uses Appwrite for authentication, database management, and server-side AI integration.

## ✨ Features

- **User Authentication** – Register and log in securely using Appwrite.
- **AI Conversations** – Interact with an AI model through a chat interface.
- **Multiple Conversations** – Create and manage separate chat sessions.
- **Persistent Chat History** – Store conversations and messages in Appwrite.
- **Dynamic Chat Routing** – Access individual conversations through unique URLs.
- **Responsive Interface** – Chat interface designed for a clean user experience.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend UI |
| JavaScript | Application logic |
| React Router | Client-side routing |
| Appwrite | Authentication and database |
| Appwrite Functions | Server-side AI integration |
| OpenAI / Groq | AI model provider |
| Vite | Development and build tool |
| Vercel | Frontend deployment |

## 🏗️ Architecture

The application follows a hybrid architecture.

```text
                React Frontend
                      |
             +--------+--------+
             |                 |
        Appwrite SDK      Appwrite Function
             |                 |
       Authentication       AI Provider
             |              (OpenAI/Groq)
          TablesDB
             |
      Conversations
         Messages
```

- React communicates directly with Appwrite for authentication and conversation management.
- Appwrite Functions handle AI requests.
- AI provider credentials remain on the server rather than being exposed in the frontend.

## 📁 Project Structure

```text
AI-Assistant/
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── appwrite.js
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .gitignore
├── package.json
├── vercel.json
└── README.md
```

*The structure above is illustrative; adjust it to match the actual project.*

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd AI-Assistant
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_APPWRITE_ENDPOINT=
VITE_APPWRITE_PROJECT_ID=
VITE_AI_FUNCTION_ID=
VITE_APPWRITE_DATABASE_ID=
VITE_APPWRITE_CONVERSATIONS_TABLE_ID=
VITE_APPWRITE_MESSAGES_TABLE_ID=
```

Fill in the values from your Appwrite project.

### 4. Configure Appwrite

- Create an Appwrite project.
- Add your local development hostname as a Web platform.
- Configure authentication.
- Create the required database tables.
- Deploy the AI Appwrite Function.
- Configure the AI provider credentials in the Function environment variables.
- Enable appropriate table and row permissions.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed by Vite.

## 🔐 Environment & Security

- Never expose AI provider API keys in frontend environment variables.
- Keep server-side secrets inside Appwrite Function environment variables.
- Configure Appwrite authentication and row-level permissions appropriately.
- Never commit `.env` files to GitHub.

## 🌐 Deployment

The frontend is deployed using Vercel.



## 🎯 Project Goals

This project aims to explore and implement:

- React component architecture and state management.
- Authentication and protected application routes.
- Database integration and persistent application state.
- Serverless backend functions.
- Third-party AI API integration.
- Production deployment and environment configuration.


## 👨‍💻 Author

**Your Name**

Built as a hands-on project to explore modern frontend development, backend integration, and AI-powered applications.

---

⭐ If you find this project interesting, consider giving the repository a star!
