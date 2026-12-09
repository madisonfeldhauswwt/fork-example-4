# FAQ

## What does this project do?

This is a task manager (to-do list) web application that shows how a modern web app is built with three separate layers: a frontend you see in your browser, a backend API that handles the logic, and a database that stores your tasks.

## How do I run this project locally?

Make sure you have [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed, then run:

```bash
docker compose up --build
```

This starts all the services automatically. Once it's running, open [http://localhost:3000](http://localhost:3000) in your browser to use the app.

## What are the three tiers?

- **Frontend (Next.js)** — The web page you see and interact with in your browser
- **API (Express)** — The backend server that processes your requests and talks to the database
- **Database (PostgreSQL)** — Where all your tasks are stored

The browser sends requests to the API, the API reads or writes to the database, and sends the results back to your browser.
