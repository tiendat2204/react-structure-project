# --- build ---
FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# --ignore-scripts: no git (and so no husky) inside the image.
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY . .

# Vite bakes VITE_* values into the bundle at build time, so they are build args, not runtime env.
# Override with: docker build --build-arg VITE_API_BASE_URL=https://api.example.com/api/v1 .
ARG VITE_APP_TITLE="React Structure Project"
ARG VITE_API_BASE_URL=/api/v1
ARG VITE_USE_MOCKS=true
ENV VITE_APP_TITLE=${VITE_APP_TITLE} \
    VITE_API_BASE_URL=${VITE_API_BASE_URL} \
    VITE_USE_MOCKS=${VITE_USE_MOCKS}

RUN pnpm build

# --- runtime ---
FROM nginx:stable-alpine AS runtime
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
