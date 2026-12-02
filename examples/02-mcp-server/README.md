# MCP server example

Evaluating [Infobip's SMS and Viber MCP servers](https://www.infobip.com/docs/mcp/using-mcp#available-endpoints). Tasks are simple: sending either SMS or Viber message, from a sender to a destination. Trick is to test the outcome, not individual steps.

## How to run

This time demo is a proper npm project. First run:

```shell
$ npm install # installs promptfoo and Claude Agent SDK
```

Then prepare a local `.env` file with an Anthropic API key, an Infobip API key and your personalized Infobip base URL (`INFOBIP_BASE_URL`). The Infobip key needs the `sms:manage` and `viber-bm:manage` [scopes](https://www.infobip.com/docs/essentials/api-essentials/api-authentication). Messages are sent to `DESTINATION_NUMBER`; on a free trial account that must be your verified number. You also need to specify senders for SMS and Viber. See `.env.example` for all variables that you need to set.

And then you can run promptfoo via npm:

```shell
$ npm run eval # calls promptfoo eval
$ npm run view # calls promptfoo view -y
```

This is practical for sharing promptfoo setup with teammates and CI.

> **Note**: Claude Agent SDK shares Claude Code's configuration, including any settings you may have on your machine. Those settings can interfere with the automation promptfoo needs, for example by blocking `bypassPermissions` mode. If runs hang or are denied, check them first.

## Promptfoo features used

- Uses [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) to run agentic evaluation (equivalent to running claude code CLI tool)
- Installs 2 MCP servers (with API key auth) in the agent
- Uses scripted variables to generate unique UUID per task
- Assertion scripts interact with Infobip API to check that messages were sent: asserting on outcomes, not specific path agent takes to achieve it
