# Matchora

Matchora is a job-search platform for students, fresh graduates, and technology job seekers. It analyzes PDF resumes, recommends relevant opportunities from job records available to the platform, explains resume-to-job skill matches, tracks applications, and generates personalized career-learning roadmaps.

## Problem Statement

Job seekers often have to search across listings, assess whether their skills and experience fit each role, identify areas to improve, and keep application progress organized. Matchora brings resume insights, job recommendations, match information, application tracking, and career learning into one workspace.

**Intended users:** students, fresh graduates, and other people pursuing technology roles.

## Key Features

### Implemented in the repository

- **Google sign-in:** Google ID token verification on the backend, with JWT sessions in HTTP-only cookies.
- **Resume insights:** PDF upload and text extraction, structured resume analysis, ATS-oriented score, skills, experience, education, projects, strengths, missing skills, and suggestions.
- **Job recommendations:** Recommendations from active job records already stored in MongoDB. The matching logic compares resume and job skills, reports matched/missing skills, and checks experience eligibility.
- **Recommendation controls:** Location filtering and platform selection for eligible Pro users; recommendation limits and access depend on the configured plan.
- **Application tracking:** Create and view application records associated with recommended jobs.
- **Career Roadmap:** Generate and save an AI-assisted roadmap for a target role, then track task and learning-resource completion.
- **Learning resources:** Roadmap tasks can include matching resources from the skill-resource collection. A separate study-resources endpoint is available to Pro users.
- **Pro payments:** Razorpay order creation and payment verification are implemented; working use requires valid account configuration.
- **Admin and feedback routes:** Backend routes support feedback submission and administrative job and analytics operations.
- **Progressive Web App support:** PWA plugin and registration are configured in the frontend.

### Not implemented or not verified as operational

- Automated job discovery, scraping, or scheduled job ingestion is not enabled by the backend startup. Recommendations rely on active job documents already in MongoDB.
- A Naukri scraper file exists, but live ingestion from job platforms is not verified.
- The login page contains illustrative product previews; those sample cards and values are not live listings or user data.
- A deployment platform or deployment process is not identified in the repository.

## Tech Stack

| Area | Technologies found in the repository |
| --- | --- |
| Frontend | React 19, Vite, React Router, Tailwind CSS, Lucide React, Recharts |
| Backend | Node.js, Express 5, JavaScript ES modules |
| Database | MongoDB with Mongoose |
| Authentication | Google OAuth ID-token verification (`google-auth-library`), JWT (`jsonwebtoken`), HTTP-only cookies |
| AI | Google Gemini through `@google/genai`; `gemini-2.5-flash` is used for resume analysis and career-roadmap generation |
| Resume processing | Multer and `pdf-parse` |
| Payments | Razorpay SDK |
| Other backend packages | `dotenv`, `helmet`, `express-rate-limit`, `node-cron` |
| PWA | `vite-plugin-pwa` |
| Deployment | Hosting/deployment technology: Not provided in the repository |

## How to Run Locally

### Prerequisites

- Node.js and npm (the repository does not specify a required Node.js version)
- A reachable MongoDB instance
- Google OAuth client configuration
- A Google Gemini API key for resume analysis and roadmap generation
- Razorpay credentials and plan configuration if testing payment features

### 1. Clone the repository

```bash
git clone https://github.com/abhinav84094/Matchora.git
cd Matchora
```

### 2. Install and configure the backend

```bash
cd backend
npm install
```

Create `backend/.env` and set the variables used by the backend. Add values locally; do not commit secrets.

```dotenv
PORT=
MONGO_URL=
JWT_SECRET=
GOOGLE_CLIENT_ID=
CLIENT_URL=
GEMINI_API_KEY=
NODE_ENV=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
PRO_monthly_rate=
PRO_yearly_rate=
MIN_SKILL_SCORE=
```

`PORT`, `MONGO_URL`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`, `CLIENT_URL`, and `GEMINI_API_KEY` are used by the server, database, authentication, CORS, or AI integration. Razorpay settings are needed for payment flows. `MIN_SKILL_SCORE` is optional and has a code-defined fallback.

Start the backend from the `backend` directory:

```bash
npm start
```

The `start` script runs `nodemon server.js`. The server connects to MongoDB at startup. It creates a local `uploads/` directory for resume processing.

### 3. Install and configure the frontend

In another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```dotenv
VITE_API_URL=
VITE_GOOGLE_CLIENT_ID=
VITE_PRO_MONTHLY_RATE=
VITE_PRO_YEARLY_RATE=
```

Set `VITE_API_URL` to the backend base URL and `VITE_GOOGLE_CLIENT_ID` to the Google OAuth client ID used by the frontend. The `VITE_PRO_*_RATE` variables are referenced by the recommendations interface; the repository does not define deployment-specific values for them.

Start the frontend from the `frontend` directory:

```bash
npm run dev
```

The Vite development server is configured to bind to `127.0.0.1`.

### Database and job data

Provide a MongoDB database through `MONGO_URL`. No automated job-ingestion step is started by the backend. Recommendation results require active job documents to already exist in the database.

The backend also provides this optional skill-resource seeding command:

```bash
cd backend
npm run seed:skill-resources
```

### Frontend build

```bash
cd frontend
npm run build
```

## AI Tools Used & Their Contribution

**Google Gemini (`gemini-2.5-flash`)** is the AI service confirmed by the application code. It is called by the backend to:

- Extract structured resume information and produce resume insights.
- Generate a target-role career roadmap based on the saved resume.

The ATS score is calculated by application code from extracted resume information. Job matching and experience eligibility are also calculated by application logic rather than being described here as AI-generated. Other AI tools or development-time AI contributions: **Not documented in the repository**.

## Demo

- **Live application:** [https://matchora.co.in](https://matchora.co.in)
- **Demo video:** [Watch the Matchora demo](https://drive.google.com/file/d/1v2qoaD1bB2MMw2R8J7xRpoEo9FRk0QRJ/view?usp=sharing)

## Repository

[https://github.com/abhinav84094/Matchora](https://github.com/abhinav84094/Matchora)

## Submission Notes

- Job recommendations depend on job records already present in MongoDB; automatic job ingestion is not enabled in the repository.
- The repository does not document a supported Node.js version or deployment process.
- Keep API keys, OAuth secrets, database credentials, and payment secrets out of the repository.
- The live site and demo video above were provided by the project owner; their operation and access permissions should be checked before submission.
