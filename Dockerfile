# syntax=docker/dockerfile:1

FROM node:24-alpine AS build
WORKDIR /src
COPY package.json package-lock.json ./
COPY anketa-core/package.json anketa-core/
COPY anketa-ui/package.json anketa-ui/
COPY anketa-backend/package.json anketa-backend/
RUN npm ci
COPY tsconfig.base.json ./
COPY catalogs catalogs
COPY anketa-core anketa-core
COPY anketa-ui anketa-ui
COPY anketa-backend anketa-backend
ARG VITE_SENTRY_DSN=""
ARG VITE_PLANTUML_URL=""
RUN npm run build -w anketa-ui -w anketa-backend

FROM node:24-alpine
ENV NODE_ENV=production PORT=3001 UI_DIR=/app/ui
WORKDIR /app
COPY package.json package-lock.json ./
COPY anketa-core/package.json anketa-core/
COPY anketa-ui/package.json anketa-ui/
COPY anketa-backend/package.json anketa-backend/
# runtime dependencies of the backend only; anketa-core is bundled into dist
RUN npm ci --omit=dev -w anketa-backend --include-workspace-root=false && npm cache clean --force
COPY --from=build /src/anketa-backend/dist anketa-backend/dist
COPY --from=build /src/anketa-ui/dist ui
USER node
EXPOSE 3001
HEALTHCHECK CMD wget -qO- http://127.0.0.1:3001/healthz >/dev/null || exit 1
CMD ["node", "anketa-backend/dist/index.js"]
