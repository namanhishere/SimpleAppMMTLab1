# Simple API & Static Frontend

This repository contains a simple web application featuring a Node.js/Express backend API and a static HTML/JS frontend served by Nginx. The entire application is containerized using Docker and Docker Compose.

## Project Structure

- `backend/`: Node.js Express application that serves the current time via a `/time` endpoint.
- `frontend/`: Static files (`index.html`) served using an Nginx web server. The HTML page fetches the time from the backend.
- `docker-compose.yml`: Defines the backend and frontend services, linking them so the Nginx reverse proxy can correctly forward API requests to the backend.

## Prerequisites

Before running this application, you need to have the following installed on your system:
- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

## Running Locally

To spin up the application, simply run the following command in the root directory:

```bash
docker compose up -d --build
```

This will:
1. Build the Node.js backend image and start the backend service on port `3000`.
2. Build the Nginx frontend image equipped to serve the UI and proxy requests.
3. Start the frontend service mapped to your local port `80`.

Once the containers are successfully running, you can access the frontend in your browser at:
[http://localhost](http://localhost)

### Stopping the Services

To shut down the app and remove the containers, run:
```bash
docker compose down
```
