#!/bin/bash
set -e

APP_NAME="web-znbg"
TAG="v1.0"
IMAGE_NAME="$APP_NAME:$TAG"
TAR_NAME="${APP_NAME}-arm64.tar"

echo "=== Starting ARM64 Build for $APP_NAME ==="

# 1. Cleanup
if [ -f "$TAR_NAME" ]; then
    echo "Removing old export file: $TAR_NAME"
    rm "$TAR_NAME"
fi

# 2. Build (Force No Cache to prevent bloat and Ensure ARM64)
echo "Building Docker Image (Platform: linux/arm64, No Cache)..."
echo "This may take a few minutes..."
docker buildx build --platform linux/arm64 --no-cache -t "$IMAGE_NAME" --load .

# 3. Export
echo "Exporting image to $TAR_NAME..."
docker save -o "$TAR_NAME" "$IMAGE_NAME"

# 4. Verify
echo "=== Build Complete ==="
echo "Exported File: $TAR_NAME"
ls -lh "$TAR_NAME"

echo ""
echo "=== Deployment Instructions ==="
echo "1. Transfer $TAR_NAME to your ARM server."
echo "2. Run on server:"
echo "   docker load -i $TAR_NAME"
echo "   docker stop ${APP_NAME}-app || true"
echo "   docker rm ${APP_NAME}-app || true"
echo "   mkdir -p /home/XT/data/uploads"
echo "   chmod -R 777 /home/XT/data/uploads"
echo "   docker run -d -p 3000:3000 \\"
echo "     --name ${APP_NAME}-app \\"
echo "     -v \$(pwd)/data/uploads:/app/data/uploads \\"
echo "     -e DATABASE_URL=\"file:./data/dev.db\" \\"
echo "     $IMAGE_NAME"
