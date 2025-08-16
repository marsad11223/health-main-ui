FROM node:20-alpine AS builder
WORKDIR /app


COPY package.json ./
RUN npm cache clean --force
RUN npm install -g npm@10.8.2

RUN yarn install
COPY . .
RUN yarn build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app ./
EXPOSE 3000
CMD ["yarn", "start"]