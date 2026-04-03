# Stage 1: Builder
FROM node:25-alpine AS builder
WORKDIR /app
ADD package*.json ./
RUN npm install
ADD . .
RUN npm run build

# Stage 2: Production
FROM node:25-alpine AS runner
WORKDIR /app

# Only copy necessary files from builder
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Install only production dependencies
RUN npm install --production

# Expose the port your app runs on
EXPOSE 3000

# Start the Next.js server
CMD ["npx", "next", "start"]
