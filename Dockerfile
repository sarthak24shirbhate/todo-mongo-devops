FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY app ./app
EXPOSE 3000
CMD ["node", "app/src/index.js"]


