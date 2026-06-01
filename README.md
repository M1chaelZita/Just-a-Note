# Just a Note

Just a Note is a simple full-stack notes application. Users can register, log in, and manage their personal notes through a React frontend connected to a Kotlin Spring Boot backend.

## Tech Stack

### Backend

* Kotlin
* Spring Boot
* Spring Security
* JWT
* Spring Data JPA
* Flyway
* PostgreSQL
* Gradle

### Frontend

* React
* Vite
* React Router
* Axios
* CSS

### Runtime

* Docker
* Docker Compose

## Requirements

To run the application, you need:

* Docker
* Docker Compose

For local development without Docker, you also need:

* Java 21
* Node.js
* npm
* PostgreSQL

## Run with Docker Compose

From the project root, run:

```bash
docker compose up --build
```

The application will be available at:

```text
http://localhost:5173
```

The backend will run at:

```text
http://localhost:8080
```

The PostgreSQL database is exposed locally on:

```text
localhost:5433
```

## Seed Test Data

With the application running, seed demo data using:

```bash
./scripts/seed-test-data.sh
```

Demo login:

```text
Email: demo@notes.local
Password: password123
```

## Clean Database and Run Again

To stop the containers and remove the database volume, run:

```bash
docker compose down -v
```

Then start the app again:

```bash
docker compose up --build
```

## Local Development

### Backend

```bash
cd backend
./gradlew bootRun
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```
