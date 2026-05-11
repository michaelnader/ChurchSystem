# Exposes the frontend (3001) and backend (5000) to the internet via Cloudflare tunnels.
# After it prints two trycloudflare URLs:
#   1. Put the BACKEND url into Frontend\.env.local as VITE_API_BASE_URL
#   2. Restart the frontend tunnel (Ctrl+C this script and re-run, or just stop/start vite)
#   3. Open the FRONTEND url on your phone
#
# Requirements: cloudflared installed (`winget install --id Cloudflare.cloudflared`),
# frontend (`npm run dev` in Frontend) and backend (`npm run dev` or `node server.js` in Backend/Server) already running.

Write-Host ""
Write-Host "Starting Cloudflare tunnels..." -ForegroundColor Cyan
Write-Host "Make sure frontend (3001) and backend (5000) are already running." -ForegroundColor Yellow
Write-Host ""

# Backend tunnel — port 5000
Start-Process -NoNewWindow -FilePath "cloudflared" `
  -ArgumentList "tunnel","--url","http://localhost:5000" `
  -RedirectStandardOutput "tunnel-backend.log" `
  -RedirectStandardError "tunnel-backend.err.log"

# Frontend tunnel — port 3001
Start-Process -NoNewWindow -FilePath "cloudflared" `
  -ArgumentList "tunnel","--url","http://localhost:3001" `
  -RedirectStandardOutput "tunnel-frontend.log" `
  -RedirectStandardError "tunnel-frontend.err.log"

Start-Sleep -Seconds 6

Write-Host "Backend tunnel URL (use as VITE_API_BASE_URL):" -ForegroundColor Green
Get-Content tunnel-backend.err.log | Select-String "https://.*trycloudflare\.com" | Select-Object -First 1

Write-Host ""
Write-Host "Frontend tunnel URL (open this on your phone):" -ForegroundColor Green
Get-Content tunnel-frontend.err.log | Select-String "https://.*trycloudflare\.com" | Select-Object -First 1

Write-Host ""
Write-Host "Tunnels are running in the background. Use Get-Process cloudflared | Stop-Process to kill them." -ForegroundColor DarkGray
