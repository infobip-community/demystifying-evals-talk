---
name: infobip-api-facts
description: Quick reference facts about the Infobip API - the account-specific base URL (including regional variants such as the US region), the supported authentication methods with their Authorization header prefixes, and the paths of the main SMS endpoints (sending messages, delivery reports, previews and inbound messages). Use whenever the user asks how to call, authenticate against, or find the right URL or path for the Infobip API.
---

# Infobip API facts

## Base URL

- Every account has its own base URL of the form `xxxxx.api.infobip.com`. It is shown on the homepage and on the API keys page of the web interface.
- Accounts located in other regions have a region ID in it, for example `xxxxx.api-us.infobip.com`.
- The base URL only routes requests to the nearest data center. It does not authorize anything and is not a secret, but a wrong one can degrade or interrupt the service.

## Authentication

Four methods, all sent in the `Authorization` header:

| Method | Header |
| --- | --- |
| API key | `Authorization: App {api-key}` |
| OAuth 2.0 | `Authorization: Bearer {access-token}` |
| IBSSO token | `Authorization: IBSSO {token}` |
| HTTP Basic | `Authorization: Basic {base64-credentials}` |

## SMS endpoints

- Send outbound messages: `POST https://{base-url}/sms/3/messages`
- Check message delivery reports: `GET https://{base-url}/sms/3/reports`
- Preview message before sending: `POST https://{base-url}/sms/1/preview`
- Read received inbound messages: `GET https://{base-url}/sms/1/inbox/reports`
