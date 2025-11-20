# 🛠️ Setup & Configuration Guide

This guide provides detailed instructions for setting up the WSO2 Identity Server + Next.js integration environment.

## 📋 Prerequisites

Ensure you have the following installed:
- **Docker Desktop** (with WSL2 backend on Windows)
- **Node.js** (v18 or later)
- **Git**

## 🚀 Step 1: Infrastructure Setup

We use Docker Compose to run WSO2 Identity Server 7.2.0 and PostgreSQL.

1. **Navigate to the project root:**
   ```bash
   cd wso2-identity-server-nextjs-demo
   ```

2. **Start the containers:**
   ```bash
   docker-compose up -d
   ```
   *This will start WSO2 IS on `https://localhost:9443` and PostgreSQL on port `5432`.*

3. **Verify WSO2 IS is running:**
   - Access the Console: [https://localhost:9443/console](https://localhost:9443/console)
   - Default Credentials: `admin` / `admin`

## 🔐 Step 2: WSO2 Identity Server Configuration

### 1. Create an Application
1. Log in to the **WSO2 Console**.
2. Go to **Applications** > **+ New Application**.
3. Select **Standard-Based Application**.
4. Name it `NextJS-Demo-App`.
5. Select **OpenID Connect** as the protocol.
6. Click **Register**.

### 2. Configure Protocol
1. Go to the **Protocol** tab of your new application.
2. **Authorized Redirect URLs**:
   - `http://localhost:3000/api/auth/callback/wso2is`
   - `http://localhost:3000` (Required for logout redirect)
3. **Allowed Grant Types**: Check `Code` and `Refresh Token`.
4. **PKCE**: Mandatory (Enabled by default).
5. **Access Token Type**: JWT.
6. Click **Update**.

### 3. Configure User Attributes (Claims)
To receive user details and roles in the app:
1. Go to the **User Attributes** tab.
2. Under **Profile**, select:
   - `Email`
   - `First Name`
   - `Last Name`
   - `Country`
3. **IMPORTANT**: Ensure you select **"Include User Groups"** (or "Roles" depending on IS version) to enable RBAC.
4. Click **Update**.

## 💻 Step 3: Next.js Application Setup

1. **Navigate to the app directory:**
   ```bash
   cd nextjs-app
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file in `nextjs-app/`:
   ```env
   # NextAuth Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-super-secret-random-string

   # WSO2 IS Configuration
   WSO2IS_CLIENT_ID=<Your_Client_ID_From_Step_2>
   WSO2IS_CLIENT_SECRET=<Your_Client_Secret_From_Step_2>
   WSO2IS_ISSUER=https://localhost:9443/oauth2/token
   ```

4. **Trust Self-Signed Certificates (Dev Only):**
   Since WSO2 IS uses a self-signed cert by default, you might need to suppress SSL errors locally.
   *Note: In production, always use valid certificates.*
   ```bash
   # Windows PowerShell
   $env:NODE_TLS_REJECT_UNAUTHORIZED="0"
   ```

## ▶️ Step 4: Running the Application

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Access the App:**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔄 Troubleshooting

- **Login Loop / Session Issues**: Ensure `NEXTAUTH_URL` matches your browser URL exactly.
- **Missing Groups**: Double-check the "User Attributes" section in WSO2 IS application config.
- **Docker Storage**: If containers fail to start, check disk space or move Docker volumes as described in the main README.
