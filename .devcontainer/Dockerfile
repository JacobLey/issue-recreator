# https://github.com/devcontainers/images/blob/main/src/base-debian/history
ARG BASE_IMAGE=mcr.microsoft.com/devcontainers/base:2.2.1-debian13@sha256:1f851004adcd3dff3776b4a1da86727cf52280b0fdc9d5b0568c9c7d74274286
ARG NODE_IMAGE=node:26.13.0-trixie-slim@sha256:e4db4c914bf8ad241bd24804fc25d272d89bad97e68cdc8a1414862790a02c39

FROM ${NODE_IMAGE} AS node

FROM ${BASE_IMAGE}
# Only the node binary: pnpm proxies npm's registry commands
COPY --from=node /usr/local/bin/node /usr/local/bin/node
RUN apt-get update \
    && apt-get install --yes --no-install-recommends vim \
    && rm -rf /var/lib/apt/lists/*

# The base image's non-root user
USER vscode
ARG PNPM_VERSION=12.24.0
ENV PNPM_HOME="/home/vscode/.local/share/pnpm"
# pnpm 11+ installs global binaries (including itself) under `bin`
ENV PATH="$PNPM_HOME/bin:$PATH"
RUN curl -fsSL https://get.pnpm.io/install.sh | env PNPM_VERSION=$PNPM_VERSION SHELL=bash sh -
