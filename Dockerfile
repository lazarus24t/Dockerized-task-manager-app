FROM node:slim
WORKDIR /app
COPY package.json task.js ./
RUN chmod +x task.js
ENTRYPOINT ["node", "task.js"]
