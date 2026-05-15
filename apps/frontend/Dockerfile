# syntax=docker/dockerfile:1.10

FROM node:26.1.0-alpine3.23 AS base
RUN npm install -g pnpm@11.0.8
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./
COPY apps/frontend/package.json apps/frontend/
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --filter @webapp/frontend

# development target for docker compose watch
FROM deps AS dev
COPY tsconfig.base.json ./
COPY apps/frontend ./apps/frontend
EXPOSE 5173
CMD ["pnpm", "--filter", "@webapp/frontend", "dev", "--host"]

# build stage
FROM deps AS builder
COPY tsconfig.base.json ./
COPY apps/frontend ./apps/frontend
RUN pnpm --filter @webapp/frontend build

# nginx runtime
FROM nginx:1.30.0-alpine3.23 AS runner
COPY --from=builder /app/apps/frontend/dist /usr/share/nginx/html
COPY apps/frontend/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
ENTRYPOINT ["nginx", "-g", "daemon off;"]
