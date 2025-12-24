#!/bin/bash

echo "🔍 Security Verification Script"
echo "================================"
echo ""

# Check if .env is tracked
echo "1. Checking if .env is tracked in git..."
if git ls-files | grep -q "^\.env$"; then
    echo "   ❌ FAIL: .env is tracked in git!"
    exit 1
else
    echo "   ✅ PASS: .env is NOT tracked"
fi

# Check if .env exists locally
echo ""
echo "2. Checking if .env exists locally..."
if [ -f .env ]; then
    echo "   ✅ PASS: .env exists locally (for your use)"
else
    echo "   ⚠️  WARNING: .env does not exist locally"
fi

# Check if .env.example exists
echo ""
echo "3. Checking if .env.example exists..."
if [ -f .env.example ]; then
    echo "   ✅ PASS: .env.example exists"
else
    echo "   ❌ FAIL: .env.example is missing!"
    exit 1
fi

# Check if .gitignore includes .env
echo ""
echo "4. Checking if .gitignore includes .env..."
if grep -q "^\.env$" .gitignore; then
    echo "   ✅ PASS: .gitignore includes .env"
else
    echo "   ❌ FAIL: .gitignore does not include .env!"
    exit 1
fi

# Check remote
echo ""
echo "5. Checking git remote..."
REMOTE=$(git remote get-url origin 2>/dev/null)
if [ -n "$REMOTE" ]; then
    echo "   ✅ PASS: Remote configured: $REMOTE"
else
    echo "   ❌ FAIL: No remote configured!"
    exit 1
fi

# Check for uncommitted changes
echo ""
echo "6. Checking for uncommitted changes..."
if git diff-index --quiet HEAD --; then
    echo "   ✅ PASS: No uncommitted changes"
else
    echo "   ⚠️  WARNING: You have uncommitted changes"
fi

echo ""
echo "================================"
echo "✅ All security checks passed!"
echo ""
echo "You are ready to push to GitHub:"
echo "  git push -u origin master"
echo ""

