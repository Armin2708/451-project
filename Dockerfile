# Multi-stage build for production

# Backend stage
FROM node:20-alpine AS backend
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY backend ./backend
EXPOSE 5000

# Frontend stage
FROM node:20-alpine AS frontend-build
WORKDIR /app
COPY frontend/package*.json ./
RUN npm install
COPY frontend ./
RUN npm run build

# Final stage
FROM node:20-alpine
WORKDIR /app

# Copy backend dependencies and code
COPY --from=backend /app/node_modules ./node_modules
COPY --from=backend /app/backend ./backend
COPY package*.json ./

# Copy frontend build
COPY --from=frontend-build /app/build ./frontend/build

# Install serve to serve frontend
RUN npm install -g serve

# Expose ports
EXPOSE 5000 3000

# Start script
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

CMD ["/docker-entrypoint.sh"]
