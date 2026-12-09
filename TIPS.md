# Tips for Working on This Project

## 1. Understand the Three Tiers

This project has three main parts that work together:
- **Frontend** (Next.js at port 3000) — what you see in the browser
- **API** (Express at port 3001) — handles requests from the frontend
- **Database** (PostgreSQL) — stores all the data

When something doesn't work, think about which tier might have the problem. For example, if tasks aren't showing up, check if the API is running and if the database has data.

## 2. Use Docker Compose to Run Everything

Don't try to start each part separately—use `docker compose up --build` to start all three tiers at once. Docker handles the setup and connections for you. This is much easier than installing PostgreSQL, Node.js, and everything else on your computer.

After you make code changes, run `docker compose up --build` again to rebuild and restart everything.

## 3. Make Small Changes and Test Often

When you edit code (like in `src/api/` or `src/web/`), make one small change at a time. Then rebuild with Docker Compose and check if it works. If something breaks, you'll know exactly which change caused it. This is much faster than making lots of changes and then trying to figure out what went wrong.
