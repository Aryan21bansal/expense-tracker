# 💰 Expense Tracker

> A full-stack personal finance management application built with Next.js, PostgreSQL, Drizzle ORM, Clerk, Tailwind CSS, and Recharts.

**🔗 Live Demo:** [Expense Tracker](https://expense-tracker-git-verc-4bd4bf-aryan-bansals-projects-b5e42967.vercel.app)

---

## 📋 Project Description

The Expense Tracker is a modern, full-stack web application designed to help users effectively manage and monitor their personal finances.

The application allows users to track income and expenses, categorize transactions, and visualize their financial data through an interactive dashboard.

It is built using **Next.js** and uses **PostgreSQL** for data storage with **Drizzle ORM** for database management. **Clerk** is integrated for secure user authentication and account management.

The application provides a responsive and user-friendly interface with support for both light and dark themes.

---

## ✨ Features

- 🔐 **Secure User Authentication**
  - Sign up and login using Clerk
  - Secure user session management
  - Protected application routes

- 💰 **Expense & Income Tracking**
  - Add new expenses
  - Add income records
  - Edit existing transactions
  - Delete transactions
  - Store transaction details such as amount, description, date, and category

- 🏷️ **Category Management**
  - Create and manage custom categories
  - Organize transactions by category
  - Emoji support for better visual identification

- 📊 **Financial Dashboard**
  - View total income
  - View total expenses
  - Track available balance
  - Visualize spending patterns
  - Interactive charts using Recharts

- 🗄️ **Database Management**
  - PostgreSQL database
  - Drizzle ORM
  - Serverless database support
  - Neon DB compatible

- 📱 **Responsive Design**
  - Mobile-friendly interface
  - Tablet support
  - Desktop-friendly dashboard

- 🌙 **Dark Mode**
  - Light theme
  - Dark theme
  - Theme switching support

- 🔔 **Notifications**
  - User-friendly notifications
  - Success and error messages
  - Powered by Sonner

- 🛠️ **Developer-Friendly Tools**
  - Drizzle database schema management
  - Database migration/push scripts
  - Drizzle Studio for database inspection

---

## 🛠️ Tech Stack

### Frontend

- Next.js
- React.js
- Tailwind CSS
- Radix UI
- Recharts

### Backend

- Next.js
- API Routes
- Server-side functionality

### Database

- PostgreSQL
- Drizzle ORM
- Neon DB

### Authentication

- Clerk

### Other Tools

- Sonner
- Git
- GitHub
- Vercel
- npm

---

## 📁 Project Structure

```text
expense-tracker/
│
├── public/                       # Static assets
│   ├── images/
│   └── ...
│
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication pages
│   │   ├── sign-in/
│   │   └── sign-up/
│   │
│   ├── (dashboard)/              # Dashboard and application pages
│   │   ├── dashboard/
│   │   └── ...
│   │
│   ├── api/                      # API routes
│   │
│   ├── globals.css               # Global styles
│   └── layout.tsx                # Root layout
│
├── components/                   # Reusable React components
│
├── lib/                          # Utility functions and configurations
│   ├── db/                       # Database configuration and schema
│   ├── utils.ts                  # Utility functions
│   └── ...
│
├── .env.example                  # Environment variable example
├── .gitignore                    # Git ignored files
├── next.config.mjs               # Next.js configuration
├── package.json                  # Project dependencies and scripts
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # Project documentation
