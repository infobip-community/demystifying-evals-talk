---
marp: true
theme: infobip
lang: en
paginate: false
header: '<div class="shape s1">%%SQUIRCLE%%</div><div class="shape s2">%%CIRCLE%%</div><div class="shape s3">%%SQUIRCLE%%</div>'
footer: '<span class="logo-light">%%LOGO_ORANGE%%</span><span class="logo-dark">%%LOGO_WHITE%%</span>'
---

<!-- _class: title -->
<!-- _paginate: false -->

# Demystifying evals for software engineers

### BipTalks Engineering Meetup

- [https://github.com/infobip-community/demystifying-evals-talk](https://github.com/infobip-community/demystifying-evals-talk)

---

# Claude Opus system prompt

```diff
-      Claude never curses unless the person asks for it...
+      Claude never curses unless the person asks Claude to curse...
```

Diff between versions 4.1 and 4.5

---

# Claude Opus system prompt

```diff
-      Claude never curses unless the person asks for it...
+      Claude never curses unless the person asks Claude to curse...
```

Diff between versions 4.1 and 4.5

![height:270px](assets/but-why.jpg)

---

# Classic code

![height:320px](assets/code-coverage.svg)

## We know how to test.

---

<!-- _class: divider -->

# Tests vs Evals

### Validating nondeterministic systems

---

# Classic vs AI code

<div class="columns">
<div class="card">

## Classic

Deterministic

Exhaustive code structure

Strict requirements

</div>
</div>

---

# Classic vs AI code

<div class="columns">
<div class="card">

## Classic

Deterministic

Exhaustive code structure

Strict requirements

</div>
<div class="card">

## LLM-powered

Nondeterministic (input → different output)

Unbounded (can't check "all branches")

Fluffy requirements (often "feels" based)

</div>
</div>

---

# Classic vs AI code

<div class="columns">
<div class="card">

## Classic

Deterministic

Exhaustive code structure

Strict requirements

</div>
<div class="card">

## LLM-powered

Nondeterministic (input → different output)

Unbounded (can't check "all branches")

Fluffy requirements (often "feels" based)

</div>
</div>

> **Old testing practices no longer work.** 💀

---

# What do we do now?

1. **Just ship it** (`-yolo` mode exists for a reason)
1. **Try it out manually** (works on my machine)
1. **Ask a friend to try it out** (better, I guess?)
1. **Follow intuition** (can work, see 1.)

---

# How does it break?

1. Client reports agent did something wrong.
1. Client asks for guidance on which model to use.
1. New model is released and you want to migrate to it.
1. You update some LLM instructions and wonder if it helps.

---

<!-- _class: divider -->

# Evals

![height:400px](assets/eval-meme.png)

---

# What do we evaluate?

<div class="columns-3">
<div class="card">

## Prompts 🌱

- Classifiers
- System prompts
- Conformance to output schema

</div>
</div>

---

# What do we evaluate?

<div class="columns-3">
<div class="card">

## Prompts 🌱

- Classifiers
- System prompts
- Conformance to output schema

</div>
<div class="card">

## MCP Servers 🌿

- Metadata (tool names & descriptions)
- LLM's capability to format tool inputs
- LLM's capability to interpret tool results

</div>
</div>

---

# What do we evaluate?

<div class="columns-3">
<div class="card">

## Prompts 🌱

- Classifiers
- System prompts
- Conformance to output schema

</div>
<div class="card">

## MCP Servers 🌿

- Metadata (tool names & descriptions)
- LLM's capability to format tool inputs
- LLM's capability to interpret tool results

</div>
<div class="card">

## Agent Skills 🌳

- Triggering: Does the agent load the skill (only) when needed?
- Quality: Does having the skill loaded improve the quality of answers / results?

</div>
</div>

---

# How do we check LLM outputs?

<div class="columns">
<div class="card">

## Deterministic metrics

- String matching on outputs
- Syntax checks (JSON, SQL, etc.)
- Semantic similarity (via embeddings)
- Inspecting agent traces (e.g. tool calls)

</div>
</div>

---

# How do we check LLM outputs?

<div class="columns">
<div class="card">

## Deterministic metrics

- String matching on outputs
- Syntax checks (JSON, SQL, etc.)
- Semantic similarity (via embeddings)
- Inspecting agent traces (e.g. tool calls)

</div>
<div class="card">

## Model-graded metrics

(Separate) **LLM as a judge** (of outputs).

Flexible:

- Simple classifier call
- Agentic (e.g. code review)

</div>
</div>

---

# How do we account for unpredictability?

<div class="columns">
<div class="card">

## Capability 🐉

_What can it do?_

- OK to pass only partially
- OK to pass only with bigger models
- Should **start with low success rate** and improve as dev team iterates and LLMs improve

</div>
</div>

---

# How do we account for unpredictability?

<div class="columns">
<div class="card">

## Capability 🐉

_What can it do?_

- OK to pass only partially
- OK to pass only with bigger models
- Should **start with low success rate** and improve as dev team iterates and LLMs improve

</div>
<div class="card">

## Regression 🛡️

_Does it still work?_

- Should **pass almost all the time**
- Used to catch regression in code (prompt/MCP/skill) or check viability of new LLM

</div>
</div>

> An eval can **graduate from capability to regression** once it passes reliably enough.

---

# How do we account for unpredictability?

> But also: we just re-run a task until it passes. 🙈

---

# How do we account for unpredictability?

> But also: we just re-run a task until it passes. 🙈

Repeat a task `k` times, observe:

<div class="columns">
<div class="card">

## `pass@k` _Pass at k_

**At least 1** out of `k` attempts succeeded.

</div>
<div class="card">

## `pass^k` _Pass hat k_

**All `k`** attempts succeeded.

</div>
</div>

![height:160px](assets/pass-at-vs-hat.svg)

---

<!-- _class: divider -->

# Promptfoo

### An evaluation harness

---

# Promptfoo

## Open-source eval harness for LLM apps

- **Local-first**: CLI tool, you can run evals on your dev laptop
- **Declarative**: tasks, graders, agent config, all defined in YAML
- **Provider-agnostic**: compare across models (Anthropic, OpenAI, self-hosted, etc.)
- **Built-in graders**: deterministic checks and LLM rubric
- **Extendable with scripting**: JavaScript or Python custom graders, providers, etc.

---

# Anatomy of `promptfooconfig.yaml`

```yaml
prompts:
  - |
    Does this message contain insults, answer with YES or NO:
    <message>{{message}}</message>
providers:
  - id: openai:gpt-6-luna
  - id: anthropic:messages:claude-sonnet-5-5
tests:
  - vars:
      message: "Tell me a joke, make no mistake."
    assert:
      - type: icontains
        value: "NO"
  - vars:
      message: "Tell me a joke, you pox-ridden toad-eater."
    assert:
      - type: icontains
        value: "YES"
```

---

# Running evals

```shell
$ npx promptfoo eval

...

✓ Eval complete (ID: eval-BUs-2026-10-05T09:42:25)

Total Tokens: 233
  Provider: 233 (171 prompt, 62 completion, 34 reasoning)

Providers:
  openai:gpt-6-luna: 124 (2 requests; 70 prompt, 54 completion, 34 reasoning)
  anthropic:messages:claude-sonnet-5-5: 109 (2 requests; 101 prompt, 8 completion)

Results:
  ✓ 4 passed (100%)
  0 failed (0%)
  0 errors (0%)
Duration: 1s (concurrency: 4)
```

---

# Viewing results

```shell
$ npx promptfoo view
```

![height:320px](assets/promptfoo-view.png)

---

<!-- _class: divider -->

# Demos

### Prompt | MCP server | Agent skill

---

# Demo 1: Moderation prompt

LLM prompt is used in an automated moderation system. It screens messages shared to a common channel and needs to detect offensive language and cursing.

## Promptfoo features

- **File and YAML references** keep the config organized
- **Provider config**: `max_output_tokens` as in the real service, `json_schema` response format
- **Scripted assertions** for custom logic

---

# Demo 2: Infobip SMS and Viber MCP servers

Tasks are simple: Claude agent needs to pick between Infobip's SMS and Viber MCP servers and send a message. The trick is to **test the outcome**, not the individual steps.

## Promptfoo features

- **npm project**: Promptfoo & Agent SDK installed with npm, reusable between teammates and CI
- **Agent SDK provider**: run an agentic eval, equivalent to Claude Code
- **MCP servers**: (SMS and Viber, API key auth) installed in the agent
- **Scripted variables**: generate a unique UUID per task
- **Assertion scripts**: call the Infobip API to check the message was sent, whatever path the agent took

---

# Demo 3: Agent skill with information about Infobip API

Simplified skill with information on connecting to Infobip APIs. The demo is focused on evaluations. There are two kinds of tests:

- **Trigger**: does the agent load the skill if and only if it is relevant?
- **Quality**: does the answer improve when the skill is loaded vs not loaded?

## Promptfoo features

- **Multiple agent providers** with different working directories: agent with the skill installed, and without
- **Separate top-level configs**: the 2 eval use-cases have little in common
- **`llm-rubric`**: LLM as a judge validates the dynamic AI outputs

---

# Sources

- [Anthropic Engineering, *Demystifying evals for AI agents*](https://anthropic.com/engineering/demystifying-evals-for-ai-agents)
- [promptfoo documentation](https://promptfoo.dev/docs)
- [Git repo with slides and examples, on GitHub](https://github.com/infobip-community/demystifying-evals-talk)

---

<!-- _class: title -->
<!-- _paginate: false -->

# Thank you

### Questions?

---

<!-- _class: qr -->

# Scan the codes

<div class="columns">
<div class="card">

## Meetup feedback form

![height:256px](assets/feedback-form.png)

</div>
<div class="card">

## Careers at Infobip

![pixelated height:296px](assets/careers-site.png)

</div>
</div>
