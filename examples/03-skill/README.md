# Agent skill example

Evaluating a deliberately tiny agent skill (`skill/infobip-api-facts`): a single `SKILL.md` with a description and a few facts about the Infobip API (base URLs, authentication methods, SMS paths). The skill is a dummy, so you can focus on how it is evaluated.

2 types of tests:

- trigger: checks if agent loads the skill if and only if it is relevant
- quality: checks if agent answer quality improves when the skill is loaded vs not loaded

## How to run

This is again an npm project, so first:

```shell
$ npm install # installs promptfoo and Claude Agent SDK
```

Then prepare a local `.env` file with an Anthropic API key (for the agents and for the `llm-rubric` judge model). You can see the `.env.example` for an example of variables you need to set.

And then you can run trigger evals with:

```shell
$ npm run eval:trigger # install skill and run trigger eval
$ npm run eval:trigger -- --filter-providers haiku # install + run evals only on providers with haiku in their label
$ npm run eval:trigger -- --filter-pattern neg # install + run evals only on negative tasks
```

and similarly, you can run quality with:

```shell
$ npm run eval:quality # install skill where needed and run quality eval
```

> **Note**: Claude Agent SDK shares Claude Code's configuration, including any settings you may have on your machine. Those settings can interfere with the automation promptfoo needs, for example by blocking `bypassPermissions` mode. If runs hang or are denied, check them first.

## Promptfoo features used

- Multiple agent providers with different working directories, simulates both agent with skill installed and those without
- To separate top level promptfoo config files, when the 2 eval use-cases have little in common
- The use of `llm-rubric` assertion type to use LLM as a judge that validates the dynamic AI outputs
