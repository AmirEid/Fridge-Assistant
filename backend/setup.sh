#!/bin/bash

set -e

echo "=============================="
echo "  Lazy Welcome — Backend Setup"
echo "=============================="
echo ""

# ── Prerequisite checks ────────────────────────────────────────────────────────

if ! command -v java &>/dev/null; then
    echo "ERROR: Java is not installed or not on PATH."
    echo "Install Java 21+ from https://adoptium.net/ and re-run this script."
    exit 1
fi

JAVA_VERSION=$(java -version 2>&1 | head -n 1 | sed 's/.*version "\([0-9]*\).*/\1/')
if [ "$JAVA_VERSION" -lt 21 ] 2>/dev/null; then
    echo "ERROR: Java 21 or higher is required. Found version $JAVA_VERSION."
    exit 1
fi

if ! command -v mvn &>/dev/null; then
    echo "ERROR: Maven is not installed or not on PATH."
    echo "Install Maven from https://maven.apache.org/download.cgi and re-run this script."
    exit 1
fi

echo "Java version: $(java -version 2>&1 | head -n 1)"
echo "Maven version: $(mvn -v 2>&1 | head -n 1)"
echo ""

# ── .env setup ─────────────────────────────────────────────────────────────────

if [ -f .env ]; then
    echo ".env already exists. Skipping creation."
else
    echo "Configure your environment variables."
    echo ""

    read -p "Gemini API key: " api_key
    while [ -z "$api_key" ]; do
        echo "API key cannot be empty."
        read -p "Gemini API key: " api_key
    done

    read -p "Gemini model [default: gemini-2.5-flash]: " gemini_model
    gemini_model=${gemini_model:-gemini-2.5-flash}

    cat > .env <<EOF
GEMINI_API_KEY=$api_key
GEMINI_MODEL=$gemini_model
EOF

    echo ""
    echo ".env created."
fi

echo ""

# ── Maven build ────────────────────────────────────────────────────────────────

echo "Downloading dependencies and compiling..."
mvn clean compile -q

echo ""
echo "=============================="
echo "   Setup complete!"
echo "=============================="
echo ""
echo "Start the server with:"
echo "  mvn exec:java"
echo ""
echo "Or compile and run in one step:"
echo "  mvn clean compile exec:java"
echo ""
echo "Run tests with:"
echo "  mvn test"
