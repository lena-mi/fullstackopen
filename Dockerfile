FROM node:22-alpine AS frontend

WORKDIR /app/frontend

COPY part2/phonebook/package*.json ./
RUN npm ci
COPY part2/phonebook/index.html ./index.html
COPY part2/phonebook/vite.config.js ./vite.config.js
COPY part2/phonebook/src ./src
COPY part2/phonebook/public ./public
RUN npm run build

FROM node:22-alpine

WORKDIR /app

COPY part3/phonebook/package*.json ./
RUN npm ci --omit=dev
COPY part3/phonebook/index.js ./index.js
COPY part3/phonebook/models ./models
COPY --from=frontend /app/frontend/dist ./dist

CMD ["npm", "start"]
