# GitHub → Discord Webhook Notifier

Servicio en Node.js + Express que recibe eventos desde un Webhook de GitHub y los envía como notificaciones a un canal de Discord mediante un Webhook de Discord.

## 🚀 Características
- Recibe eventos del webhook de GitHub.
- Valida la firma `X-Hub-Signature-256` para mayor seguridad.
- Envía notificaciones formateadas a Discord.
- Soporte para eventos como **push**, **issues**, **pull requests**, entre otros.
- Construido con **TypeScript** siguiendo buenas prácticas.

---


---

## 🛠️ Requisitos
- Node.js 18+
- GitHub Webhook configurado
- Discord Webhook URL
- Archivo `.env` configurado

---

## ⚙️ Variables de Entorno
Crea un archivo `.env`:

- PORT=3000
- SECRET_TOKEN=tu_token_secreto_de_github
- DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/XXXX
