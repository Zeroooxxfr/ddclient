$ErrorActionPreference = "Stop"
Write-Host "Building GRID Client for Windows..."
if (-not (Get-Command cmake -ErrorAction SilentlyContinue)) { throw "Install CMake and Visual Studio Build Tools (C++ workload) first." }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw "Install Node.js LTS first." }
npm install
cmake -S native -B build/native
cmake --build build/native --config Release
New-Item -ItemType Directory -Force -Path build/native/Release | Out-Null
if (-not (Test-Path build/native/Release/grid_native.exe)) { throw "C++ helper was not produced. Check your CMake generator/output path." }
npm run dist:win
Write-Host "Finished. Look in the dist folder for the installer and ZIP."
