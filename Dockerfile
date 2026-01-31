FROM node:20-alpine

ENV NPM_CONFIG_FUND=false \
    NPM_CONFIG_AUDIT=false \
    NPM_CONFIG_PRODUCTION=false

WORKDIR /app

# 1. Копируем только package.json и lock — для кеша
COPY package*.json ./

RUN if [ -f package-lock.json ]; then \
      echo "Using npm ci with dev deps" && npm ci --include=dev; \
    else \
      echo "Using npm install with dev deps" && npm install --include=dev --no-audit --no-fund; \
    fi

# 2. Копируем весь проект (src/, public/, index.html, vite.config.js и т.д.)
COPY module-1-todo-list .

# 3. Сборка Vite → dist/
RUN npm run build

# 4. http-server для раздачи staitc-файлов
RUN npm install -g http-server

EXPOSE 80

CMD ["http-server", "dist", "-p", "80"]