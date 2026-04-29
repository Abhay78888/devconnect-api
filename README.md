# 🚀 DevConnect API

A full-stack **Developer Blog Platform** built with Node.js, Express, MongoDB, JWT Authentication, and EJS templating.

---

## 📌 Features

- ✅ JWT-based Authentication (Register & Login)
- ✅ Password hashing with Bcrypt
- ✅ Protected routes via Auth Middleware
- ✅ User Profile (View & Update)
- ✅ Blog CRUD (Create, Read, Update, Delete)
- ✅ Only post owner can edit/delete
- ✅ Server-Side Rendering with EJS
- ⭐ Bonus: Like/Unlike, Comments, Pagination, Search

---

## 🛠️ Tech Stack

| Layer       | Technology              |
|-------------|-------------------------|
| Runtime     | Node.js                 |
| Framework   | Express.js              |
| Database    | MongoDB + Mongoose      |
| Auth        | JWT + Bcrypt            |
| Frontend    | EJS (Server-Side Render)|
| Env Config  | dotenv                  |

---

## 📁 Project Structure

```
devconnect-api/
│
├── src/
│   ├── models/           # Mongoose schemas (User, Post)
│   ├── routes/           # API route definitions
│   ├── controllers/      # Business logic handlers
│   ├── middlewares/      # Auth middleware, error handler
│   ├── config/           # DB connection
│   ├── utils/            # Helper functions
│   └── views/            # EJS templates
│       ├── pages/
│       │   ├── login.ejs
│       │   ├── register.ejs
│       │   ├── dashboard.ejs
│       │   ├── createPost.ejs
│       │   └── post.ejs
│       └── partials/
│           ├── navbar.ejs
│           └── footer.ejs
│
├── app.js                # Express app setup
├── server.js             # Server entry point
├── .env                  # Environment variables (DO NOT push)
├── .gitignore
└── package.json
```

---

## ⚙️ How to Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/Abhay78888/devconnect-api.git
cd devconnect-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create `.env` File

Create a `.env` file in the root directory and add:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Start the Server

```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

### 5. Open in Browser

```
http://localhost:3000
```

---

## 🌐 API Endpoints

### 🔐 Auth Routes

| Method | Endpoint              | Description         | Auth Required |
|--------|-----------------------|---------------------|---------------|
| POST   | /api/auth/register    | Register new user   | ❌            |
| POST   | /api/auth/login       | Login user          | ❌            |

### 👤 User Routes

| Method | Endpoint              | Description         | Auth Required |
|--------|-----------------------|---------------------|---------------|
| GET    | /api/users/:id        | Get user profile    | ✅            |
| PUT    | /api/users/:id        | Update profile      | ✅            |

### 📝 Post Routes

| Method | Endpoint              | Description         | Auth Required |
|--------|-----------------------|---------------------|---------------|
| POST   | /api/posts            | Create a post       | ✅            |
| GET    | /api/posts            | Get all posts       | ❌            |
| GET    | /api/posts/:id        | Get single post     | ❌            |
| PUT    | /api/posts/:id        | Update post (owner) | ✅            |
| DELETE | /api/posts/:id        | Delete post (owner) | ✅            |

---

## 🗃️ Database Schemas

### User Schema

```js
{
  name: String,
  email: String (unique),
  password: String (hashed),
  bio: String (optional),
  timestamps: true
}
```

### Post Schema

```js
{
  title: String,
  content: String,
  author: ObjectId (ref: User),
  timestamps: true
}
```

---

## 🔒 Authentication Flow

1. User registers → password is hashed → saved to DB
2. User logs in → password compared → JWT token generated
3. Token sent to client (cookie or localStorage)
4. Protected routes check token via middleware
5. Middleware attaches user to `req.user`

---

## 🖥️ EJS Pages

| Route        | View File         | Description              |
|--------------|-------------------|--------------------------|
| GET /        | dashboard.ejs     | All posts (protected)    |
| GET /login   | login.ejs         | Login form               |
| GET /register| register.ejs      | Register form            |
| GET /create  | createPost.ejs    | Create new post form     |
| GET /posts/:id| post.ejs         | Single post view         |

---

## 🧪 Testing APIs

Use [Postman](https://www.postman.com/) to test all API routes.

**Example: Login Request**
```json
POST /api/auth/login
{
  "email": "test@example.com",
  "password": "yourpassword"
}
```

---

## 📄 Environment Variables

| Variable     | Description                  |
|--------------|------------------------------|
| PORT         | Server port (default: 3000)  |
| MONGO_URI    | MongoDB connection string    |
| JWT_SECRET   | Secret key for JWT signing   |

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first.

---

## 📃 License

[MIT](https://choosealicense.com/licenses/mit/)

---

> Built with ❤️ by [Abhay78888](https://github.com/Abhay78888)