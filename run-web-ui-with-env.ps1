# PowerShell script to run ADK Web UI with environment variables
$envFile = Join-Path $PSScriptRoot ".env"

# Load environment variables from .env file
if (Test-Path $envFile) {
    Get-Content $envFile | ForEach-Object {
        if ($_ -match '^([^=]+)=(.+)$') {
            $key = $matches[1]
            $value = $matches[2]
            [Environment]::SetEnvironmentVariable($key, $value, "Process")
            Write-Host "Loaded: $key" -ForegroundColor Green
        }
    }
} else {
    Write-Host "Error: .env file not found!" -ForegroundColor Red
    exit 1
}

# Verify API key is set
if ([string]::IsNullOrEmpty($env:GOOGLE_GENAI_API_KEY)) {
    Write-Host "Error: GOOGLE_GENAI_API_KEY not found in .env file!" -ForegroundColor Red
    exit 1
}

Write-Host "`nStarting ADK Web UI..." -ForegroundColor Cyan
Write-Host "API Key loaded successfully!`n" -ForegroundColor Green

# Start ADK web server
& "$PSScriptRoot\node_modules\.bin\adk.cmd" web
