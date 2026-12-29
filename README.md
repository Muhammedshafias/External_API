# External API Integration & Database Management

## Project Overview

This project demonstrates external API integration and database management using **NestJS, TypeScript, Prisma ORM, and MySQL**.

The application fetches user information from the JSONPlaceholder external API and stores it in a MySQL database. It provides REST API endpoints to synchronize, retrieve, and delete user records.

## Technologies Used

- **Backend:** NestJS
- **Programming Language:** TypeScript
- **ORM:** Prisma ORM
- **Database:** MySQL
- **HTTP Client:** Axios
- **API Testing:** Postman
- **External API:** JSONPlaceholder

## Features

- Fetch user information from an external REST API.
- Store external user information in a MySQL database.
- Prevent duplicate records using Prisma Upsert.
- Retrieve all users from the database.
- Retrieve a specific user using their ID.
- Delete users from the database.
- Handle invalid user IDs and API errors.

## External API

Data is fetched from:

https://jsonplaceholder.typicode.com/users

The application maps the following information:

- External ID
- Name
- Username
- Email
- Phone
- Website
- City
- Company Name

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/sync` | Synchronize users from external API |
| GET | `/users` | Retrieve all users |
| GET | `/users/:id` | Retrieve a user by ID |
| DELETE | `/users/:id` | Delete a user by ID |

## Project Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd external-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

```env
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/external_api_db"
PORT=3000
```

Replace `YOUR_PASSWORD` with your local MySQL password.

### 4. Create the MySQL Database

```sql
CREATE DATABASE external_api_db;
```

### 5. Run Prisma Migrations

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

### 6. Generate Prisma Client

```bash
npx prisma generate --config prisma7.config.ts
```

### 7. Start the Application

```bash
npm run start:dev
```

The application will run at:

`http://localhost:3000`

## API Testing with Postman

Import the Postman collection from the `postman` folder.

Test the following requests:

1. POST `/users/sync`
2. GET `/users`
3. GET `/users/1`
4. DELETE `/users/1`

## Duplicate Prevention

The application uses Prisma's `upsert()` operation with a unique `externalId` field.

When synchronization is performed repeatedly, existing users are updated instead of creating duplicate records.

## Error Handling

The application handles:

- External API synchronization failures.
- Invalid user IDs.
- Users that do not exist in the database.
- Database-related errors.

## Environment Security

The `.env` file contains local database credentials and should not be uploaded to GitHub.

The `.env.example` file provides the required environment variable structure without exposing actual credentials.

## Author

**Muhammed Shafi A S**

Computer Science and Engineering

## License

This project is developed for educational and academic purposes.