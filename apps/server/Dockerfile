FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY apps/server/package.json ./apps/server/package.json
RUN npm install --workspace @ai-business-assistant/server --include-workspace-root
COPY apps/server ./apps/server
WORKDIR /app/apps/server
ENV NODE_ENV=production
EXPOSE 3001
CMD ["npm", "start"]
