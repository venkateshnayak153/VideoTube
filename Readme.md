# VideoTube Backend

A YouTube-style video platform backend built with **Node.js, Express and MongoDB**. Users can register, log in, upload videos, and (as the project grows) subscribe to channels, like, comment, build playlists and post tweets.

This project is built while following the [Chai aur Code](https://www.youtube.com/@chaiaurcode) backend course by Hitesh Choudhary. The course repo is [hiteshchoudhary/chai-backend](https://github.com/hiteshchoudhary/chai-backend). Every controller here is written by hand, including the assignment parts that the course leaves as TODOs.

---

## Why this is a good learning project

Most beginner backends stop at a to-do list API. This one covers the pieces that real backends need:

- **Real authentication flow.** Short-lived access tokens, long-lived refresh tokens, password hashing, and a refresh endpoint, all delivered through secure cookies.
- **File uploads end to end.** Multer saves a file temporarily, Cloudinary stores it, and the temp file is cleaned up afterwards.
- **Relational thinking in a document database.** Users, videos, subscriptions, likes, comments and playlists reference each other, so you learn `ref`, `populate` and `$lookup`.
- **MongoDB aggregation pipelines.** Channel profiles (subscriber counts, `isSubscribed`), watch history with nested lookups, and dashboard stats.
- **Pagination, search and sorting** on real data.
- **Authorization, not just authentication.** Only the owner of a video can edit or delete it.
- **Clean, layered structure** that is easy to extend and easy to read.

## Production-style setup

The project follows habits used in professional codebases:

| Practice | How it is used here |
|---|---|
| Layered structure | `routes` → `middlewares` → `controllers` → `models`, with shared `utils` |
| Environment config | All secrets and settings live in `.env`, never in code |
| Password security | Passwords hashed with bcrypt before saving; never returned in responses |
| Token-based auth | JWT access and refresh tokens, with the refresh token stored server-side and checked on refresh |
| Secure cookies | `httpOnly` and `secure` flags on auth cookies |
| Consistent API shape | `ApiResponse` for success and `ApiError` for failures |
| Central error handling | `asyncHandler` wraps every controller so errors return clean JSON |
| Request limits | JSON and form bodies limited to 16kb |
| CORS control | Allowed origin set through an environment variable |
| API versioning | All routes live under `/api/v1/` |
| Cloud file storage | Media is stored on Cloudinary, not on the server disk |

> **Honest note:** this is a *production-style* setup, meant for learning. A fully production-ready service would also add automated tests, rate limiting, security headers (helmet), request validation, structured logging and a CI pipeline. These are listed in the roadmap below.

---

## Tech stack

- **Runtime:** Node.js (ES modules)
- **Framework:** Express 5
- **Database:** MongoDB with Mongoose
- **Auth:** JSON Web Tokens, bcryptjs
- **Uploads:** Multer, Cloudinary
- **Other:** cookie-parser, cors, dotenv, mongoose-aggregate-paginate-v2

---

## Project structure

```
src/
├── controllers/     # Request logic (user, video, ...)
├── db/              # MongoDB connection
├── middlewares/     # verifyJWT, multer upload
├── models/          # Mongoose schemas
├── routes/          # Route definitions
├── utils/           # ApiError, ApiResponse, asyncHandler, cloudinary
├── app.js           # Express app, middleware and route mounting
├── constants.js     # Database name
└── index.js         # Entry point
```

---

## Getting started

### 1. Clone and install

```bash
git clone https://github.com/venkateshnayak153/VideoTube.git
cd VideoTube
npm install
```

### 2. Create a `.env` file in the project root

```env
PORT=8000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net
CORS_ORIGIN=*

ACCESS_TOKEN_SECRET=your-access-secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your-refresh-secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

Use long random strings for the two token secrets. Never commit your `.env` file.

### 3. Run the server

```bash
npm run dev
```

The API will be available at `http://localhost:8000`.

---

## API endpoints

Base URL: `/api/v1`

### Users — `/users`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/register` | No | Register with `avatar` (required) and `coverImage` (optional) as form-data |
| POST | `/login` | No | Log in with email or username and password |
| POST | `/refresh-token` | No | Get a new access token using the refresh token |
| POST | `/logout` | Yes | Log out and clear cookies |
| POST | `/change-password` | Yes | Change password (`oldPassword`, `newPassword`) |
| GET | `/current-user` | Yes | Get the logged-in user |
| PATCH | `/update-account` | Yes | Update `fullname`, `email` or `username` |
| PATCH | `/avatar` | Yes | Update avatar image |
| PATCH | `/cover-image` | Yes | Update cover image |

### Videos — `/videos`

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/` | Yes | Upload a video (`videoFile`, `thumbnail`, `title`, `description`) |
| GET | `/` | Yes | List videos (search, sort and pagination through query params) |
| GET | `/:videoId` | Yes | Get one video with owner details |

Authenticated routes accept the token from the `accessToken` cookie or an `Authorization: Bearer <token>` header.

---

## Roadmap

**Done**
- [x] Project setup, database connection, error and response helpers
- [x] User registration, login, logout, token refresh
- [x] Change password, current user, update account, avatar and cover image
- [x] Video upload, get by id, list videos

**In progress**
- [ ] Video update, delete, toggle publish status (owner-only)

**Planned**
- [ ] Channel profile and watch history (aggregation pipelines)
- [ ] Subscriptions
- [ ] Tweets
- [ ] Comments
- [ ] Likes
- [ ] Playlists
- [ ] Dashboard (channel stats)
- [ ] Healthcheck endpoint

**Hardening ideas**
- [ ] Delete old files from Cloudinary when replaced or removed
- [ ] Request validation (for example with Zod or Joi)
- [ ] Rate limiting and security headers (helmet)
- [ ] Automated tests (Jest and Supertest)
- [ ] Structured logging
- [ ] Docker setup and CI pipeline
- [ ] Deployment

---

## Testing

The API is tested manually with Postman. For upload routes, use **Body → form-data** and set file fields to type **File**. For other routes, use **Body → raw → JSON**.

---

## Credits

- Course and structure: [Chai aur Code](https://www.youtube.com/@chaiaurcode) by Hitesh Choudhary
- Official course repository: [chai-backend](https://github.com/hiteshchoudhary/chai-backend)

## Author
**Venkatesh Nayak** — [GitHub](https://github.com/venkateshnayak153)