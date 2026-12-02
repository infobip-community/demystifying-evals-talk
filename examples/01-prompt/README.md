# Prompt example

Evaluating a moderation prompt: an LLM classifier that screens messages in a shared messaging channel and has to detect offensive language.

## How to run

First prepare a local `.env` file with your OpenAI API key. You can see the `.env.example` for an example of variables you need to set.

Then run, from this directory:

```shell
$ npx promptfoo eval
$ npx promptfoo eval --no-cache # Re-run eval even if config did not change
```

To observe the results run:

```shell
$ npx promptfoo view -y
```

To run eval only with some of the models:

```shell
$ npx promptfoo eval --filter-providers luna # all luna models
$ npx promptfoo eval --filter-providers mini # mini models
```

Only some of the tests:

```shell
$ npx promptfoo eval --filter-pattern offensive # tests with "offensive" in description
$ npx promptfoo eval --filter-sample 2 # 2 random tests
```

## Promptfoo features used

- File and YAML references for code reuse and keeping config well organized
- Provider configuration, including:
  - `max_output_tokens` that verifies the setting used by the service
  - `json_schema` response format from OpenAI models
- Scripting support for custom assertion logic
