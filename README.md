# Author & Books API

A simple RESTful backend application built with **Express** and **Sequelize** that demonstrates models, relationships, and full CRUD operations.

## Project Description

This project is a backend API that manages **Authors** and **Books**. It showcases:

- **Two Sequelize models**: `Author` and `Book`
- **One-to-Many relationship**: An Author can have many Books; each Book belongs to one Author
- **Full CRUD operations** for both models
- **Organized project structure** with separate routes, controllers, models, and migrations
- **SQLite** database for easy setup (no external DB server needed)

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **ORM**: Sequelize
- **Database**: SQLite3
- **CLI**: Sequelize CLI (for migrations)

## Project Structure

```
├── app.js                  # Main application entry point
├── config/
│   └── config.json         # Sequelize database configuration
├── controllers/
│   ├── authorController.js # Author CRUD logic
│   └── bookController.js   # Book CRUD logic
├── migrations/
│   ├── 20260417120000-create-author.js
│   └── 20260417120001-create-book.js
├── models/
│   ├── index.js            # Sequelize model loader
│   ├── author.js           # Author model definition
│   └── book.js             # Book model definition
├── routes/
│   ├── authorRoutes.js     # Author API routes
│   └── bookRoutes.js       # Book API routes
├── seeders/                # Sequelize seeders (optional)
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**:

   ```bash
   git clone <your-repo-url>
   cd author-books-api
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run database migrations**:

   ```bash
   npm run migrate
   ```

## How to Run the Project

### Development mode (with auto-reload):

```bash
npm run dev
```

### Production mode:

```bash
npm start
```

The server will start on **http://localhost:3000**.

## API Endpoints

### Root

| Method | Endpoint | Description          |
| ------ | -------- | -------------------- |
| GET    | `/`      | Welcome message & available endpoints |

---

### Authors

| Method | Endpoint           | Description          |
| ------ | ------------------ | -------------------- |
| POST   | `/api/authors`     | Create a new author  |
| GET    | `/api/authors`     | Get all authors (with books) |
| GET    | `/api/authors/:id` | Get author by ID     |
| PUT    | `/api/authors/:id` | Update an author     |
| DELETE | `/api/authors/:id` | Delete an author     |

#### Create Author

```http
POST /api/authors
Content-Type: application/json

{
  "name": "George Orwell",
  "bio": "English novelist and essayist",
  "birthDate": "1903-06-25"
}
```

**Response** (201):

```json
{
  "id": 1,
  "name": "George Orwell",
  "bio": "English novelist and essayist",
  "birthDate": "1903-06-25",
  "createdAt": "2026-04-17T12:00:00.000Z",
  "updatedAt": "2026-04-17T12:00:00.000Z"
}
```

#### Get All Authors

```http
GET /api/authors
```

**Response** (200):

```json
[
  {
    "id": 1,
    "name": "George Orwell",
    "bio": "English novelist and essayist",
    "birthDate": "1903-06-25",
    "createdAt": "2026-04-17T12:00:00.000Z",
    "updatedAt": "2026-04-17T12:00:00.000Z",
    "books": []
  }
]
```

#### Get Author by ID

```http
GET /api/authors/1
```

#### Update Author

```http
PUT /api/authors/1
Content-Type: application/json

{
  "name": "George Orwell",
  "bio": "Updated bio text"
}
```

#### Delete Author

```http
DELETE /api/authors/1
```

**Response** (200):

```json
{
  "message": "Author deleted successfully"
}
```

---

### Books

| Method | Endpoint         | Description        |
| ------ | ---------------- | ------------------ |
| POST   | `/api/books`     | Create a new book  |
| GET    | `/api/books`     | Get all books (with author) |
| GET    | `/api/books/:id` | Get book by ID     |
| PUT    | `/api/books/:id` | Update a book      |
| DELETE | `/api/books/:id` | Delete a book      |

#### Create Book

```http
POST /api/books
Content-Type: application/json

{
  "title": "1984",
  "genre": "Dystopian Fiction",
  "publishedYear": 1949,
  "authorId": 1
}
```

**Response** (201):

```json
{
  "id": 1,
  "title": "1984",
  "genre": "Dystopian Fiction",
  "publishedYear": 1949,
  "authorId": 1,
  "createdAt": "2026-04-17T12:00:00.000Z",
  "updatedAt": "2026-04-17T12:00:00.000Z"
}
```

#### Get All Books

```http
GET /api/books
```

**Response** (200):

```json
[
  {
    "id": 1,
    "title": "1984",
    "genre": "Dystopian Fiction",
    "publishedYear": 1949,
    "authorId": 1,
    "createdAt": "2026-04-17T12:00:00.000Z",
    "updatedAt": "2026-04-17T12:00:00.000Z",
    "author": {
      "id": 1,
      "name": "George Orwell",
      "bio": "English novelist and essayist",
      "birthDate": "1903-06-25",
      "createdAt": "2026-04-17T12:00:00.000Z",
      "updatedAt": "2026-04-17T12:00:00.000Z"
    }
  }
]
```

#### Get Book by ID

```http
GET /api/books/1
```

#### Update Book

```http
PUT /api/books/1
Content-Type: application/json

{
  "title": "Nineteen Eighty-Four",
  "genre": "Dystopian Fiction"
}
```

#### Delete Book

```http
DELETE /api/books/1
```

**Response** (200):

```json
{
  "message": "Book deleted successfully"
}
```

## Models & Relationships

### Author

| Field     | Type    | Constraints |
| --------- | ------- | ----------- |
| id        | INTEGER | Primary Key, Auto Increment |
| name      | STRING  | Required    |
| bio       | TEXT    | Optional    |
| birthDate | DATEONLY| Optional    |

### Book

| Field         | Type    | Constraints |
| ------------- | ------- | ----------- |
| id            | INTEGER | Primary Key, Auto Increment |
| title         | STRING  | Required    |
| genre         | STRING  | Optional    |
| publishedYear | INTEGER | Optional    |
| authorId      | INTEGER | Foreign Key → Authors.id |

### Relationship

- **Author** `hasMany` **Book** (one-to-many)
- **Book** `belongsTo` **Author**
- Deleting an Author will **cascade delete** all their Books
