# Builds the site, then serves the static files with Caddy.
FROM node:24-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG HALID_REPO=/halid
ARG SITE_URL
ENV HALID_REPO=$HALID_REPO SITE_URL=$SITE_URL
RUN --mount=type=bind,from=halid,target=/halid npm run build

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /site/dist /srv
EXPOSE 8080
