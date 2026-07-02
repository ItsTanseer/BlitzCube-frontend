#  BlitzCube

> A modern speedcubing timer and statistics platform built with the MERN stack.

BlitzCube is a full-stack speedcubing practice application inspired by csTimer, designed to help cubers improve by recording solves, analyzing performance, and visualizing progress over time.

---

##  Features

###  Authentication
- User Signup & Login
- JWT-based Authentication
- Protected Routes
- Secure password hashing using bcrypt

###  Precision Cube Timer
- Spacebar-controlled timer
- High-precision timing using `Date.now()`
- Automatic solve recording
- DNF support

###  Random Scrambles
- Fetches official random 3×3 scrambles using the Scrambled API
- Automatically generates a new scramble after every solve
- Manual scramble refresh

###  Statistics
- Peronal Best (PB)
- Average of 5 (Ao5)
- Average of 12 (Ao12)
- Official WCA DNF handling
- Overall statistics
- Today's statistics
- Yesterday's statistics

###  Progress Tracking
- Weekly performance graph
- Daily progress comparison
- Historical solve tracking

###  Solve Management
- View complete solve history
- Delete solves
- Store scramble with every solve

---

#  Tech Stack

## Frontend
- React
- Vite
- Tailwind CSS
- Axios
- React Router
- Recharts

## Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcrypt

---

# 📂 Project Structure

```text
BlitzCube/
│
├── backend/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── Schemas/
│   ├── utils/
│   ├── .env
│   ├── .gitignore
│   ├── db.js
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── .env
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── README.md
```

---



```bash
Backend repository: https://github.com/ItsTanseer/BlitzCube-backend
```

#  Getting Started

## 1. Clone the Repository

```bash
git clone https://github.com/ItsTanseer/BlitzCube.git
cd BlitzCube
```

---

## 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGO_DB_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node server.js
```

or

```bash
npm start
```

---

## 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_BACKEND_URL=http://localhost:3000
```

Run the development server:

```bash
npm run dev
```

---

#  Backend API

## Authentication

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Login user |
| GET | `/auth/profile` | Get logged-in user |

---

## Solves

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/addtime` | Add a solve |
| GET | `/solves` | Retrieve all solves |
| DELETE | `/solves/:id` | Delete a solve |

---

## Statistics

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/stats` | Overall, Today & Yesterday stats |
| GET | `/stats/weekly` | Weekly graph data |

---

#  Statistics Calculation

### Average of 5 (Ao5)

- Uses the latest 5 solves
- Removes the fastest and slowest solve
- Averages the remaining 3 solves

### Average of 12 (Ao12)

- Uses the latest 12 solves
- Removes the fastest and slowest solve
- Averages the remaining 10 solves

### DNF Rules

- One DNF is treated as the slowest solve.
- Two or more DNFs result in a DNF average.

---

#  Deployment

| Service | Platform |
|----------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

---



#  Planned Features

- +2 Penalty Support
- Multiple Sessions
- Multi-event Support (2×2, 4×4, 5×5, OH, Pyraminx, etc.)
- Theme Customization
- Advanced Analytics
- Leaderboards
- Solve Distribution Charts
- Streak Tracking
- Import / Export Solves
- Progressive Web App (PWA)

---

#  Acknowledgements

- Inspired by **csTimer**
- Built using the **MERN Stack**

---

# 📄 License

This project is licensed under the MIT License.