# GitHub Copilot for SDET tutorial

Code for the YouTube series **GitHub Copilot for SDET** on [Learn with Animesh](https://www.youtube.com/@learn_with_animesh): 20 lectures, from your first prompt to a team of AI test agents, with Playwright, TypeScript and a real demo shop.

This is the branch of **lecture 19: End-to-end AI agent project: from user story to green Playwright tests**. It has the project exactly as it is at the end of that lecture. The finished project is in the `main` branch.

## Before you start

- Install [Node.js](https://nodejs.org) 24, Git and [VS Code](https://code.visualstudio.com), and sign in to GitHub Copilot in VS Code. The free plan is enough to start.
- Start the demo shop, which we test in this series: follow the README of [demo-front-end](https://github.com/Animesh66/demo-front-end). It needs MongoDB. The shop opens on http://localhost:5173 and its API on http://localhost:3000.

## Get the code of a lecture

```bash
git clone https://github.com/Animesh66/github-copilot-sdet-tutorial.git
cd github-copilot-sdet-tutorial
git checkout lecture-19-end-to-end
npm install
npx playwright install chromium
```

To code along with a lecture, start from the branch of the lecture before it. For example, for lecture 6 start from `lecture-05-prompts`.

## Run the tests

```bash
npm test                 # all tests
npm run check            # TypeScript check
npx playwright test --ui # Playwright UI mode
```

## The files for Copilot

| File or folder | What it does | Lecture |
| --- | --- | --- |
| `.github/copilot-instructions.md` | Rules for the complete project | 8 |
| `.github/instructions/` | Rules for UI tests, API tests and page objects | 9 |
| `.github/prompts/` | A prompt file, the older way to save a prompt | 10 |
| `.github/skills/` | Skills: how a job is done, step by step | 11 |
| `.mcp.json` | Playwright MCP, the browser for Copilot | 15 |
| `.github/agents/` | Custom agents: planner, generator, healer, reviewer, lead | 16 |
| `.github/hooks/` | Guardrails which stop dangerous actions | 18 |
| `docs/stories/`, `specs/` | User stories and test plans | 19 |

AI answers are different every time, so your Copilot can write other code than you see in the video. Read every change before you keep it.

## All lectures

| Lecture | Topic | Branch |
| --- | --- | --- |
| 1 | GitHub Copilot for SDET: from your first prompt to your own AI test agents | [`lecture-01-introduction`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-01-introduction) |
| 2 | Set up GitHub Copilot in VS Code: free plan, sign in and first chat | [`lecture-02-setup`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-02-setup) |
| 3 | Copilot inline suggestions: write Playwright tests faster with Tab | [`lecture-03-inline-suggestions`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-03-inline-suggestions) |
| 4 | Copilot Chat and context: explain tests and find errors in VS Code | [`lecture-04-chat-context`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-04-chat-context) |
| 5 | Prompt engineering for testers: from a bad prompt to a good Playwright test | [`lecture-05-prompts`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-05-prompts) |
| 6 | What is an AI agent? Plan and build a Playwright test with Copilot | [`lecture-06-first-agent`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-06-first-agent) |
| 7 | From user story to Playwright tests with GitHub Copilot | [`lecture-07-story-to-tests`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-07-story-to-tests) |
| 8 | Copilot custom instructions: teach your AI the rules of your test project | [`lecture-08-custom-instructions`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-08-custom-instructions) |
| 9 | Copilot instructions for UI tests, API tests and page objects (applyTo) | [`lecture-09-path-instructions`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-09-path-instructions) |
| 10 | Copilot prompt files and slash commands, and why skills replace them | [`lecture-10-prompt-files`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-10-prompt-files) |
| 11 | Agent Skills tutorial: create your first SKILL.md for test automation | [`lecture-11-first-skill`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-11-first-skill) |
| 12 | Advanced Copilot skills: templates and check scripts for API tests | [`lecture-12-advanced-skills`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-12-advanced-skills) |
| 13 | Refactor Playwright tests with Copilot: page objects and fixtures | [`lecture-13-refactoring`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-13-refactoring) |
| 14 | Fix flaky Playwright tests with GitHub Copilot: find the real cause | [`lecture-14-debugging`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-14-debugging) |
| 15 | Playwright MCP with GitHub Copilot: give your AI agent a real browser | [`lecture-15-mcp`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-15-mcp) |
| 16 | Create custom Copilot agents (.agent.md): test reviewer and test planner | [`lecture-16-custom-agents`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-16-custom-agents) |
| 17 | AI agent team for test automation: planner, generator, healer and lead | [`lecture-17-agent-team`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-17-agent-team) |
| 18 | Copilot hooks: guardrails that stop your AI agent before it breaks things | [`lecture-18-hooks`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-18-hooks) |
| 19 | End-to-end AI agent project: from user story to green Playwright tests | [`lecture-19-end-to-end`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-19-end-to-end) |
| 20 | Copilot code review, GitHub Actions and 10 AI interview questions for SDET | [`lecture-20-ci-interview`](https://github.com/Animesh66/github-copilot-sdet-tutorial/tree/lecture-20-ci-interview) |
