
FROM node:22-bookworm-slim

WORKDIR /app

RUN apt-get update && apt-get install -y python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm install --build-from-source

COPY . .

ENV DB_PATH=/app/data/assignments.db

EXPOSE 5000

CMD ["npm", "start"]
