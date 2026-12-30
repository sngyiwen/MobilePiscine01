# weather_app — Expo / React Native
# Run `make` to install dependencies (first time only) and start the dev server.

.PHONY: all start ios android web tunnel install clean re help

all: start

# Start the Expo dev server (scan the QR with Expo Go)
start: node_modules
	npx expo start

# Open directly in the iOS Simulator (needs Xcode)
ios: node_modules
	npx expo start --ios

# Open directly in an Android emulator / device
android: node_modules
	npx expo start --android

# Run in the browser
web: node_modules
	npx expo start --web

# Start with a tunnel (use this on networks that isolate devices, e.g. campus Wi-Fi)
tunnel: node_modules
	npx expo start --tunnel

# Install dependencies
install node_modules:
	npm install

# Remove installed deps and caches
clean:
	rm -rf node_modules .expo

# Clean reinstall + start
re: clean start

help:
	@echo "Targets:"
	@echo "  make / make start   Install deps if needed, then start Expo (QR for phone)"
	@echo "  make ios            Start and open the iOS Simulator"
	@echo "  make android        Start and open an Android emulator/device"
	@echo "  make web            Run in the browser"
	@echo "  make tunnel         Start with a tunnel (campus / isolated networks)"
	@echo "  make install        Install dependencies"
	@echo "  make clean          Remove node_modules and .expo"
	@echo "  make re             Clean reinstall, then start"
