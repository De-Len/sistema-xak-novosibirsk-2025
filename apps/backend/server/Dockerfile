FROM node:22-alpine

WORKDIR /apps/backend

COPY package*.json ./

RUN npm install --omit=dev

COPY . .

EXPOSE 3000

CMD ["node", "server/main.js"]