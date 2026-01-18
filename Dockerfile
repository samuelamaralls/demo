# ============================================================================
# Dockerfile para Aplicação Kubernetes
# 
# Este Dockerfile segue boas práticas:
# - Multi-stage build para imagem final menor
# - Usuário não-root para segurança
# - Healthcheck configurado
# - Variáveis de ambiente documentadas
# ============================================================================

# ============================================================================
# Estágio 1: Base
# ============================================================================
FROM node:18-alpine AS base

# Instalar dependências de sistema necessárias
RUN apk add --no-cache \
    dumb-init \
    && rm -rf /var/cache/apk/*

# Criar usuário não-root
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

WORKDIR /app

# ============================================================================
# Estágio 2: Dependencies (se necessário no futuro)
# ============================================================================
FROM base AS deps

# Copiar package.json
COPY --chown=nodejs:nodejs package.json ./

# Instalar dependências (se houver)
# RUN npm ci --only=production && npm cache clean --force

# ============================================================================
# Estágio 3: Runtime
# ============================================================================
FROM base AS runtime

# Variáveis de ambiente
ENV NODE_ENV=production
ENV PORT=3000
ENV APP_NAME=demo
ENV HEALTHCHECK_PATH=/health
ENV ENVIRONMENT=dev

# Copiar arquivos da aplicação
COPY --chown=nodejs:nodejs app.js ./
COPY --chown=nodejs:nodejs package.json ./

# Tornar app.js executável
RUN chmod +x app.js

# Mudar para usuário não-root
USER nodejs

# Expor porta da aplicação
EXPOSE 3000

# Healthcheck para Kubernetes
# O healthcheck verifica o endpoint configurado
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Usar dumb-init para gerenciar processos corretamente
# dumb-init garante que sinais sejam propagados corretamente
ENTRYPOINT ["dumb-init", "--"]

# Comando de inicialização
CMD ["node", "app.js"]

