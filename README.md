# LinkShortener

A lightweight URL shortening service built with **Node.js**, **Express**, and **MongoDB**. Convert long URLs into short, shareable links and track every visit with a timestamp history.

## Features

- Generate short IDs for any long URL via a simple POST request
- Store URLs and visit timestamps in MongoDB using Mongoose
- Redirect short links to their original destinations
- Track visit history for each shortened link

## Tech Stack

- **Node.js** — JavaScript runtime
- **Express** — Web framework
- **MongoDB** — NoSQL database
- **Mongoose** — MongoDB ODM
- **shortid** — Short ID generation

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [MongoDB](https://www.mongodb.com/) running locally on `mongodb://127.0.0.1:27017`

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/linkshortner-project.git
   cd linkshortner-project
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

The server will start on `http://localhost:8001`.

## API Endpoints

### Create a short URL

`POST /url`

Request body (JSON):

```json
{
  "url": "https://example.com/very/long/path"
}
```

Response:

```json
{
  "id": "abc123xyz"
}
```

### Redirect to original URL

`GET /:shortId`

Visiting a short link redirects to the original URL and records the visit timestamp in the link's history.

## Project Structure

```
├── controllers/
│   └── url.js          # Request handlers
├── models/
│   └── url.js          # Mongoose schema & model
├── routes/
│   └── url.js          # Express routes
├── connect.js          # MongoDB connection
├── index.js            # Server entry point
└── package.json
```

## License

ISC