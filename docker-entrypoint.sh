#!/bin/sh

# Start backend in background
node backend/server.js &

# Start frontend
serve -s frontend/build -l 3000 &

# Wait for any process to exit
wait -n

# Exit with status of process that exited first
exit $?
