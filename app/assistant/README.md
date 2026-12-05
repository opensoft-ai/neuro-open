# Assistente (chatbot)

Tudo o que é do chatbot fica nesta pasta. Ele roda dentro do próprio `web`, sem servidor à parte, e é opcional: sem a chave do provedor, as telas continuam com as respostas de demonstração.

O provedor atual é o **Google Gemini**, com o modelo `gemini-3.1-flash-lite`, chamado pelo [AI SDK](https://ai-sdk.dev).

## Como ligar

1. Crie uma chave em https://aistudio.google.com/apikey.
2. Preencha o `.env`:

   ```
   AI_PROVIDER=google
   AI_MODEL=gemini-3.1-flash-lite
   GEMINI_API_KEY=<sua chave>
   ```

3. Reinicie o `web`. O selo das telas muda de "Demonstração" para "Experimental".

## Arquivos

| Arquivo                                    | Papel                                                                |
| ------------------------------------------ | -------------------------------------------------------------------- |
| `providers.ts`                             | registro de provedores: o único arquivo que sabe qual IA está em uso |
| `assistant.ts`                             | liga o provedor ao prompt e devolve o texto em streaming             |
| `system.md` + `prompt.ts`                  | instruções do modelo, versionadas                                    |
| `redaction.ts`                             | troca nome de paciente por iniciais e remove CPF, telefone e e-mail  |
| `assistant_controller.ts` + `validator.ts` | rota `POST /api/assistant`                                           |

As telas que usam o assistente são `/assistant` (`public/js/pages/assistant.js`) e o painel do visualizador (`public/js/vis-assist.js`). As duas falam com a rota por `public/js/ai.js`.

## Fluxo de uma pergunta

1. A tela monta o contexto com o que o perfil já vê: a fila, na tela do assistente, ou o exame aberto, no visualizador.
2. O controller confere o login e passa o texto por `redaction.ts`.
3. `assistant.ts` envia o contexto ao modelo com as instruções de `system.md`.
4. A resposta volta em streaming até a tela.

O modelo nunca recebe nome, CPF ou telefone de paciente. O assistente só sugere: quem grava no laudo é o médico, pelo botão "Inserir no laudo".

## Trocar ou adicionar um provedor

O resto do código só conhece o tipo `LanguageModel` do AI SDK. Para usar o OpenAI, por exemplo:

1. Instale o pacote do provedor:

   ```
   npm install @ai-sdk/openai
   ```

2. Registre o provedor em `providers.ts`:

   ```ts
   import { createOpenAI } from '@ai-sdk/openai'

   export const PROVIDERS: Record<string, Provider> = {
     google: { ... },
     openai: {
       apiKeyEnv: 'OPENAI_API_KEY',
       create: (model, apiKey) => createOpenAI({ apiKey })(model),
     },
   }
   ```

3. Em `start/env.ts`, adicione `OPENAI_API_KEY: Env.schema.string.optional()`.
4. No `.env`, defina `AI_PROVIDER=openai`, `AI_MODEL=<modelo>` e `OPENAI_API_KEY=<chave>`.

Rota, prompt e telas não mudam.

## Testes

Os testes usam um modelo simulado e não gastam chamadas de API:

- `tests/unit/assistant/`: provedores, prompt e anonimização;
- `tests/functional/assistant.spec.ts`: a rota.

Para rodar só esses: `node ace test unit functional --files assistant`.
