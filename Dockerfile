FROM node:24-alpine3.21

WORKDIR /app

COPY package.* ./

RUN npm install

COPY . .

ENV DATABASE_URL=postgresql://postgres:postgres@localhost:5432/dummy_users

RUN npx prisma generate
RUN npm run build

EXPOSE 3000

CMD [ "npm","run", "dev:docker" ]
