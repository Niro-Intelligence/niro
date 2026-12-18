# Starts the published Niro MCP server over stdio, for directories that check a server in a container.
FROM node:22-slim
RUN npm install -g @niroai/niro@2.6.1
USER node
WORKDIR /home/node
ENV NIRO_MCP_MODE=local
ENTRYPOINT ["niro", "mcp", "serve"]
