# Turn on Muse for the OgaFarm chatbot

The client should do step 1 in their own Meta account, because the account owner pays and is responsible for the key.

1. Open https://dev.meta.ai, sign in, open the **API keys** tab and select **Create API key**. Meta shows the key only once.
2. In `ogafarm-site`, copy `.env.example` to a new file named `.env`.
3. Paste the key after `MODEL_API_KEY=` in `.env` and save.
4. Stop and start `npm run dev`. The note under the chat box changes to "AI answers by Meta's Muse".

Never send the key by chat or email, and never put it in another file. If it leaks, delete it in the dashboard and create a new one.

## Going live
- The website now needs hosting that runs Node.js 22 or newer. Static-only hosting shows the site, but the chat then uses the FAQ answers.
- Commands: `npm install`, `npm run build`, `npm start`. Put the settings from `.env.example` in the hosting company's settings page.
- Set `TRUST_PROXY=1` if the host uses a proxy.
- Publish the privacy policy first. Meta's terms require one that explains what the chatbot collects and shares. Users must be 18 or older.

## Cost (Meta's prices on 2026-12-30)
| Model | Input, per 1M tokens | Output, per 1M tokens | Estimate for 1,000 answers |
|---|---|---|---|
| `muse-spark-1.3` (set now) | $1.25 | $4.25 | about $3 to $5 |
| `muse-ember-1.1` | $0.07 | $0.35 | less than $1 |

The estimates assume about 1,500 input and 300 to 700 output tokens per answer. Hosting is extra. `CHAT_DAILY_LIMIT` (500) limits the daily number of Muse answers.

Sources: https://dev.meta.ai/docs/pricing-rate-limits, https://dev.meta.ai/docs/authentication, https://dev.meta.ai/legal/terms-of-service, https://dev.meta.ai/legal/geographic-use-policy
