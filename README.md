# Complete Backend Development 🚀

A hands-on backend development repository containing multiple practice projects built with **Node.js, Express.js, MongoDB, and JavaScript**.

This repository documents my journey of learning backend development, from setting up servers and creating REST APIs to database integration, authentication, and image uploading.

## 📌 Repository Overview

The repository contains the following projects:

### 1. Package Installation
A beginner-level project focused on setting up an Express.js server and understanding Node.js package management.

**Concepts Covered:**
- Node.js project initialization
- Installing Express.js
- Creating an Express server
- Handling HTTP requests
- Sending responses

### 2. REST API Use Practice
A REST API practice project that demonstrates CRUD operations using Express.js and an in-memory array.

**Features:**
- Create notes
- Retrieve all notes
- Update note descriptions
- Delete notes
- Handle HTTP requests and responses

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome response |
| POST | `/notes` | Create a note |
| GET | `/notes` | Get all notes |
| PATCH | `/notes/:index` | Update a note |
| DELETE | `/notes/:index` | Delete a note |

### 3. Connect Server With Database
A backend project demonstrating how to connect an Express.js application with MongoDB using Mongoose.

**Features:**
- MongoDB connection
- Mongoose schema creation
- Note model creation
- Create notes
- Fetch all notes
- Update note descriptions
- Delete notes

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/notes` | Create a note |
| GET | `/notes` | Retrieve all notes |
| PATCH | `/notes/:id` | Update note description |
| DELETE | `/notes/:id` | Delete a note |

### 4. Authentication System
A backend authentication practice project using Express.js, MongoDB, JWT, and cookies.

**Features:**
- User registration
- Username and email uniqueness checks
- User data storage using Mongoose
- JWT token generation
- Token storage in cookies
- Cookie parsing
- JWT verification
- User authorization

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/user/register` | Register a new user |

An additional authorization route is implemented in the post routes file.

### 5. Image Upload & Post Management
A full-stack practice project that connects a React frontend with a Node.js and Express.js backend.

It allows users to upload images, add captions, and view uploaded posts.

**Backend Features:**
- Image uploading using Multer
- Memory storage for uploaded files
- ImageKit integration
- MongoDB database integration
- Saving image URLs and captions
- Fetching all posts
- REST API development

**Frontend Features:**
- React.js
- React Router
- Axios for API requests
- Image upload form
- Caption input
- Post creation
- Feed page to display posts
- Tailwind CSS styling

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| POST | `/post` | Upload an image and create a post |
| GET | `/post` | Retrieve all posts |

---

## 🛠️ Technologies & Tools

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JavaScript (ES6+) | Backend programming |
| REST APIs | Client-server communication |
| JWT | Authentication tokens |
| Cookie Parser | Cookie handling |
| Multer | File upload handling |
| ImageKit | Image storage and upload |
| React.js | Frontend development |
| React Router | Frontend navigation |
| Axios | HTTP requests |
| Tailwind CSS | Frontend styling |
| dotenv | Environment configuration |
| Git & GitHub | Version control |

## 📂 Repository Structure

```text
Complete Bckend/
│
├── Package Installation/
│   ├── server.js
│   ├── package.json
│   └── src/
│
├── Rest Api Use Practice/
│   ├── server.js
│   ├── package.json
│   └── src/
│       └── App.js
│
├── Connect Server With database/
│   ├── Server.js
│   ├── package.json
│   └── src/
│       ├── App.js
│       ├── db/
│       └── models/
│
├── Authentication/
│   ├── Server.js
│   ├── package.json
│   └── src/
│       ├── App.js
│       ├── controllers/
│       ├── db/
│       ├── Model/
│       └── routes/
│
└── PracticeProject_HandlingPostOnAnyApp/
    ├── src/
    │   ├── App.js
    │   ├── Server.js
    │   ├── db/
    │   ├── model/
    │   └── service/
    │
    └── Frontend/
        └── postProject/
            └── src/
                ├── components/
                ├── assets/
                ├── App.jsx
                └── main.jsx
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB (local or Atlas)
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/rozeenumeed/Complete-Bckend.git
```

Navigate to the repository:

```bash
cd "Complete Bckend"
```

Each project has its own `package.json`, so install dependencies inside the respective project folder.

Example:

```bash
cd "Authentication"
npm install
```

### Environment Variables

Projects that require external credentials need environment variables configured in a `.env` file.

Example:

```env
DatabaseKey=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Never share or upload your private credentials to GitHub.

### Running the Projects

Navigate to the relevant project folder, install its dependencies, and run its server using Node.js.

Example:

```bash
node Server.js
```

For the REST API and Package Installation projects:

```bash
node server.js
```

For the React frontend:

```bash
cd "Frontend/postProject"
npm install
npm run dev
```

**Note:** Each project is independent and should be configured and executed separately. Database connection strings and service credentials must be configured before running projects that depend on them.

---

## 🎯 Learning Objectives

Through these projects, I am developing practical skills in:

- Understanding backend architecture
- Building servers with Express.js
- Designing RESTful APIs
- Performing CRUD operations
- Connecting applications with MongoDB
- Working with Mongoose models and schemas
- Understanding authentication and authorization
- Implementing JWT and cookie-based authentication
- Handling file uploads
- Integrating third-party services
- Connecting React frontend applications with backend APIs

## 👩‍💻 Author

**Rozeen Umeed**



---

⭐ This repository represents my continuous learning and hands-on practice in Backend Development.
