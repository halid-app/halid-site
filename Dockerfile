# Builds the site, then serves the static files with Caddy.

# The app repo's guides. Compose's additional context named "halid" replaces this
# stage with a local checkout; without one (the NAS has no git) it downloads a tarball.
FROM alpine:3 AS halid-fetch
ARG HALID_REF=main
ADD https://codeload.github.com/halid-app/halid/tar.gz/${HALID_REF} /tmp/halid.tar.gz
RUN mkdir /halid && tar -xzf /tmp/halid.tar.gz -C /halid --strip-components=1

FROM scratch AS halid
COPY --from=halid-fetch /halid/docs/ /docs/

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
