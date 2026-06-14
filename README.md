# CyberShield AI – Phishing & Scam Detection Platform

An AI-powered cybersecurity platform that detects phishing attacks, scam messages, fake job postings, and malicious URLs using the Anthropic Claude API.

---

## 🚀 Features

- **URL Scanner** – Analyze any URL for phishing/malicious indicators
- **Email Analyzer** – Detect phishing emails with AI analysis
- **Message Scanner** – Identify SMS/WhatsApp scam messages
- **Job Verifier** – Spot fake job postings and registration fee scams
- **Threat Dashboard** – Analytics, charts, threat logs
- **JWT Authentication** – Secure login/register with role-based access

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router, Recharts, Axios |
| Backend | Node.js, Express.js |
| Database | MySQL (via Sequelize ORM) |
| AI Engine | Anthropic Claude (claude-sonnet-4) |
| Auth | JWT (jsonwebtoken + bcryptjs) |

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+
- MySQL 8.0+
- Anthropic API Key (get from https://console.anthropic.com)

---

### 1. Clone / Extract the project

```bash
cd cybershield
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy the environment file:
```bash
cp .env.example .env
```

Edit `.env` and fill in your values:
```
PORT=5000
JWT_SECRET=your_super_secret_key_here
DB_HOST=localhost
DB_PORT=3306
DB_NAME=cybershield
DB_USER=root
DB_PASSWORD=your_mysql_password
ANTHROPIC_API_KEY=sk-ant-...your-key-here...
```

Create the MySQL database:
```sql
CREATE DATABASE cybershield;
```

Start the backend:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend runs on http://localhost:5000

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend runs on http://localhost:3000

---

## 📁 Project Structure

```
cybershield/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # Sequelize MySQL config
│   │   ├── controllers/
│   │   │   ├── authController.js    # Register/Login/Me
│   │   │   └── scanController.js    # All AI scan endpoints
│   │   ├── middleware/
│   │   │   └── auth.js              # JWT protection
│   │   ├── models/
│   │   │   ├── User.js              # User model
│   │   │   └── ScanModels.js        # UrlScan, EmailReport, etc.
│   │   ├── routes/
│   │   │   ├── auth.js              # /api/auth routes
│   │   │   └── scan.js              # /api/scan routes
│   │   ├── services/
│   │   │   └── aiService.js         # Anthropic API integration
│   │   └── server.js                # Express app entry
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.js           # Navigation sidebar
    │   │   ├── ScoreRing.js         # Animated threat score ring
    │   │   └── AnalysisResult.js    # AI result display
    │   ├── context/
    │   │   └── AuthContext.js       # Auth state management
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Dashboard.js
    │   │   ├── UrlScanner.js
    │   │   ├── EmailAnalyzer.js
    │   │   ├── MessageScanner.js
    │   │   └── JobVerifier.js
    │   ├── services/
    │   │   └── api.js               # Axios instance
    │   ├── App.js
    │   ├── index.js
    │   └── index.css                # Full design system
    └── package.json
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user (protected) |

### Scan (all protected)
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/scan/url` | `{ url }` | Scan URL for threats |
| POST | `/api/scan/email` | `{ email_content }` | Analyze email |
| POST | `/api/scan/message` | `{ message_content }` | Detect scam message |
| POST | `/api/scan/job` | `{ company_name, job_description }` | Verify job posting |
| GET | `/api/scan/dashboard` | — | Get dashboard data |

---

## 🗄️ Database Tables

- `users` – User accounts
- `url_scans` – URL scan history
- `email_reports` – Email analysis reports
- `message_reports` – Message scan results
- `job_reports` – Job posting verifications
- `threat_logs` – Threat event log

> Tables are auto-created on first run via Sequelize sync.

---

## 🔒 Security Notes

- Passwords are hashed with bcrypt (12 salt rounds)
- JWTs expire in 7 days
- All scan endpoints require authentication
- Change `JWT_SECRET` in production to a strong random string

---

## 🔮 Future Enhancements

- Browser Extension for real-time URL protection
- QR Code scam detection
- Mobile application (React Native)
- Multi-language support (Hindi, Marathi, etc.)
- Integration with government cybercrime portals
- Real-time email monitoring
- Voice scam detection

---

## 📝 License

MIT License – Built as a final year project for educational purposes.
