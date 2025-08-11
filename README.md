# URL Shortener API

A simple Node.js and Express-based URL shortener with MongoDB, supporting custom short URLs, CRUD operations, validation, rate limiting, and logging.

## Features

- Shorten URLs with optional custom alias
- Redirect to original URL
- Update and delete short URLs
- Joi validation for input
- Rate limiting to prevent abuse
- Centralized error handling
- Winston logging

## Requirements

- Node.js
- MongoDB Atlas or local MongoDB

## Setup

1. **Clone the repository**
2. **Install dependencies:**
   ```sh
   npm install
   ```
3. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```env
   MONGO_URI=your_mongodb_connection_string
   BASE_URL=http://localhost:3000
   PORT=3000
   ```
4. **Start the server:**
   ```sh
   npm run dev
   ```

## API Endpoints

### Create a short URL

- **POST** `/shorten`
- **Body:**
  ```json
  {
    "originalUrl": "https://www.example.com",
    "customShortId": "optional-custom-alias"
  }
  ```
- **Response:**
  ```json
  {
    "shortUrl": "http://localhost:3000/abc123",
    "originalUrl": "https://www.example.com"
  }
  ```

### Redirect to original URL

- **GET** `/:shortId`
- Redirects to the original URL.

### Update a short URL

- **PUT** `/:shortId`
- **Body:**
  ```json
  {
    "originalUrl": "https://www.updated.com"
  }
  ```
- **Response:**
  ```json
  {
    "shortUrl": "http://localhost:3000/abc123",
    "originalUrl": "https://www.updated.com"
  }
  ```

### Delete a short URL

- **DELETE** `/:shortId`
- **Response:**
  ```json
  {
    "message": "Short URL deleted successfully."
  }
  ```
