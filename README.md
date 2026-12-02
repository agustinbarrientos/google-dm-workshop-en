<h1 align="center">The elevator that understands you</h1>

<p align="center">
  <img src=".github/readme/gemma.svg" alt="Gemma" height="56">
  &nbsp;&nbsp;&nbsp;&nbsp;
  <img src=".github/readme/gemini.svg" alt="Gemini" height="56">
</p>

<p align="center">A workshop on decision models with Gemma in Chrome and Gemini in the cloud.</p>

Tell the elevator where you need to go in your own words, like "my tooth hurts" if you're looking for the dentist, and it'll figure out what you mean and take you to the right floor.

## What you'll write

You write the three files of the `workshop` folder.

| File | What it has |
|---|---|
| `workshop/local-model.js` | The call to EmbeddingGemma. It runs in Chrome on your computer. |
| `workshop/cloud-model.js` | The call to Gemini Decision 1. It runs in Google's cloud. |
| `workshop/rules.js` | What the elevator does with the model's answer. |

The `solution` branch has the finished code.

## Run it

You need Node 22 or later and Google Chrome +157.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000 in Chrome.

## The Gemini API key

Copy `.env.example` to `.env` and paste your key after `GEMINI_API_KEY=`.

## The stack

Node, Express, Google's `@google/genai` SDK and lit-html.
There is no build step.

<sub>Workshop was made by Agustin Barrientos for the DevFest 2026 season. It's available at <a href="https://agustinbarrientos.com" target="_blank">agustinbarrientos.com</a>.</sub>
