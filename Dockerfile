FROM node:26-bookworm AS builder
WORKDIR /app
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi
COPY . .
RUN npm run build && test -s dist/index.html
FROM nginx:stable-alpine
COPY --from=builder /app/dist/ /usr/share/nginx/html/
EXPOSE 80
