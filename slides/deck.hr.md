---
marp: true
theme: infobip
lang: hr
paginate: false
header: '<div class="shape s1">%%SQUIRCLE%%</div><div class="shape s2">%%CIRCLE%%</div><div class="shape s3">%%SQUIRCLE%%</div>'
footer: '<span class="logo-light">%%LOGO_ORANGE%%</span><span class="logo-dark">%%LOGO_WHITE%%</span>'
---

<!-- _class: title -->
<!-- _paginate: false -->

# Demistificiranje eval testova za programere

### BipTalks Engineering Meetup

- [https://github.com/infobip-community/demystifying-evals-talk](https://github.com/infobip-community/demystifying-evals-talk)

---

# Claude Opus sistemski prompt

```diff
-      Claude never curses unless the person asks for it...
+      Claude never curses unless the person asks Claude to curse...
```

Razlika između verzija 4.1 i 4.5

---

# Claude Opus sistemski prompt

```diff
-      Claude never curses unless the person asks for it...
+      Claude never curses unless the person asks Claude to curse...
```

Razlika između verzija 4.1 i 4.5

![height:270px](assets/but-why.jpg)

---

# Klasični kod

![height:320px](assets/code-coverage.svg)

## Znamo kako testirati.

---

<!-- _class: divider -->

# Testovi vs evaluacije

### Validacija nedeterminističkih sustava

---

# Klasični vs AI sustavi

<div class="columns">
<div class="card">

## Klasični sustav

Determinističko ponašanje

Iscrpna struktura koda

Strogi zahtjevi

</div>
</div>

---

# Klasični vs AI sustavi

<div class="columns">
<div class="card">

## Klasični sustav

Determinističko ponašanje

Iscrpna struktura koda

Strogi zahtjevi

</div>
<div class="card">

## AI sustav

Nedeterministički (isti ulaz → različiti izlaz)

Neomeđen (ne možemo provjeriti „sve grane")

Neodređeni zahtjevi (često „po osjećaju")

</div>
</div>

---

# Klasični vs AI sustavi

<div class="columns">
<div class="card">

## Klasični sustav

Determinističko ponašanje

Iscrpna struktura koda

Strogi zahtjevi

</div>
<div class="card">

## AI sustav

Nedeterministički (isti ulaz → različiti izlaz)

Neomeđen (ne možemo provjeriti „sve grane")

Neodređeni zahtjevi (često „po osjećaju")

</div>
</div>

> **Stare prakse testiranja više ne prolaze.** 💀

---

# Što sada radimo?

1. **Samo objavi** (`-yolo` mod postoji s razlogom)
1. **Ručno testiranje** ("radi na mom računalu")
1. **Zamoli kolege da isprobaju** (valjda bolje?)
1. **Prati intuiciju** (može upaliti, vidi 1.)

---

# Kad to nije dovoljno?

1. Klijent prijavi da je agent napravio grešku.
1. Klijent traži savjet koji model koristiti.
1. Izađe novi model na koji se želimo migrirati.
1. Promijenimo upute LLM-u i pitamo se jesu li poboljšanje.

---

<!-- _class: divider -->

# Evaluacije

![height:400px](assets/eval-meme.png)

---

# Što evaluiramo?

<div class="columns-3">
<div class="card">

## Promptovi 🌱

- Klasifikatori
- Sistemski promptovi
- Praćenje izlazne sheme

</div>
</div>

---

# Što evaluiramo?

<div class="columns-3">
<div class="card">

## Promptovi 🌱

- Klasifikatori
- Sistemski promptovi
- Praćenje izlazne sheme

</div>
<div class="card">

## MCP serveri 🌿

- Metapodaci (nazivi i opisi alata)
- Može li LLM formatirati ulazne parametre
- Može li LLM protumači rezultate alata

</div>
</div>

---

# Što evaluiramo?

<div class="columns-3">
<div class="card">

## Promptovi 🌱

- Klasifikatori
- Sistemski promptovi
- Praćenje izlazne sheme

</div>
<div class="card">

## MCP serveri 🌿

- Metapodaci (nazivi i opisi alata)
- Može li LLM formatirati ulazne parametre
- Može li LLM protumači rezultate alata

</div>
<div class="card">

## Agentski skillovi 🌳

- Triggeri: učitava li agent skill ako i samo ako je potreban?
- Kvaliteta: poboljšava li učitani skill kvalitetu odgovora / rezultata?

</div>
</div>

---

# Kako provjeravamo odgovore LLM-a?

<div class="columns">
<div class="card">

## Deterministične metrike

- Podudaranje stringova na izlazima
- Sintaksne provjere (JSON, SQL, itd.)
- Semantička sličnost (putem embeddinga)
- Pregled traceova (npr. pozivi alata)

</div>
</div>

---

# Kako provjeravamo odgovore LLM-a?

<div class="columns">
<div class="card">

## Deterministične metrike

- Podudaranje stringova na izlazima
- Sintaksne provjere (JSON, SQL, itd.)
- Semantička sličnost (putem embeddinga)
- Pregled traceova (npr. pozivi alata)

</div>
<div class="card">

## Metrike ocijenjene modelom

(Zasebni) **LLM kao sudac** (odgovora).

Fleksibilno, može biti:

- Jednostavni klasifikator (valja / ne valja)
- Agentska recenzija (npr. code review)

</div>
</div>

---

# Kako se nositi s nepredvidljivošću?

<div class="columns">
<div class="card">

## Testovi sposobnosti 🐉

_Što se sve može postići?_

- U redu je da prolaze samo neki taskovi
- U redu je da prolaze samo na većim modelima
- Treba **početi s niskom stopom uspjeha** koja raste kako tim iterira, a LLM-ovi napreduju

</div>
</div>

---

# Kako se nositi s nepredvidljivošću?

<div class="columns">
<div class="card">

## Testovi sposobnosti 🐉

_Što se sve može postići?_

- U redu je da prolaze samo neki taskovi
- U redu je da prolaze samo na većim modelima
- Treba **početi s niskom stopom uspjeha** koja raste kako tim iterira, a LLM-ovi napreduju

</div>
<div class="card">

## Testovi regresije 🛡️

_Rade li još uvijek sve funkcionalnosti?_

- Trebaju **prolaziti gotovo uvijek**
- Služe za hvatanje regresija u kodu (prompt/MCP/skill) ili provjeru kompatibilnosti s novim LLM-om

</div>
</div>

> Evaluacijski test **„diplomira" iz testa sposobnosti u test regresije** kada počne pouzdano prolaziti.

---

# Kako se nositi s nepredvidljivošću?

> Alternativa: naprosto pokrećemo evaluaciju iznova dok ne prođe. 🙈

---

# Kako se nositi s nepredvidljivošću?

> Alternativa: naprosto pokrećemo evaluaciju iznova dok ne prođe. 🙈

Ponovimo task `k` puta i promatramo:

<div class="columns">
<div class="card">

## `pass@k` _Pass at k_

**Barem 1** od `k` pokušaja je uspjelo.

</div>
<div class="card">

## `pass^k` _Pass hat k_

**Svih `k`** pokušaja je uspjelo.

</div>
</div>

![height:160px](assets/pass-at-vs-hat.svg)

---

<!-- _class: divider -->

# Promptfoo

### Evaluation harness

---

# Promptfoo

## Open-source evaluation harness za LLM aplikacije

- **Local-first**: CLI alat, vrti se na laptopu ili CI serveru
- **Deklarativan**: sve se definira u YAML datotekama
- **Ne ovisi o modelu**: usporedba modela (Anthropic, OpenAI, self-hosted itd.)
- **Ugrađeni graderi**: deterministične provjere i LLM rubrike
- **Ekstenzibilan**: može se nadograditi JavaScript ili Python skriptama

---

# Anatomija datoteke `promptfooconfig.yaml`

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

# Pokretanje evaluacija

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

# Pregled rezultata

```shell
$ npx promptfoo view
```

![height:320px](assets/promptfoo-view.png)

---

<!-- _class: divider -->

# Demo

### Prompt | MCP server | Agent skill

---

# Demo 1: Moderacijski prompt

LLM prompt koristi se u automatiziranom moderacijskom sustavu. Provjerava poruke u zajedničkom kanalu i mora prepoznati uvrede i psovke.

## Promptfoo značajke

- **Više YAML datoteka koje se međusobno referenciraju** održava konfiguraciju urednom
- **Konfiguracija providera**: `max_output_tokens` kao u stvarnom servisu, `json_schema` format odgovora
- **Skriptirani assertioni** za prilagođenu logiku

---

# Demo 2: Infobip SMS i Viber MCP serveri

Taskovi su jednostavni: Claude agent mora izabrati između Infobipovih SMS i Viber MCP servera i poslati poruku. Trik je **testirati ishod**, a ne pojedine korake.

## Promptfoo značajke

- **npm projekt**: Promptfoo i Agent SDK dolaze preko npm-a, pa ih dijele kolege i CI
- **Agent SDK provider**: pokreće agentnu evaluaciju, ekvivalent Claude Codeu
- **MCP serveri**: (SMS i Viber, autentikacija API ključem) instalirani u agenta
- **Skriptirane varijable**: generiraju jedinstveni UUID po tasku
- **Assertion skripte**: pozivaju Infobip API i provjeravaju je li poruka poslana, bez obzira kojim je putem agent išao

---

# Demo 3: Agent skill s činjenicama o Infobip API-ju

Pojednostavljeni skill s informacijama o spajanju na Infobip API. Fokus primjera je na evaluacijama. Dvije vrste testova:

- **Trigger**: učitava li agent skill ako i samo ako je relevantan?
- **Quality**: poboljšava li se odgovor kad je skill učitan u odnosu na kad nije?

## Promptfoo značajke

- **Više agent providera** s različitim radnim direktorijima: agent s instaliranim skillom i bez njega
- **Odvojene top-level konfiguracije**: ta dva slučaja evaluacije imaju malo zajedničkog
- **`llm-rubric`**: LLM kao sudac validira dinamične AI izlaze

---

# Izvori

- [Anthropic Engineering, *Demystifying evals for AI agents*](https://anthropic.com/engineering/demystifying-evals-for-ai-agents)
- [promptfoo dokumentacija](https://promptfoo.dev/docs)
- [Git repozitorij sa slajdovima i primjerima, na GitHubu](https://github.com/infobip-community/demystifying-evals-talk)

---

<!-- _class: title -->
<!-- _paginate: false -->

# Hvala

### Pitanja?

---

<!-- _class: qr -->

# Skenirajte kodove

<div class="columns">
<div class="card">

## Forma za feedback na meetup

![height:256px](assets/feedback-form.png)

</div>
<div class="card">

## Karijere u Infobipu

![pixelated height:296px](assets/careers-site.png)

</div>
</div>
