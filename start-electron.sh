#!/bin/bash
# Start Electron app with virtual display support

# Check if Xvfb is running, if not start it
if ! pgrep -x "Xvfb" > /dev/null; then
    echo "Starting Xvfb (virtual X server)..."
    Xvfb :99 -screen 0 1024x768x24 > /dev/null 2>&1 &
    sleep 2
fi

# Set display and run Electron
export DISPLAY=:99
npm run electron
