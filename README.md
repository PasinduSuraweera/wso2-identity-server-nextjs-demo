# WSO2 Identity Server + Next.js - Enterprise IAM Demo

<div align="center">

![WSO2 IS](https://img.shields.io/badge/WSO2-Identity%20Server%207.2.0-orange?style=for-the-badge&logo=wso2)
![Next.js](https://img.shields.io/badge/Next.js-14.x-black?style=for-the-badge&logo=next.js)
![OIDC](https://img.shields.io/badge/Security-OIDC%20%2B%20PKCE-blue?style=for-the-badge&logo=openid)
![RBAC](https://img.shields.io/badge/Access-RBAC-green?style=for-the-badge)

**A production-ready demonstration of enterprise Identity and Access Management (IAM) with OIDC, RBAC, and Next.js**

[Architecture](#architecture) • [Quick Start](#quick-start) • [Features](#features) • [Documentation](#documentation) • [Results](#results)

</div>

---

## 🏆 Project Overview

This project demonstrates **enterprise-grade Identity and Access Management (IAM)** using WSO2 Identity Server 7.2.0 integrated with a modern Next.js 14 application. It showcases secure authentication flows, role-based access control (RBAC), and user profile management in a real-world scenario.

### 🎯 Key Achievements

- ✅ **Secure Authentication**: OIDC Authorization Code flow with PKCE
- ✅ **Role-Based Access Control**: Granular permission management (Admin vs. User)
- ✅ **Modern Frontend**: Next.js 14 App Router with Tailwind CSS
- ✅ **Federated Logout**: Secure session termination across App and IdP
- ✅ **User Profile Management**: Real-time attribute mapping (Email, Groups)
- ✅ **Developer Experience**: Custom sign-in UI and protected routes

## 🏗️ Architecture

```mermaid
graph LR
    A[User] -->|Access App| B[Next.js App]
    B -->|Redirect to Login| C[WSO2 Identity Server]
    C -->|Authenticate| D[User Store]
    C -->|Return Auth Code| B
    B -->|Exchange Code for Token| C
    C -->|ID Token + Access Token| B
    B -->|Validate Token & Roles| E[Protected Dashboard]
    
    style B fill:#000,stroke:#fff,stroke-width:2px,color:#fff
    style C fill:#f60,stroke:#333,stroke-width:2px,color:#fff
```

### 📊 System Components

| Component | Technology | Purpose | Security |
|-----------|------------|---------|----------|
| **Identity Provider** | WSO2 IS 7.2.0 | Authentication, User Store, OIDC | Enterprise Grade |
| **Frontend App** | Next.js 14 | UI, Routing, Protected Pages | Secure Headers |
| **Auth Library** | NextAuth.js | OIDC Client, Session Management | PKCE, State Check |
| **Styling** | Tailwind CSS | Responsive UI Design | - |
| **Infrastructure** | Docker Compose | Container Orchestration | Isolated Network |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- WSO2 Identity Server 7.2.0 (Docker image provided)

### 1-Minute Setup
```bash
# Clone repository
git clone https://github.com/PasinduSuraweera/wso2-identity-server-nextjs-demo
cd wso2-identity-server-nextjs-demo

# Start Infrastructure (WSO2 IS + Postgres)
./scripts/setup.ps1

# Configure WSO2 IS (See Documentation)
# 1. Create OIDC App "NextJS App"
# 2. Add Redirect URL: http://localhost:3000/api/auth/callback/wso2is
# 3. Update .env.local with Client ID/Secret

# Start Next.js App
cd nextjs-app
npm install
npm run dev
```

### Expected Output
```bash
✅ Infrastructure: WSO2 IS running on https://localhost:9443
✅ Application: Next.js running on http://localhost:3000
✅ Authentication: OIDC Login successful
✅ RBAC: Admin/User roles correctly identified
```

## ⚡ Features

### 🔐 Enterprise Security
- **OIDC with PKCE**: Prevents authorization code interception attacks.
- **Secure Session Management**: HttpOnly cookies and server-side session validation.
- **Federated Logout**: Ensures users are logged out from both the app and the Identity Server.
- **Protected Routes**: Middleware-based route protection for sensitive pages.

### 👥 Role-Based Access Control (RBAC)
- **Dynamic Role Mapping**: Maps WSO2 IS roles (groups) to application permissions.
- **Conditional UI**: Dashboard adapts based on user roles (e.g., Admin vs. Standard User).
- **Access Guards**: Prevents unauthorized access to admin-only features.

### 🎨 Modern User Experience
- **Custom Sign-In Page**: Branded login experience replacing default templates.
- **Responsive Dashboard**: Beautiful UI with profile cards and status indicators.
- **Real-time Feedback**: Visual indicators for authentication status and role access.

## 🔄 Complete Workflow Demonstration

### 1. Infrastructure Setup

**Step 1: Docker Environment** - WSO2 IS 7.2.0 and PostgreSQL
![Docker Environment](screenshots/(1)Docker-IS&POSTgres.png)

**Step 2: WSO2 Console** - Accessing the Management Console
![WSO2 Console](screenshots/(2)IS%20console.png)

### 2. Application Configuration

**Step 3: OIDC App Creation** - Registering the Next.js App
![App Creation](screenshots/(3)Application%20creation.png)

**Step 4: Attribute Mapping** - Configuring Email and Groups
![Attribute Mapping](screenshots/(4)Attributes%20Added.png)

### 3. User & Role Management

**Step 5: Role Creation** - Creating 'Customer' and 'Admin' roles
![Role Creation](screenshots/(5)Role%20management.png)

**Step 6: User Assignment** - Assigning roles to users
![User Assignment](screenshots/(6)Role%20Assigement.png)

### 4. End-User Experience

**Step 7: Landing Page** - Modern entry point
![Landing Page](screenshots/(7)Landing%20page.png)

**Step 8: Custom Sign-In** - Branded login flow
![Custom Sign-In](screenshots/(8)Custom%20signin%20page.png)

**Step 9: WSO2 Login** - Secure authentication
![WSO2 Login](screenshots/(9)WSO2%20signin%20page.png)

**Step 10: Admin Dashboard** - RBAC in action (Green Box)
![Admin Dashboard](screenshots/(11)Admin%20dashboard.png)

**Step 11: User Dashboard** - RBAC in action (Blue Box)
![User Dashboard](screenshots/(10)User%20dashboard.png)

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [Setup Guide](docs/setup-guide.md) | Detailed installation and configuration steps |
| [Architecture](docs/architecture.md) | Deep dive into the OIDC integration pattern |
| [RBAC Guide](docs/rbac-guide.md) | How to configure roles and permissions |

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Auth**: NextAuth.js v4

### Backend / Identity
- **Identity Server**: WSO2 IS 7.2.0
- **Database**: PostgreSQL 15 (User Store)
- **Protocol**: OpenID Connect (OIDC)

### DevOps
- **Containerization**: Docker & Docker Compose
- **Scripting**: PowerShell / Bash
- **Version Control**: Git

## 🎯 Real-World Applications

This architecture pattern is used by enterprises for:

- **Customer Portals**: Secure access for millions of users.
- **Internal Dashboards**: Role-based access for employees (HR, IT, Finance).
- **SaaS Applications**: Multi-tenant identity management.
- **Government Services**: Secure citizen identity verification.

## 🏆 Professional Skills Demonstrated

### Technical Competencies
- ✅ **IAM Implementation**: OIDC/OAuth2 configuration and best practices.
- ✅ **Full-Stack Development**: Next.js + TypeScript integration.
- ✅ **Security Engineering**: PKCE, Session Management, RBAC.
- ✅ **DevOps**: Docker orchestration and environment setup.

### Soft Skills
- ✅ **Documentation**: Clear, professional technical writing.
- ✅ **User Experience**: Designing intuitive and secure flows.
- ✅ **Problem Solving**: Debugging auth flows and attribute mapping.

## 🤝 Contributing

This project serves as a learning resource for WSO2 Identity Server. Feel free to:

1. **Fork the repository**
2. **Add new features** (e.g., MFA, Social Login)
3. **Improve documentation**
4. **Submit issues**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Author

**Pasindu Suraweera**
- LinkedIn: [linkedin.com/in/pasindu-suraweera](https://linkedin.com/in/pasindu-suraweera-03s)
- Email: pssuraweera2003@gmail.com
- Portfolio: [pasindusuraweera.com](https://pasindusuraweera.com)

*Built as part of WSO2 internship application portfolio - demonstrating enterprise IAM expertise*

---

<div align="center">

**⭐ Star this repository if it helped you learn WSO2 Identity Server!**

Made by [PasinduSuraweera](https://github.com/PasinduSuraweera)

</div>
