# WSO2 Identity Server + Next.js Demo

This project demonstrates how to integrate WSO2 Identity Server 7.2.0 with a Next.js 14 application using OIDC authentication.

## Prerequisites

- Docker & Docker Compose
- Node.js (v18 or later)

## Project Structure

- `docker-compose.yml`: Orchestrates WSO2 IS and PostgreSQL containers.
- `identity-server/`: Configuration files for WSO2 IS.
- `nextjs-app/`: The Next.js application.
- `scripts/`: Setup scripts.

## Getting Started

1.  **Run the setup script:**
    ```bash
    ./scripts/setup.sh
    ```
    This will start the Docker containers and install Next.js dependencies.

2.  **Configure WSO2 Identity Server:**
    - Access the Console at `https://localhost:9443/console` (admin/admin).
    - Go to **Applications** -> **New Application** -> **Standard-Based Application**.
    - Name: `NextJS App`.
    - Protocol: `OpenID Connect`.
    - Authorized Redirect URLs: `http://localhost:3000/api/auth/callback/wso2is`.
    - Register.
    - Go to the **Protocol** tab and copy the **Client ID** and **Client Secret**.

3.  **Configure Next.js App:**
    - Open `nextjs-app/.env.local`.
    - Update `WSO2IS_CLIENT_ID` and `WSO2IS_CLIENT_SECRET` with the values from the previous step.

4.  **Run the Next.js App:**
    ```bash
    cd nextjs-app
    npm run dev
    ```
    - Access the app at `http://localhost:3000`.

## Features

- **OIDC Authentication**: Login with WSO2 Identity Server.
- **Protected Routes**: `/dashboard` is protected and requires login.
- **Role-Based Access Control (RBAC)**: (Basic implementation) User groups are fetched and displayed.
- **Session Management**: Using `next-auth`.

## Troubleshooting

- **Self-signed Certificates**: The `.env.local` file includes `NODE_TLS_REJECT_UNAUTHORIZED=0` to allow connection to WSO2 IS with self-signed certificates. For production, use proper certificates.
- **Docker Issues**: Ensure Docker is running and ports 9443 and 5432 are free.
