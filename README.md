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
