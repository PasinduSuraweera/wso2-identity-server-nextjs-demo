# 🏗️ Architecture & OIDC Integration

This document details the architectural patterns used to integrate Next.js with WSO2 Identity Server using OpenID Connect (OIDC).

## 🧩 High-Level Architecture

```mermaid
graph TD
    User[User Browser]
    NextApp[Next.js App (Client)]
    NextAuth[NextAuth.js (Server-Side)]
    WSO2[WSO2 Identity Server]

    User -->|1. Access Protected Route| NextApp
    NextApp -->|2. Redirect to Login| NextAuth
    NextAuth -->|3. OIDC Auth Request| WSO2
    WSO2 -->|4. Login Page| User
    User -->|5. Credentials| WSO2
    WSO2 -->|6. Auth Code| NextAuth
    NextAuth -->|7. Exchange Code for Tokens| WSO2
    WSO2 -->|8. ID Token + Access Token| NextAuth
    NextAuth -->|9. Create Session Cookie| User
    User -->|10. Authenticated Request| NextApp
```

## 🔐 Authentication Flow (Authorization Code with PKCE)

We utilize the **Authorization Code Flow with Proof Key for Code Exchange (PKCE)**, which is the recommended standard for modern web applications.

### 1. Initiation
When a user clicks "Sign In", `NextAuth` constructs an authorization URL pointing to WSO2 IS:
- **Endpoint**: `https://localhost:9443/oauth2/authorize`
- **Scopes**: `openid profile email groups`
- **Response Type**: `code`
- **Code Challenge**: SHA256 hash of a random verifier (PKCE).

### 2. Authentication & Consent
The user authenticates directly with WSO2 IS. The Next.js app never sees the user's password. WSO2 IS handles MFA, consent, and user verification.

### 3. Token Exchange
Upon successful login, WSO2 redirects back to `http://localhost:3000/api/auth/callback/wso2is` with a temporary `code`.
- The Next.js server (back-channel) exchanges this `code` and the `code_verifier` for tokens.
- **ID Token**: Contains user identity (sub, email, name, groups).
- **Access Token**: Used to call APIs (if applicable).

### 4. Session Management
NextAuth creates an encrypted `HTTP-Only` cookie containing the session data. This cookie is sent with subsequent requests to the Next.js app.

## 🚪 Federated Logout

Standard logout only clears the local Next.js session. To achieve **Federated Logout** (logging out of the Identity Provider as well), we implemented a custom flow:

1. **Local Logout**: `signOut()` clears the Next.js cookie.
2. **IdP Logout**: The browser is redirected to WSO2's logout endpoint.
   ```
   https://localhost:9443/oidc/logout?id_token_hint=<id_token>&post_logout_redirect_uri=http://localhost:3000
   ```
3. **Redirect**: WSO2 terminates its session and redirects the user back to the Next.js homepage.

## 🛡️ Security Measures

- **PKCE**: Prevents authorization code interception attacks.
- **State Parameter**: Prevents CSRF attacks during the auth flow.
- **HTTP-Only Cookies**: Prevents XSS attacks from stealing session tokens.
- **Server-Side Validation**: Tokens are validated on the server side before creating a session.
