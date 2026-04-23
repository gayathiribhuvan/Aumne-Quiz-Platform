# Aumne E-Learning Quiz Platform 🚀

A complete, production-ready full-stack online quiz platform. Built with FastAPI on the backend and React (Vite) on the frontend, this application allows users to create custom quizzes, take randomized tests, and track their scores securely. 

This platform has been explicitly designed and refined to be robust, performant, and capable of handling complex edge cases around identity management and data integrity.

---

## ✨ Core Features

The platform provides a comprehensive suite of features for both quiz creators and participants:

*   **Dynamic Quiz Creation:** Easily craft interactive quizzes with multiple questions and exact answers from a clean, glassmorphic UI.
*   **Interactive Quiz Taking:** Participants can take quizzes anonymously. Each attempt automatically randomizes the question order to prevent memorization of patterns.
*   **Intelligent Identity & Deduplication:** Sophisticated stateless identity tracking prevents users from taking the same quiz multiple times on the same device, minimizing cheating.
*   **Comprehensive Attempt History:** A detailed history dashboard that tracks scores, participant names, and passes/fails, cleanly linked to the exact Quiz Title.
*   **Lifecycle Management (Spring Cleaning):** Full CRUD capabilities, including the ability to permanently delete quizzes and implicitly cascade-delete all associated orphaned attempts and questions.
*   **Auto-Generated SDK:** A ready-to-use Python API Client (SDK) generated via OpenAPI for programmatic access to the platform.

---

## 🏗️ Architecture & Tech Stack

This Full-Stack system is strictly separated into distinct layers for high maintainability:

1.  **Backend (API Layer)**
    *   **Framework:** FastAPI (Python 3.10+) for blazing-fast asynchronous routing and interactive Swagger documentation.
    *   **Data Validation:** Pydantic models (`schemas.py`) to ensure strict JSON payload structures.
2.  **Database (Data Layer)**
    *   **Engine:** SQLite (Zero-configuration, serverless database).
    *   **ORM:** SQLAlchemy for pythonic database queries and table mapping.
    *   **Migrations:** Alembic for robust schema management and future-proof versioning.
3.  **Frontend (Client Layer)**
    *   **Framework:** React 18 built with Vite for incredibly fast Hot Module Replacement (HMR).
    *   **State & Networking:** React Hooks (`useState`, `useEffect`), Axios for HTTP requests, and React-Router-DOM for SPA navigation.
    *   **Styling:** Vanilla CSS (`index.css`) featuring modern glassmorphic cards, gradients, and `lucide-react` icons.

---

## 📂 Project Structure

Understanding the repository layout:

```text
aumne/
├── backend/                  # FastAPI Backend Application
│   ├── alembic/              # Database migration scripts and versions
│   ├── app/                  
│   │   ├── routers/          # API Route definitions (quizzes.py, attempts.py)
│   │   ├── models.py         # SQLAlchemy Database Models
│   │   ├── schemas.py        # Pydantic Data Validation Schemas
│   │   ├── crud.py           # Core Database Operations & Business Logic
│   │   └── main.py           # FastAPI Application Entrypoint
│   ├── tests/                # Pytest automated testing suite
│   ├── alembic.ini           # Alembic configuration
│   └── requirements.txt      # Python dependencies
├── frontend/                 # React Frontend Application
│   ├── src/
│   │   ├── components/       # React components (QuizList, TakeQuiz, ReviewAttempts)
│   │   ├── api.js            # Axios HTTP client configuration
│   │   ├── App.jsx           # Main Router Configuration
│   │   ├── main.jsx          # React DOM mounting point
│   │   └── index.css         # Global Stylesheet
│   ├── package.json          # Node dependencies and scripts
│   └── vite.config.js        # Vite bundler configuration
├── quiz_sdk/                 # Auto-generated Python SDK directory
├── setupdev.bat              # Automated environment setup script
├── runapplication.bat        # Automated dual-server boot script
└── README.md                 # This documentation file
```

---

## 🛡️ Problem Solving: The Identity "Whack-a-Mole"

Without a traditional user-authentication system (no user accounts or logins), perfect deduplication is impossible. We engineered a **Prioritized Identity Logic** to solve this:

1.  **Session Tokens (Hard-Block):** We use browser `localStorage` sessions as the primary identifier. If a user attempts to retake a quiz on the same device, the backend rejects it instantly (`409 Conflict`), and the frontend shows a clear, red error banner: *"You've already taken this quiz on this device."*
2.  **Name Normalization (Soft-Warning):** As a secondary signal, if a name is reused but on a different session (e.g. Incognito mode), the system provides a soft warning (`409 Conflict`), notifying the user: *"This name was used before. Are you sure this is you?"*
3.  **Whitespace Protection:** The frontend heavily sanitizes inputs, utilizing `.trim()` techniques so users cannot bypass the system by entering anonymous spaces like `"   "`.

---

## 🚀 Running the Application (Step-by-Step)

Follow these exact steps to run the application perfectly from a fresh state:

### Step 1: Initial Setup
First, ensure you have Python, Node.js, and npm installed. Run the setup batch script which will:
- Create the Python Virtual Environment (`env`).
- Install all backend dependencies via `requirements.txt`.
- Install frontend packages via `npm install`.
- Run Alembic migrations to set up the SQLite data tables.

```cmd
setupdev.bat
```

### Step 2: Booting the Servers
Run the provided boot script. This will use separate terminal instances to boot both the frontend and backend simultaneously.
*(Note: To prevent orphaned process conflicts, the backend boots strictly to Port 8001).*

```cmd
runapplication.bat
```

*Manual Booting alternative:*
- **Backend Terminal:** From the `\backend` folder, run `env\Scripts\activate` followed by `uvicorn app.main:app --reload --port 8001`.
- **Frontend Terminal:** From the `\frontend` folder, run `npm run dev`.

### Step 3: Accessing the App
Once booted, you can access your resources here:
- **Frontend Application:** [http://localhost:5173](http://localhost:5173)
- **Backend API Docs (Swagger)::** [http://localhost:8001/docs](http://localhost:8001/docs)

---

## 🧪 Testing

To ensure the backend functions remain intact when adding new features, you can run the Pytest suite. The suite uses an in-memory database mock to prevent polluting your local database.

```bash
cd backend
$env:PYTHONPATH = "."
.\env\Scripts\python -m pytest tests/test_main.py
```
