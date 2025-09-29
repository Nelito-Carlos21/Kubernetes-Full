FROM node:18-alpine as build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
# Proxy API requests to backend via /api - this assumes backend service is available
# If you need custom nginx.conf, add it here
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
