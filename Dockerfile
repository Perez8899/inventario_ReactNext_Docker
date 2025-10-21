FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
COPY tailwind.config.js ./
COPY postcss.config.js ./
COPY tsconfig.json ./

RUN npm ci

COPY . .

ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}

ENV HOST=0.0.0.0
ENV PORT=3000

RUN npm run build

EXPOSE 3000

#comando corregido
CMD ["npx", "next", "start", "-H", "0.0.0.0", "-p", "3000"]
