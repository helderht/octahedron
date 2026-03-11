# Octahedron 🚀

Octahedron is a robust backend application built with **TypeScript** and **Node.js**, following **Hexagonal Architecture** and **Domain-Driven Design (DDD)** principles. It provides a modular and scalable structure for user management and authentication.

## 🛠 Tech Stack

- **Runtime:** [Node.js](https://nodejs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Framework:** [Express.js](https://expressjs.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **Validation:** [Zod](https://zod.dev/) & [Express Validator](https://express-validator.github.io/docs/)
- **Authentication:** [JSON Web Tokens (JWT)](https://jwt.io/)
- **Hashing:** [Argon2](https://github.com/ranisalt/node-argon2)
- **Logging:** [Pino](https://github.com/pinojs/pino)
- **Development Tools:** [tsx](https://github.com/esbuild-kit/tsx), [Prettier](https://prettier.io/)

## 🏗 Architecture

The project follows a **Hexagonal Architecture** (Ports and Adapters) pattern, ensuring that the business logic is decoupled from external dependencies.

### Project Structure

```text
src/
├── context/               # Domain-specific contexts
│   ├── auth/              # Authentication context
│   └── user/              # User management context
│       ├── application/   # Use cases and DTOs
│       ├── domain/        # Entities, Value Objects, and interfaces
│       └── infrastructure/# Controllers, Routes, and Persistence
├── infrastructure/        # Global infrastructure (DB, Config, Middlewares)
├── docs/                  # Endpoints documentations
├── kernel/                # Shared logic (Result pattern, common utilities)
└── index.ts               # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- PostgreSQL

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd octahedron
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create an `.env` file in the `env/` directory (e.g., `env/.env.dev`) with the following variables:
   ```env
   NODE_ENV=development
   PORT=3000
   HOST_DB=localhost
   PORT_DB=5432
   USER_DB=your_user
   PASS_DB=your_password
   NAME_DB=octahedron_db
   SECRET_KEY=your_secret_key
   CORS_ORIGIN=http://localhost:5173
   ```

### Running the App

- **Development mode:**
  ```bash
  npm run dev
  ```

- **Production build:**
  ```bash
  npm run tsc
  npm start
  ```

## 🛣 API Endpoints

Review

```
http://localhost:3000/docs
```

### Auth
- `POST /api/auth/sign-in` - Authenticate user and receive tokens.
- `GET /api/auth/refresh` - Refresh access token using cookie-stored refresh token.
- `GET /api/auth/session` - Get current session information (Authenticated).

### User
- `POST /api/user/sign-up` - Register a new user.
- `GET /api/user` - Get authenticated user information.

## 📜 Documentation

API documentation is available at `/docs` when the server is running. It uses OpenAPI specifications located in `src/docs/config/openapi.json`.

## 🛡 License

This project is licensed under the **GNU General Public License v3.0**.
