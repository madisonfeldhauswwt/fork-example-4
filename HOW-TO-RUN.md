# How to Run This App

Follow these 5 simple steps to run the task manager app on your computer:

## Step 1: Install Docker Desktop

Download and install [Docker Desktop](https://www.docker.com/products/docker-desktop/) for your operating system (Windows, Mac, or Linux). Make sure Docker Desktop is running before continuing.

## Step 2: Download the Project

Clone or download this project to your computer. Open a terminal (or command prompt) and navigate to the project folder:

```bash
cd path/to/fork-example-4
```

## Step 3: Start the Application

Run this command to build and start all the services:

```bash
docker compose up --build
```

Wait for the services to start. You'll see messages in the terminal as the database, API, and web frontend start up.

## Step 4: Open the App in Your Browser

Once everything is running, open your web browser and go to:

```
http://localhost:3000
```

You should see the task manager app!

## Step 5: Stop the Application

When you're done, press `Ctrl+C` in the terminal to stop the app. To clean up and remove all data, run:

```bash
docker compose down -v
```

---

**That's it!** You now have a working three-tier web application running on your computer.
