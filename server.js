const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Mascara o token para não expor o valor completo nos logs do Render.
// Para mostrar o token inteiro, defina SHOW_TOKEN=true nas variáveis de ambiente.
const SHOW_TOKEN = process.env.SHOW_TOKEN === "true";

function maskToken(token) {
  if (!token) return token;
  if (SHOW_TOKEN) return token;
  if (token.length <= 8) return "****";
  return `${token.slice(0, 4)}****${token.slice(-4)}`;
}

// Rota: /:token/:tenantId/:protocol/:ticketId
app.get("/:token/:tenantId/:protocol/:ticketId", (req, res) => {
  const { token, tenantId, protocol, ticketId } = req.params;

  console.log("=== Requisição recebida ===");
  console.log(`Data:      ${new Date().toISOString()}`);
  console.log(`URL:       ${req.originalUrl}`);
  console.log(`IP:        ${req.ip}`);
  console.log(`token:     ${maskToken(token)}`);
  console.log(`tenantId:  ${tenantId}`);
  console.log(`protocol:  ${protocol}`);
  console.log(`ticketId:  ${ticketId}`);
  console.log("===========================");

  res.json({
    ok: true,
    recebido: { tenantId, protocol, ticketId },
  });
});

// Health check (o Render pode usar para verificar se o serviço está no ar)
app.get("/", (req, res) => {
  res.send("Serviço de logs ativo.");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
