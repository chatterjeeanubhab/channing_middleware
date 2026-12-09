# Channing Middleware

A small Express application demonstrating request logging, URL-encoded form
parsing, routes, and error logging.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```sh
npm install
npm start
```

The server listens on port 3000.

## Routes

- `GET /home/?a=100&b=100` — returns a welcome message when `a` and `b` match.
- `POST /postData/` — send URL-encoded form data with `name=admin`.

Request and error logs are written under `Log/`. Log output is excluded from Git.
