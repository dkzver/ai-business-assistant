FROM node:20-alpine
WORKDIR /app
COPY apps/server/package.json ./package.json
RUN npm install --omit=dev
COPY apps/server/src ./src
ENV NODE_ENV=production
EXPOSE 3001
CMD ["npm", "start"]
