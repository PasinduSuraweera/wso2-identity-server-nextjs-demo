#!/bin/bash

echo "Starting WSO2 Identity Server + Next.js Demo Setup..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
  echo "Error: Docker is not running. Please start Docker and try again."
  exit 1
fi

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed."
    exit 1
fi

# Install Next.js dependencies
echo "Installing Next.js dependencies..."
cd nextjs-app
npm install
cd ..

# Start Docker Compose
echo "Starting infrastructure..."
docker-compose up -d

echo "Waiting for WSO2 Identity Server to start..."
echo "You can follow the logs with: docker-compose logs -f wso2is"

echo "----------------------------------------------------------------"
echo "Setup Complete!"
echo "1. Access WSO2 IS Console at https://localhost:9443/console"
echo "   (Default credentials: admin / admin)"
echo "2. Create an OIDC Application in WSO2 IS:"
echo "   - Name: NextJS App"
echo "   - Authorized Redirect URLs: http://localhost:3000/api/auth/callback/wso2is"
echo "   - Allowed Grant Types: Code, Refresh Token"
echo "   - Copy Client ID and Client Secret"
echo "3. Update nextjs-app/.env.local with Client ID and Secret"
echo "4. Start Next.js app:"
echo "   cd nextjs-app"
echo "   npm run dev"
echo "----------------------------------------------------------------"
