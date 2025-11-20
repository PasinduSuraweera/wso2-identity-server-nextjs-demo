Write-Host "Starting WSO2 Identity Server + Next.js Demo Setup..."

# Check if Docker is running
$dockerInfo = docker info 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Docker is not running. Please start Docker and try again." -ForegroundColor Red
    exit 1
}

# Check for Node.js
try {
    $nodeVersion = node --version
} catch {
    Write-Host "Error: Node.js is not installed." -ForegroundColor Red
    exit 1
}

# Install Next.js dependencies
Write-Host "Installing Next.js dependencies..."
Push-Location nextjs-app
npm install
Pop-Location

# Start Docker Compose
Write-Host "Starting infrastructure..."
docker-compose up -d

Write-Host "Waiting for WSO2 Identity Server to start..."
Write-Host "You can follow the logs with: docker-compose logs -f wso2is"

Write-Host "----------------------------------------------------------------" -ForegroundColor Green
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "1. Access WSO2 IS Console at https://localhost:9443/console"
Write-Host "   (Default credentials: admin / admin)"
Write-Host "2. Create an OIDC Application in WSO2 IS:"
Write-Host "   - Name: NextJS App"
Write-Host "   - Authorized Redirect URLs: http://localhost:3000/api/auth/callback/wso2is"
Write-Host "   - Allowed Grant Types: Code, Refresh Token"
Write-Host "   - Copy Client ID and Client Secret"
Write-Host "3. Update nextjs-app/.env.local with Client ID and Secret"
Write-Host "4. Start Next.js app:"
Write-Host "   cd nextjs-app"
Write-Host "   npm run dev"
Write-Host "----------------------------------------------------------------" -ForegroundColor Green
