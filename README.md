# Agente Cloud — UI (Next.js)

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
cd C:\caminho\para\seu\projeto\agente-cloud
npm install
npm run dev
# Abra http://localhost:3000
```

macOS / Linux:

```bash
cd /caminho/para/seu/projeto/agente-cloud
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

## Dicas e próximos passos

- Remova `tsconfig.tsbuildinfo` e adicione-o ao `.gitignore` se for um artefato gerado.
- Considere adicionar um `.gitattributes` para evitar problemas de EOL entre sistemas.
- Adicione badges (build, license, preview) no topo do README, e screenshots do app.

## Suporte

Se quiser, posso:

- adicionar badges e screenshots,
- traduzir o README para PT-BR mais formal,
- gerar um `.env.local.example` mais completo.

---

Feito com ❤️ — diga como prefere que eu melhore mais (layout, imagens, badges, tradução).

# Agente Cloud — UI (Next.js)

Projeto inicial para uma interface de chat com um agente de IA. Contém um mock API em `pages/api/chat` que deve ser substituído por integração real (OpenAI/Anthropic/StackSpot).

Como executar localmente (Windows - cmd):

```cmd
cd d:\Users\Raiane\Documents\AlphaTech\agente-cloud
npm install
npm run dev
```

Observações:

````markdown
# Agente Cloud — UI (Next.js)

Projeto inicial para uma interface de chat com um agente de IA. O projeto já inclui um proxy para
StackSpot AI em `pages/api/stackspot_chat.ts`. Preencha as variáveis de ambiente para que a
integração fique funcional.

Como executar localmente (Windows - cmd):

```cmd
cd d:\estudo-programacao\projeto-agente-ia\agrente-ia
npm install
npm run dev
```
````

Configurar credenciais StackSpot (localmente):

1. Copie `.env.local.example` para `.env.local` na raiz do projeto.
2. Abra `.env.local` e preencha as seguintes chaves com suas credenciais (não comite esse arquivo):

```
STACKSPOT_CLIENT_ID=your-client-id-here
STACKSPOT_CLIENT_SECRET=your-client-secret-here
STACKSPOT_REALM=stackspot-freemium
STACKSPOT_AGENT_ID=your-agent-id-here
```

As credenciais que você forneceu (cole no `.env.local`):

- Client ID: dbf8d2d6-b796-464f-b20c-fb2ccfad05ff
- Client Key: hv618h9VoF1wUx3hQg8Z9eMF0Y6uDwOW4KLpQIOuvLx7u97twSDc14ePUn4A4L41
- Realm: stackspot-freemium

3. Execute `npm run dev` e abra `http://localhost:3000`.

Como a aplicação funciona:

- O frontend chama `/api/stackspot_chat` (veja `pages/index.tsx`).
- `pages/api/stackspot_chat.ts` faz a troca de credenciais com o IdM do StackSpot
  (client_credentials) e, em seguida, chama o endpoint de chat do agente.

Se precisar sobrescrever os endpoints padrão, adicione em `.env.local`:

```
STACKSPOT_IDM_URL=https://idm.stackspot.com
STACKSPOT_CHAT_URL=https://genai-inference-app.stackspot.com
```

Observação de segurança: nunca suba chaves secretas para o repositório. Use `.env.local`
no desenvolvimento e um secret manager no ambiente de produção.

```

```
