#!/usr/bin/env node

/**
 * Aplicação Hello World para Kubernetes
 * 
 * Esta é uma aplicação Node.js simples que:
 * - Escuta na porta configurada
 * - Expõe endpoint de healthcheck
 * - Retorna mensagem de boas-vindas
 * 
 * Gerada automaticamente via Backstage Scaffolder
 */

const http = require('http');

// Configurações da aplicação
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'demo';
const HEALTHCHECK_PATH = process.env.HEALTHCHECK_PATH || '/health';

// Criar servidor HTTP
const server = http.createServer((req, res) => {
  // Headers padrão
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('X-App-Name', APP_NAME);

  // Rota de healthcheck
  if (req.url === HEALTHCHECK_PATH && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: 'healthy',
      app: APP_NAME,
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    }));
    return;
  }

  // Rota raiz - Hello World
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      message: `Hello World from ${APP_NAME}!`,
      app: APP_NAME,
      environment: process.env.ENVIRONMENT || 'dev',
      version: '1.0.0',
      timestamp: new Date().toISOString()
    }));
    return;
  }

  // Rota de informações
  if (req.url === '/info' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      app: APP_NAME,
      environment: process.env.ENVIRONMENT || 'dev',
      port: PORT,
      nodeVersion: process.version,
      platform: process.platform,
      uptime: process.uptime()
    }));
    return;
  }

  // Rota não encontrada
  res.writeHead(404);
  res.end(JSON.stringify({
    error: 'Not Found',
    path: req.url
  }));
});

// Tratamento de erros
server.on('error', (err) => {
  console.error('Erro no servidor:', err);
  process.exit(1);
});

// Iniciar servidor
server.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 ${APP_NAME} rodando na porta ${PORT}`);
  console.log(`📍 Healthcheck disponível em: http://localhost:${PORT}${HEALTHCHECK_PATH}`);
  console.log(`🌍 Ambiente: ${process.env.ENVIRONMENT || 'dev'}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM recebido, encerrando servidor...');
  server.close(() => {
    console.log('Servidor encerrado');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT recebido, encerrando servidor...');
  server.close(() => {
    console.log('Servidor encerrado');
    process.exit(0);
  });
});

