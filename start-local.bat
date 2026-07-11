@echo off
set ROOT=%~dp0
start "Jewellery Website" cmd /k "cd /d ""%ROOT%"" && npm start"
start "Sanity Studio" cmd /k "cd /d ""%ROOT%studio"" && npm run dev"
start "" "http://localhost:3000"
start "" "http://127.0.0.1:3333"
