# Agente Clau — UI (Next.js)

Uma interface leve em Next.js para conversar com um agente de IA. Este repositório contém a
UI, rotas de API de exemplo (proxy para StackSpot) e instruções rápidas para rodar e integrar
com seu provedor de modelos preferido.

Por que usar este projeto

- Rápido para iniciar e testar localmente.
- Ponto de partida para conectar a serviços de geração de texto (StackSpot, OpenAI, Anthropic).
- Componentes e páginas prontos para customização.

## Pré-requisitos

- Node.js 16+ (LTS recomendado)
- npm, yarn ou pnpm

## Começando

Use um caminho genérico para navegar ao diretório do projeto. Exemplos:

Windows (cmd/powershell):

```cmd
cd C:\caminho\para\seu\projeto\agente-clau
npm install
npm run dev
# Abra http://localhost:3000
```

macOS / Linux:

```bash
cd /caminho/para/seu/projeto/agente-clau
npm install
npm run dev
# Abra http://localhost:3000
```

## Configuração de variáveis de ambiente (exemplo)

1. Crie o arquivo local de variáveis de ambiente a partir do exemplo (se existir):

Windows:

```cmd
copy .env.local.example .env.local
```

macOS / Linux:

```bash
cp .env.local.example .env.local
```

2. Edite `.env.local` e preencha as chaves com valores do seu provedor. Nunca insira chaves
   reais em commits públicos. Exemplo de placeholders:

```
STACKSPOT_CLIENT_ID=your-client-id-here
STACKSPOT_CLIENT_SECRET=your-client-secret-here
STACKSPOT_REALM=stackspot-freemium
STACKSPOT_AGENT_ID=your-agent-id-here
# Opcional: sobrescreva endpoints
STACKSPOT_IDM_URL=https://idm.stackspot.com
STACKSPOT_CHAT_URL=https://genai-inference-app.stackspot.com
```

> Segurança: nunca comite arquivos com segredos. Use `.env.local` no desenvolvimento e um
> gerenciador de segredos no ambiente de produção.

## Como funciona (visão rápida)

- O frontend chama `/api/stackspot_chat` (veja `pages/index.tsx`).
- `pages/api/stackspot_chat.ts` troca credenciais com o IdM do StackSpot (client_credentials)
  e encaminha as requisições ao endpoint de chat do agente.

## Estrutura do projeto

- `components/` — componentes React reutilizáveis
- `pages/` — páginas e rotas API (Next.js)
- `public/` — assets estáticos
- `styles/` — CSS global
- `scripts/` — scripts utilitários

