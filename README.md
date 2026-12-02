# Demystifying evals for software engineers

Slides and runnable demos from a talk about testing LLM-powered software: **prompts, MCP servers and agent skills**, using the open-source [promptfoo](https://www.promptfoo.dev/) evaluation harness.

## Slides

- [English (PDF)](slides/pdf/deck.en.pdf)
- [Hrvatski (PDF)](slides/pdf/deck.hr.pdf)

## What the talk covers

Classic tests assume deterministic code and strict requirements. LLM-powered systems are nondeterministic, unbounded and often judged by feel, so the old testing habits stop working. The talk introduces **evals** as the replacement:

- the vocabulary: tasks, trials, graders, `pass@k` and `pass^k`
- capability evals versus regression evals
- deterministic graders versus LLM-as-a-judge
- three live demos with promptfoo, one for each thing you might want to evaluate

## The demos

Each demo is self-contained, with its own README that explains the setup, the commands and what it shows.

| # | Demo | What is evaluated | What you need |
| --- | --- | --- | --- |
| 1 | [Prompt](examples/01-prompt/) | A moderation prompt that has to flag offensive language | OpenAI API key |
| 2 | [MCP server](examples/02-mcp-server/) | A Claude agent choosing between Infobip's SMS and Viber MCP servers and sending a message; the eval checks the outcome through the Infobip API, not the individual steps | Anthropic API key, [Infobip](https://www.infobip.com/) account and API key |
| 3 | [Agent skill](examples/03-skill/) | Whether an agent loads a small skill only when it is relevant (trigger), and whether the skill improves the answer (quality) | Anthropic API key |

All demos need [Node.js](https://nodejs.org/) 20 or newer.

Things to know before you run them:

- Demo 2 sends real SMS and Viber messages to the number you configure. A free Infobip trial account only sends to the number you verified.
- Evals call paid LLM APIs. The agentic demos (2 and 3) consume more tokens than demo 1, so start with demo 1.

### Quick start

Demo 1 is the simplest one:

```bash
cd examples/01-prompt
cp .env.example .env     # then put your OpenAI API key into .env
npx promptfoo eval
npx promptfoo view
```

## Further reading

- Anthropic Engineering, [Demystifying evals for AI agents](https://anthropic.com/engineering/demystifying-evals-for-ai-agents)
- [promptfoo documentation](https://promptfoo.dev/docs)
