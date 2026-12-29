# TaskFlow – Project Management SaaS

TaskFlow is a modern project management application designed to help teams organize projects, manage tasks, track progress, and collaborate efficiently through a clean and intuitive dashboard.

## 🚀 Live Demo

**Frontend:** https://taskflow-jet-nu.vercel.app/

## ✨ Features

- **Dashboard:** Overview of projects, tasks, team members, and completed work.
- **Project Management:** Create, organize, and manage projects.
- **Task Management:** Track tasks and manage their status and priorities.
- **Team Management:** Manage team members and collaboration.
- **Admin Dashboard:** Monitor users, projects, tasks, and platform activity.
- **Authentication:** Secure login and registration.
- **Responsive UI:** Designed for desktop, tablet, and mobile screens.
- **Dark/Light Theme:** Theme customization for a better user experience.
- **Custom 404 Page:** User-friendly page for invalid URLs.
- **Reusable Components:** Consistent and reusable UI components across the application.

## 🎨 UI & Design

TaskFlow uses modern UI technologies to deliver a clean, responsive, and consistent user experience.

- **shadcn/ui:** Reusable and customizable UI components.
- **Base UI:** Accessible component primitives.
- **Lucide Icons:** Clean and consistent iconography.
- **Tailwind CSS:** Utility-first styling.
- **Responsive Layout:** Adaptive dashboard and sidebar navigation.
- **Theme Support:** Dark and light mode.

## 🛠️ Tech Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Base UI
- Lucide Icons
- next-themes

**Backend**
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication
- Zod

## 📁 Project Structure

```text
taskflow/
├── app/
├── components/
│   ├── layout/
│   └── ui/
├── hooks/
├── lib/
├── public/
├── types/
├── .env.example
├── package.json
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Hammad-000/taskflow.git
```

### 2. Navigate to the project

```bash
cd taskflow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Replace the URL with your deployed backend API URL when using production.

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 🔗 Backend Repository

[TaskFlow Backend](https://github.com/Hammad-000/taskflow-backend)

## 🌐 Deployment

The frontend is deployed on **Vercel**.

**Live URL:** https://taskflow-jet-nu.vercel.app/

## 👨‍💻 Developer

**Hammad Ahmed**

- GitHub: https://github.com/Hammad-000
- Portfolio: https://hammad-nine.vercel.app/

---

If you find this project useful, consider giving it a ⭐ on GitHub.

**Built with ❤️ using Next.js, TypeScript, and shadcn/ui.**
