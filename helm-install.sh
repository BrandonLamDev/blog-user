#!/bin/bash

set -e

APP_NAME="blog-user"
IMAGE_NAME="blog-user-image"
IMAGE_TAG=$(date +%s)

echo "Step 1: Clear dist..."
rm -rf dist

echo "Step 2: Building app and Docker image..."
docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .

echo "Step 2.5: Create deployment if it doesnt exist..."
kubectl apply -f deployment.yaml

echo "Step 3: Updating Kubernetes deployment image..."
kubectl set image deployment/${APP_NAME} \
  ${APP_NAME}=${IMAGE_NAME}:${IMAGE_TAG}

echo "Step 4: Waiting for rollout to complete..."
kubectl rollout status deployment/${APP_NAME}

echo "Deployment complete!"