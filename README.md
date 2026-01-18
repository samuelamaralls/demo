# demo

Aplicação Kubernetes gerada automaticamente via Backstage Scaffolder.

## Informações da Aplicação

- **Nome**: demo
- **Time**: devops
- **Ambiente**: dev
- **Porta**: 3000
- **Healthcheck**: /health

## Estrutura do Projeto

```
.
├── app.js              # Aplicação Node.js principal
├── package.json        # Dependências e scripts
├── Dockerfile          # Imagem Docker da aplicação
├── .dockerignore       # Arquivos ignorados no build
├── catalog-info.yaml   # Metadados para o Backstage
└── helm/              # Helm Chart
    └── app/
        ├── Chart.yaml
        ├── values.yaml
        └── templates/
            ├── deployment.yaml
            ├── service.yaml
            ├── ingress.yaml
            └── ...
```

## Como Executar Localmente

```bash
# Instalar dependências (se houver)
npm install

# Executar aplicação
npm start

# Ou diretamente
node app.js
```

A aplicação estará disponível em `http://localhost:3000`

## Endpoints

- `GET /` - Mensagem de boas-vindas
- `GET /health` - Healthcheck
- `GET /info` - Informações da aplicação

## Build da Imagem Docker

```bash
# Build da imagem
docker build -t demo:latest .

# Executar container
docker run -p 3000:3000 demo:latest
```

## Deploy com Helm

```bash
# Instalar o chart
helm install demo ./helm/app

# Atualizar o chart
helm upgrade demo ./helm/app

# Verificar status
helm status demo

# Desinstalar
helm uninstall demo
```

## Personalização

### Variáveis de Ambiente

A aplicação aceita as seguintes variáveis de ambiente:

- `PORT` - Porta da aplicação (padrão: 3000)
- `APP_NAME` - Nome da aplicação (padrão: demo)
- `HEALTHCHECK_PATH` - Caminho do healthcheck (padrão: /health)
- `ENVIRONMENT` - Ambiente de execução (padrão: dev)

### Helm Values

Edite `helm/app/values.yaml` para personalizar:

- Recursos (CPU/Memória)
- Número de réplicas
- Configurações de ingress
- Variáveis de ambiente
- Healthchecks

## Boas Práticas Implementadas

✅ **Segurança**
- Container roda como usuário não-root
- Security contexts configurados
- Service account dedicada

✅ **Observabilidade**
- Healthchecks configurados (liveness e readiness)
- Endpoints de monitoramento
- Labels padronizados

✅ **Confiabilidade**
- Graceful shutdown
- Pod Disruption Budget (opcional)
- Rolling updates configurados

✅ **Manutenibilidade**
- Código documentado
- Helm Chart bem estruturado
- Valores configuráveis

## Próximos Passos

1. **CI/CD**: Configure pipelines para build e deploy automático
2. **Monitoramento**: Adicione métricas (Prometheus) e logs (ELK/Loki)
3. **Secrets**: Configure secrets do Kubernetes para dados sensíveis
4. **ConfigMaps**: Use ConfigMaps para configurações específicas do ambiente
5. **Autoscaling**: Configure HPA (Horizontal Pod Autoscaler) se necessário

## Suporte

Para suporte, entre em contato com o time: **devops**

