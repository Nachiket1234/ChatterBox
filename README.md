
# 🗨️ ChatterBox
<img width="1918" height="971" alt="image" src="https://github.com/user-attachments/assets/376db541-a5b1-49a0-8cef-0fad21ddf8e7" />


ChatterBox is a modern, full-stack chat application built with React, TypeScript, and Vite. It features modular components, Redux-based state management, and a scalable architecture designed for real-time messaging and user interaction.

## 🚀 Features

- 🔐 Authentication: Sign In / Sign Up flows with secure form handling
- 💬 Chat Interface: Sidebar, Header, and ChatArea components for seamless messaging
- 📦 State Management: Redux slices for auth, chat, and notifications
- 🎨 UI Library: Reusable components (buttons, dialogs, tooltips, etc.)
- 📱 Responsive Design: Mobile-friendly layouts and adaptive styling
- 📊 Charts & Notifications: Integrated charting and notification panels
- 🧩 Modular Architecture: Clean separation of concerns across `components`, `hooks`, `store`, and `styles`

## 🧰 Tech Stack

| Frontend        | State Management | Styling       | Build Tool |
|----------------|------------------|---------------|------------|
| React + TypeScript | Redux Toolkit     | CSS Modules   | Vite       |

## 📁 Project Structure

ChatterBox/
├── index.html
├── package.json
├── vite.config.ts
├── README.md
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── styles/
    ├── components/
    │   ├── auth/
    │   ├── chat/
    │   ├── layout/
    │   ├── notifications/
    │   └── ui/
    ├── store/
    │   └── slices/
    ├── hooks/
    └── guidelines/


## 🛠️ Getting Started

bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build





