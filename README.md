
# IntegrateIQ

IntegrateIQ is an Integration Failure Intelligence Platform designed to monitor, analyze, and manage API integrations between Salesforce and external systems.

The platform aims to provide developers with a centralized dashboard to track API activities, monitor integration health, identify failures, understand error causes, and manage retry operations.

Built using Node.js, Express.js, PostgreSQL, Prisma, and Salesforce, IntegrateIQ focuses on improving integration reliability, simplifying troubleshooting, and providing better visibility into connected systems.

## Features

- User Registration and Authentication
- Secure Login using JWT Authentication
- Password Hashing using Argon2
- Input Validation using Zod
- API Integration Monitoring
- Salesforce Integration Management
- Centralized Integration Logs
- API Failure Tracking and Analysis
- Error Classification and Diagnosis
- Integration Retry Management
- Real-Time Integration Health Monitoring
- AI-Powered Error Analysis (Planned)
- Integration Dependency Visualization (Planned)
- Centralized Dashboard for Integration Insights

## Technologies Used

### Backend
- Node.js
- Express.js
- JavaScript
- REST APIs
- JSON Web Token (JWT)
- Argon2
- Zod

### Database
- PostgreSQL
- Prisma ORM

### Salesforce
- Salesforce Platform
- Apex
- Apex REST API
- Salesforce REST API

### Frontend (Planned)
- Next.js
- React.js
- Tailwind CSS

### AI & Data Processing (Planned)
- OpenAI API
- AI-Based Error Analysis
- Intelligent Failure Classification

### Development Tools
- Git
- GitHub
- Postman
- Visual Studio Code
- pgAdmin
- npm

## System Architecture

IntegrateIQ follows a modular architecture where Salesforce and external applications communicate with the backend through APIs.

The backend processes integration events, manages logs, stores integration information in PostgreSQL, and provides APIs for the dashboard.

The planned architecture includes:

1. **Salesforce Layer:** Handles Salesforce-side API integrations and event generation.
2. **Backend Layer:** Node.js and Express.js manage API requests, integration events, authentication, and processing.
3. **Database Layer:** PostgreSQL stores users, integration records, API logs, failures, and retry information.
4. **Intelligence Layer:** Analyzes integration failures and provides error insights using AI.
5. **Frontend Layer:** Provides a centralized dashboard to monitor integrations and visualize system health.

## Project Structure

```text
IntegrateIQ/
│
├── Controllers/
│   └── UserController.js
│
├── Middlewares/
│   ├── AuthMiddleware.js
│   ├── ErrorMiddleware.js
│   └── ValidationMiddleware.js
│
├── Routers/
│   └── IntegrateIQUserRouter.js
│
├── Utils/
│   ├── ApiError.js
│   ├── ApiResponse.js
│   └── PasswordUtils.js
│
├── Validations/
│   └── UserLogin.validation.js
│
├── prisma/
│   ├── migrations/
│   └── schema.prisma
│
├── generated/
│   └── prisma/
│
├── .env.example
├── .gitignore
├── package.json
├── prisma.config.ts
└── server.js
```

## Installation

Follow these steps to run IntegrateIQ locally.

### Prerequisites

- Node.js (v20 or later recommended)
- npm
- PostgreSQL
- Git

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/IntegrateIQ.git
```

### Navigate to the Project Directory

```bash
cd IntegrateIQ
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root directory using `.env.example` as a reference.

Configure the required environment variables:

```env
PORT=6000
DATABASE_URL="postgresql://username:password@localhost:5432/integrateiq"
JWT_SECRET="your_secret_key"
```

### Database Setup

Run Prisma migrations:

```bash
npx prisma migrate dev
```

Generate Prisma Client if required:

```bash
npx prisma generate
```

### Start the Application

```bash
npm run dev
```

The backend server will start on the configured port.

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| DATABASE_URL | PostgreSQL database connection string |
| JWT_SECRET | Secret key used for JWT authentication |

Never commit your actual `.env` file or expose credentials in the repository.

## API Endpoints

### User Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/users/register | Register a new user |
| POST | /api/v1/users/login | Authenticate an existing user |

Additional endpoints for user management, Salesforce connections, integration monitoring, failure tracking, and retry operations will be added as development progresses.

## Future Enhancements

- Salesforce Organization Connection Management
- Integration Health Dashboard
- Real-Time API Monitoring
- Integration Failure Detection
- Automated Retry Mechanism
- API Dependency Graph Visualization
- Integration Event Timeline
- AI-Powered Error Analysis using OpenAI API
- Intelligent Error Classification
- Kafka-Based Event Streaming
- Notifications and Alerts
- Advanced Analytics and Reporting

## Contributing

Contributions, suggestions, and feedback are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## License

This project is currently under development. License details will be added in the future.

---

**IntegrateIQ – Making API Integration Monitoring Smarter and More Reliable.**
