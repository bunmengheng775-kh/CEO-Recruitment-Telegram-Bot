# CEO Recruitment Telegram Bot (Cloudflare Workers)

Commands:
- `/start` — welcome message
- `/exam` — CEO recruitment application link
- `/id` — displays the user's Telegram chat ID for the Google Form
- `/help` — command list

## Deploy
1. Upload this project to GitHub.
2. Connect the repository to Cloudflare Workers Builds, or deploy with Wrangler.
3. Add these Worker secrets: `BOT_TOKEN` and `WEBHOOK_SECRET`.
4. Set your Telegram webhook to `https://YOUR-WORKER.workers.dev/webhook` with the same secret token.


## Webhook setup
Replace `BOT_TOKEN`, `WEBHOOK_SECRET`, and `YOUR-WORKER-URL` in this URL, then open it in a browser (or call it with a URL request):

`https://api.telegram.org/botBOT_TOKEN/setWebhook?url=https://YOUR-WORKER-URL/webhook&secret_token=WEBHOOK_SECRET`

Note: For production, call Telegram's setWebhook API using POST with JSON, rather than sharing a URL containing your token.
