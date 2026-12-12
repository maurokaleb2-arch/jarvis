import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json({ limit: "1mb" }));

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error("A variável OPENAI_API_KEY não foi configurada.");
  process.exit(1);
}

const openai = new OpenAI({ apiKey });

app.get("/health", (_req, res) => {
  res.json({ status: "online", assistant: "JARVIS" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Envie uma lista de mensagens." });
    }

    const safeMessages = messages
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-20)
      .map(m => ({ role: m.role, content: m.content.slice(0, 8000) }));

    if (!safeMessages.length) {
      return res.status(400).json({ error: "Nenhuma mensagem válida." });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Você é JARVIS, um assistente em português brasileiro. Fale com inteligência, objetividade, humor sutil e postura de assistente tecnológico. Ajude a criar e explicar scripts Roblox/Luau seguros. Nunca afirme que executou ações no dispositivo se apenas forneceu instruções."
        },
        ...safeMessages
      ]
    });

    res.json({ reply: response.choices[0]?.message?.content ?? "Não consegui gerar uma resposta." });
  } catch (error) {
    console.error("Erro na API:", error?.message || error);
    res.status(500).json({ error: "Falha ao conversar com a inteligência artificial." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`JARVIS servidor ativo na porta ${port}`));
