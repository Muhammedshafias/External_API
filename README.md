# External API Integration & Database Management

**GitHub Repository:** [Muhammedshafias/External_API](https://github.com/Muhammedshafias/External_API)

## Project Overview

This project demonstrates External API Integration and Database Management using NestJS, TypeScript, Prisma ORM, and MySQL.

The application fetches user information from the JSONPlaceholder external API and stores it in a MySQL database. It provides REST API endpoints to synchronize, retrieve, and delete user records.

## Technologies Used

- **Backend:** NestJS
- **Programming Language:** TypeScript
- **ORM:** Prisma ORM
- **Database:** MySQL
- **HTTP Client:** Axios
- **API Testing:** Postman
- **External API:** JSONPlaceholder
- **Runtime:** Node.js

## Features

- Fetch user information from an external REST API.
- Store external user information in a MySQL database.
- Prevent duplicate records using Prisma Upsert.
- Retrieve all users from the database.
- Retrieve a specific user using their ID.
- Delete users from the database.
- Handle invalid user IDs and API synchronization errors.

## External API

The application fetches user data from:

https://jsonplaceholder.typicode.com/users

The following fields are mapped and stored in MySQL:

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

### Example API Requests

**1. Synchronize Users**

```http
POST http://localhost:3000/users/sync
```

**2. Get All Users**

```http
GET http://localhost:3000/users
```

**3. Get User by ID**

```http
GET http://localhost:3000/users/1
```

**4. Delete User**

```http
DELETE http://localhost:3000/users/1
```

## Project Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Muhammedshafias/External_API.git
cd External_API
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

Open MySQL and execute:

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

## Database Management

The application uses Prisma ORM to communicate with the MySQL database.

The `users` table stores the synchronized user information.

The `externalId` field is unique to prevent duplicate records.

### Duplicate Prevention

The application uses Prisma's `upsert()` operation with the unique `externalId` field.

When synchronization is performed repeatedly, existing users are updated instead of creating duplicate records.

## Error Handling

The application handles:

- External API synchronization failures.
- Invalid user IDs.
- Users that do not exist in the database.
- Database-related errors.

## API Testing with Postman

The API endpoints can be tested using Postman.

The exported Postman collection is available in the `postman` folder.

Collection file:

`postman/external-api.postman_collection.json`

## Environment Security

- The `.env` file contains local database credentials and should never be uploaded to GitHub.
- The `.env.example` file provides the required environment variable structure without exposing actual credentials.
- Sensitive information is excluded using `.gitignore`.

## Author

**Muhammed Shafi A S**

Computer Science and Engineering

GitHub: [@Muhammedshafias](https://github.com/Muhammedshafias)

## License

This project is developed for educational and academic purposes.