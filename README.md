# Node.js + Prisma + PostgreSQL with Docker

A simple Node.js application using Prisma ORM and PostgreSQL, containerized with Docker.

## Getting Started

### Prerequisites

- Docker
- Docker Compose

### Running the Application

1. Clone the repository:

   ```bash
   git clone https://github.com/Shekhar-Dangi/backend-with-docker.git
   cd backend-with-docker
   ```

2. Start the application with Docker Compose:

   ```bash
   docker-compose up --build
   ```

   This will:

   - Start a PostgreSQL database container
   - Build and run the Node.js application
   - Run Prisma migrations automatically
   - Expose the application on http://localhost:3000

3. The application will be available at:
   ```
   http://localhost:3000
   ```
