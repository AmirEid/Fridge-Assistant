#!/bin/bash

set -e

echo "=============================="
echo "   Lazy Welcome — Setup"
echo "=============================="
echo ""

# ── .env setup ────────────────────────────────────────────────────────────────

if [ -f .env ]; then
    echo ".env already exists. Skipping creation."
else
    echo "Let's configure your environment variables."
    echo ""

    read -p "Backend URL (e.g. http://localhost:3000): " backend_url
    while [ -z "$backend_url" ]; do
        echo "Backend URL cannot be empty."
        read -p "Backend URL: " backend_url
    done

    read -p "Max polling retries [default: 10]: " retries
    retries=${retries:-10}

    cat > .env <<EOF
EXPO_PUBLIC_BACKEND_URL=$backend_url
EXPO_PUBLIC_RETRIES=$retries
EOF

    echo ""
    echo ".env created."
fi

echo ""

# ── Dependencies ───────────────────────────────────────────────────────────────

echo "Installing dependencies..."
npm install

echo ""
echo "Aligning Expo native packages..."
npx expo install \
  expo-constants \
  expo-font \
  expo-haptics \
  expo-image \
  expo-linking \
  expo-router \
  expo-splash-screen \
  expo-status-bar \
  expo-symbols \
  expo-system-ui \
  expo-web-browser \
  react-native-gesture-handler \
  react-native-pager-view \
  react-native-reanimated \
  react-native-safe-area-context \
  react-native-screens

echo ""
echo "=============================="
echo "   Setup complete!"
echo "=============================="
echo ""
echo "Start the app with:"
echo "  npx expo start"
echo ""
echo "Or for a specific platform:"
echo "  npm run ios"
echo "  npm run android"
echo "  npm run web"
