# 👮 Role-Based Access Control (RBAC) Guide

This guide explains how to implement and configure Role-Based Access Control using WSO2 Identity Server and Next.js.

## 🎯 Overview

RBAC allows us to restrict access to specific parts of the application based on the user's assigned roles.
- **Admin**: Can see the "Admin Dashboard" and sensitive data.
- **User**: Can only see their profile and basic information.

## ⚙️ WSO2 Identity Server Configuration

### 1. Create Roles
1. Log in to the **Console** (`https://localhost:9443/console`).
2. Navigate to **User Management** > **Roles**.
3. Click **+ New Role**.
4. Create a role named `admin`.
   - *Note: Ensure the role name is lowercase or matches exactly what you check for in the code.*
5. Click **Finish**.

### 2. Assign Roles to Users
1. Navigate to **User Management** > **Users**.
2. Select a user (e.g., your test user).
3. Go to the **Roles** tab.
4. Assign the `admin` role to the user.

### 3. Expose Roles in ID Token
For the Next.js app to "know" about these roles, they must be sent in the OIDC ID Token.
1. Go to **Applications** > **NextJS-Demo-App**.
2. Select **User Attributes**.
3. Ensure **"Include User Groups"** is checked.
   - *In some WSO2 versions, you may need to map the "Groups" claim to a specific OIDC claim like `groups` or `roles`.*

## 💻 Next.js Implementation

### 1. Capturing the Role (`auth.ts`)
We use the `jwt` and `session` callbacks in NextAuth to persist the roles from the ID Token into the session.

```typescript
// lib/auth.ts
callbacks: {
  async jwt({ token, account, profile }) {
    if (account && profile) {
      // Map the 'groups' claim from WSO2 to the token
      token.groups = profile.groups || []; 
    }
    return token;
  },
  async session({ session, token }) {
    // Pass the groups from token to the client session
    if (session.user) {
      session.user.groups = token.groups;
    }
    return session;
  }
}
```

### 2. Protecting Routes (`dashboard/page.tsx`)
We check the session for the required role before rendering sensitive content.

```tsx
// app/dashboard/page.tsx
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  
  // Check if user has 'admin' role
  const isAdmin = session?.user?.groups?.includes("admin");

  return (
    <div>
      <h1>Dashboard</h1>
      {isAdmin ? (
        <AdminPanel />
      ) : (
        <p>Welcome, User. You do not have admin privileges.</p>
      )}
    </div>
  );
}
```

### 3. Client-Side Protection
You can also use the `useSession` hook for client-side conditional rendering.

```tsx
const { data: session } = useSession();
const isAdmin = session?.user?.groups?.includes("admin");

if (isAdmin) {
  // Render admin button
}
```
