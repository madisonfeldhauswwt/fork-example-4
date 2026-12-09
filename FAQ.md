# Frequently Asked Questions

## What is this project?

This is a three-tier web application that demonstrates how modern web apps are built. It has three layers working together:
- A **frontend** (what you see in your browser) built with Next.js
- An **API** (the backend that handles requests) built with Express
- A **database** (where data is stored) using PostgreSQL

The app is a simple task manager (to-do list) that lets you create and complete tasks.

## Do I need to install Node.js or PostgreSQL on my computer?

No! That's the beauty of using Docker. Everything runs inside containers, which are like isolated mini-computers. You only need to install Docker Desktop, and it will handle running Node.js, PostgreSQL, and all the other dependencies for you. This keeps your computer clean and makes sure the app works the same way for everyone.

## How do I see the app running?

After you run `docker compose up --build` in your terminal, wait for all the services to start (you'll see lots of log messages). Once everything is ready, open your web browser and go to `http://localhost:3000`. You should see the task manager app where you can add and complete tasks. The app is running entirely on your computer—no internet connection needed!
