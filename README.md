# 🌸 Bloom – Your Little Wellness Garden

**Bloom** is a wellness web application designed to help users develop healthy habits, track their daily wellness progress, and reflect on their personal journeys through journaling.

The application provides a welcoming digital space where users can manage their wellness activities while administrators manage account approvals.

## ✨ Features

- **User Authentication:** Secure signup and login.
- **Role-Based Access Control:** Separate permissions for regular users and administrators.
- **Personal Journal:** Create, view, edit, and delete journal entries.
- **Wellness Tracking:** Track daily water intake and meditation minutes.
- **Admin Dashboard:** Review pending registrations and approve or reject accounts.
- **Cloud Database:** Store user accounts, journal entries, and wellness progress.

## 🛠️ Technologies Used

### Frontend
- React.js
- React Router
- CSS

### Backend
- Node.js
- Express.js
- REST API
- JSON Web Tokens (JWT)
- bcryptjs

### Database
- TiDB Cloud (MySQL-compatible)
- MySQL2

### Deployment and Tools
- GitHub and GitHub Actions
- GitHub Pages (Frontend)
- Render (Backend)

## 🗄️ Database Structure

The project uses a database named `bloom_db` with three main tables:

| Table | Description |
|---|---|
| users | Stores user accounts, roles, and account status. |
| journal_entries | Stores users' personal journal entries. |
| wellness_progress | Stores daily wellness tracking information. |

The tables are related through user IDs and foreign-key relationships.

## 📁 Project Structure

```text
bloom-wellness-garden/
│
├── backend/
│   ├── middleware/
│   ├── routes/
│   ├── server.js
│   ├── db.js
│   └── package.json
│
├── public/
│
├── src/
│   ├── components/
│   ├── services/
│   │   └── api.js
│   └── App.js
│
├── .github/
│   └── workflows/
│
├── package.json
└── README.md
```

## 🚀 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/salamenamet-hub/bloom-wellness-garden.git
cd bloom-wellness-garden
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```env
DB_HOST=your_database_host
DB_PORT=4000
DB_USER=your_database_username
DB_PASSWORD=your_database_password
DB_NAME=bloom_db
JWT_SECRET=your_secret_key
```

Replace the example values with your own database credentials and secret. Never upload your `.env` file to GitHub.

### 5. Run the Backend

From the backend directory:

```bash
npm start
```

The backend runs on the configured port (5000 locally by default).

### 6. Run the Frontend

Open another terminal in the main project folder:

```bash
npm start
```

The React application will start locally.

## 🌐 Live Deployment

- **Frontend:** [Insert your GitHub Pages website URL]
- **Backend:** https://bloom-wellness-garden.onrender.com
- **GitHub Repository:** https://github.com/salamenamet-hub/bloom-wellness-garden

## 📸 Screenshots

Add screenshots of the application in this section.

Suggested screenshots:

1. Home Page
2. Signup and Login
3. Wellness Dashboard
4. Personal Journal
5. Admin Dashboard

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT authentication protects private API endpoints.
- Role-based middleware restricts administrator operations.
- User ownership checks protect personal journal records.
- Sensitive database credentials are stored in environment variables.

## 🎯 Project Objectives

Bloom was developed as part of **CSCI426 – Advanced Web Programming** to demonstrate full-stack web development, database integration, authentication, CRUD functionality, authorization, and cloud deployment.

## 🌱 Future Improvements

- Email notifications for account approvals.
- More detailed wellness statistics and charts.
- Additional journaling features.
- Improved accessibility and user experience.
- Expanded administrative reporting.

---

**Bloom – Your Little Wellness Garden** 🌸

*Small steps, healthy habits, and a little growth every day.*
