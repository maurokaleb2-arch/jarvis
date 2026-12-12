# JARVIS — servidor

Servidor Node.js que conecta o seu site JARVIS à API da OpenAI.

## Publicar no GitHub e Render

1. Envie estes arquivos para o repositório GitHub `jarvis-assistant`.
2. No Render, crie um **Web Service** e conecte esse repositório.
3. Runtime: **Node**.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Em **Environment**, crie `OPENAI_API_KEY` e cole o valor da chave da OpenAI.
7. Faça o deploy.

Depois do deploy, teste `https://SEU-SERVICO.onrender.com/health`.
Deve retornar um JSON com `status: online`.

## Importante

- Nunca publique sua chave no GitHub ou no HTML.
- Configure a chave somente em Environment no Render.
- A API é cobrada separadamente do ChatGPT.
- Este projeto usa `gpt-4o-mini`; disponibilidade e preço dependem da conta/API.
- A voz é feita pelo navegador no dispositivo, não pelo servidor.
