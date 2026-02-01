@echo off
echo Starting local server...
echo Open this link: http://localhost:8000/proposal.html
echo Press Ctrl+C to stop the server
python -m http.server 8000
pause