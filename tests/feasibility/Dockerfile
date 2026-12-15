FROM node:24.24.0-bookworm-slim@sha256:115c0283a4266dd3efe6c0cd3841738842d8fd66fb8b4fd2eebbaee2ff7d27b8
WORKDIR /workspace
RUN npm install --global pnpm@10.28.0
COPY .npmrc package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/app/package.json ./apps/app/
COPY apps/collector/package.json ./apps/collector/
COPY packages/db/package.json ./packages/db/
COPY packages/shared/package.json ./packages/shared/
COPY tests/feasibility/package.json ./tests/feasibility/
RUN pnpm install --frozen-lockfile
COPY tests/feasibility ./tests/feasibility
USER node
WORKDIR /workspace/tests/feasibility
CMD ["node", "--test", "auth.test.mjs", "queue.test.mjs"]
