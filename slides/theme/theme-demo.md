---
marp: true
theme: infobip
paginate: true
header: '<div class="shape s1">%%SQUIRCLE%%</div><div class="shape s2">%%CIRCLE%%</div><div class="shape s3">%%SQUIRCLE%%</div>'
footer: '<span class="logo-light">%%LOGO_ORANGE%%</span><span class="logo-dark">%%LOGO_WHITE%%</span>'
---

<!-- _class: title -->
<!-- _paginate: false -->

# Theme demo

### Every layout and component of the Infobip Marp theme

---

# Content slide

A light slide with **bold text**, `inline code` and a list:

- Orange bullet markers
- Black headings, grey body
- Logo bottom-right, shapes in the corners

> Callout block: background contrast only, no border.

---

# Columns and cards

<div class="columns">
<div class="card">

## Card one

Cards have no border, only a 2px orange stripe on top.

</div>
<div class="card">

## Card two

Same style everywhere. Restraint is the point.

</div>
</div>

---

<!-- _class: compact -->

# Table and code

| Scenario | Target | Assertion |
| --- | --- | --- |
| Prompt | LLM | `contains`, `llm-rubric` |
| MCP server | tools | `is-valid-openai-tools-call` |
| Skill | agent | `skill-used`, `trajectory:*` |

```yaml
tests:
  - vars: { question: "Hi" }
    assert:
      - type: contains
        value: "Hello"
```

---

<!-- _class: divider -->

# Section divider

### Dark Blue 950 with a Bright Blue title

---

<!-- _class: title -->
<!-- _paginate: false -->

# Thank you

### Questions?
