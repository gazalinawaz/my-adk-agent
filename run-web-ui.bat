@echo off
cd /d "%~dp0"

REM Load API key from .env file
for /f "tokens=1,2 delims==" %%a in (.env) do (
    if "%%a"=="GOOGLE_GENAI_API_KEY" set GOOGLE_GENAI_API_KEY=%%b
)

REM Start ADK web UI
node_modules\.bin\adk web
