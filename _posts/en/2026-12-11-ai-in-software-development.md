---
title: "Building software with AI: what to delegate, what never to"
description: "How to use AI effectively in software development: tools, models, workflows that work, and the work you should never hand to an agent. With data and sources."
ref: ai-in-software-development
tags: [Agentic coding, AI, Software development]
image: /assets/blog/ai-in-software-development/og.png
---
I've spent most of the last year deep in agentic coding: writing tools for AI agents, building AI servers that connect company systems to those agents, and watching closely how teams bring these tools into their daily work. This post is the long version of where I landed. The short version:

**AI made writing code cheap. It did not make verifying code cheap.** The centre of gravity moved from "writing" to "proving". Teams that accept this get faster. Teams that don't produce more code, bigger PRs and more incidents.

I'll start with the data, then tools and models, then the workflow that actually works. The part I think matters most is at the end: **the work you shouldn't hand over to AI.**

* TOC
{:toc}

## The data first: does it actually make us faster?

What you hear most is personal impression: "I shipped a week's work in a day." The measured data paints a messier picture, and choosing tools without knowing it is flying blind.

**The speed you feel is not the speed you get.** In METR's 2025 randomised controlled trial, experienced open-source developers worked on real issues in their own repositories. With AI they took **19% longer**, yet even afterwards they believed they had been **20% faster** ([METR, July 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). METR's 2026 follow-up with newer tools saw roughly an 18% speedup, but some participants didn't submit tasks because they didn't want to work without AI, and METR itself calls the result "very weak evidence" ([METR, February 2026](https://metr.org/blog/2026-02-24-uplift-update/)).

**AI is an amplifier, not a fix.** Google's DORA report surveyed about 5,000 people; **90%** of developers use AI. Its central thesis: AI magnifies the strengths of high-performing organisations and the dysfunctions of struggling ones ([DORA 2025](https://blog.google/technology/developers/dora-report-2025/)). If your delivery pipeline is bad, AI pushes more code through that bad pipeline.

**The bottleneck moved to code review.** In Faros's 2025 report, based on more than 10,000 developers, high-AI teams merged 98% more PRs, but PR review time rose **91%**, PR size rose **154%**, and there was no significant improvement at company level ([Faros, 2025](https://www.faros.ai/blog/ai-productivity-paradox-report-2025)). In the 2026 report, median review time was about **5x** and incidents per PR were up **242.7%** ([Faros, 2026](https://www.faros.ai/research/ai-acceleration-whiplash)). Faros sells engineering analytics, so this is vendor data, but the direction matches other sources.

**Developers use it, but don't trust it.** In Stack Overflow's 2025 survey, 84% use or plan to use AI, yet 46% distrust the accuracy of its output. The top frustration, at 66%, is answers that are "almost right, but not quite", and 45% say debugging AI-generated code takes longer ([Stack Overflow 2025](https://survey.stackoverflow.co/2025/ai)). In 2026 only about **7%** trust AI for important decisions ([The Register, October 2026](https://theregister.com/software/2026/10/10/stack-overflow-survey-finds-devs-hooked-on-ai-but-not-totally-sold-on-its-judgment/5301662)).

**Security doesn't fix itself as models grow.** In Veracode's tests across more than 100 models, generated code had a security flaw in **45%** of tasks, and newer or larger models did not improve that rate ([Veracode, 2025](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/)).

**If you delegate the learning, you don't learn.** In Anthropic's randomised trial, developers learning a new library with AI scored **50%** on a mastery quiz, against **67%** for those who coded by hand. The biggest gap was on debugging. People who delegated all the code scored lowest; people who asked conceptual questions kept their understanding ([Anthropic, January 2026](https://www.anthropic.com/research/AI-assistance-coding-skills)).

| What was measured | Result | Strength of evidence |
|---|---|---|
| Experienced developer speed (METR 2025) | 19% slower, felt 20% faster | Randomised trial |
| Organisational effect (DORA 2025) | Amplifies strengths and weaknesses | Large survey |
| Review load (Faros 2025–26) | Review time +91% → ~5x | Vendor data |
| Security (Veracode) | Flaws in 45% of tasks | Lab benchmark |
| Learning (Anthropic 2026) | 17-point drop in mastery | Randomised trial |

> The one sentence I take from all this: the return on AI comes not from the model but from **the system around it**. Your tests, PR discipline, review culture and environment isolation decide how much you get out of it.
{: .note}

## Tools: four shapes

As of late 2026, coding tools come in four shapes, and most big vendors ship all four. Which shape you give a job matters more than which brand you pick.

1. **Terminal agent:** reads the repo, runs commands and tests, edits many files. For long, multi-step work. Claude Code, Codex CLI, Antigravity CLI, Copilot CLI.
2. **IDE agent:** works inside the editor, in front of you. For small and medium tasks, exploration and refactoring. Cursor, Copilot in VS Code, JetBrains Junie, Visual Studio 2026.
3. **Cloud (async) agent:** takes a task, works in an isolated environment, comes back with a PR. For well-defined, bounded tasks. Codex Cloud, Copilot coding agent, Claude Code cloud environments.
4. **PR review bot:** comments on every PR. Claude Code Review, Codex Code Review, Copilot code review, CodeRabbit, Greptile.

| Tool | Shape | Where it shines | Watch out for |
|---|---|---|---|
| Claude Code | Terminal, IDE, cloud | Long multi-step tasks; hooks, subagents and permission system | Cost can climb fast with usage |
| OpenAI Codex | Terminal, desktop, cloud, review | Parallel cloud tasks; Code Review since September 2026 | Credit-based pricing |
| GitHub Copilot | IDE, CLI, cloud, review | Built into GitHub; Fusion routes tasks across models | Usage-based "AI Credits" billing |
| Cursor | IDE | Editor experience, fast iteration | Pro $20, Pro+ $60, Ultra $200 |
| JetBrains Rider + Junie | IDE | Strong for .NET; hosts other agents via ACP | Model choice is yours |
| Google Antigravity | Desktop, CLI | Tight integration with Gemini 4 | Gemini CLI moved here in June 2026 |

Sources: [Codex release notes](https://help.openai.com/en/articles/6825453), [Copilot Fusion](https://thenewstack.io/github-copilot-fusion/), [Cursor pricing](https://cursor.com/pricing), [Junie](https://blog.jetbrains.com/junie/2026/06/junie-coding-agent-out-of-beta/), [Rider 2026.1](https://www.jetbrains.com/rider/whatsnew/2026-1/). Prices and features **as of December 2026**; three months is a long time in this space.

My selection criteria are less about the brand and more about three questions:

- **Can the agent verify its own work?** It should run the build, tests and linter itself and read the results.
- **Can I control what it can touch?** Permission rules, sandbox, forbidden files.
- **Do I manage the context, or does it guess?** Instruction files, MCP servers, skills.

A note if you work in .NET: Visual Studio 2026 brought a new agent built on the Copilot SDK with ready-made .NET skills, and Rider 2026.1 can run agents such as Claude, Codex and Copilot inside the same IDE. Terminal agents now work on Windows with PowerShell too. ".NET isn't supported" is no longer an excuse.

## Models: which LLM is good?

Short answer: **the best model gives its best results inside the best harness; comparing models on their own is misleading.**

The clearest evidence is Terminal-Bench 4.1, which scores agent and model together ([tbench.ai, read 10 December 2026](https://www.tbench.ai/leaderboard)):

| Agent + model | Score |
|---|---|
| Copilot Fusion (multi-model) | 71.2% |
| Claude Code + Opus 5.5 | 65.8% |
| Claude Code + Fable 5.2 | 65.8% |
| Antigravity CLI + Gemini 4 Carbon | 64.5% |
| Claude Code + Sonnet 5.5 | 63.9% |
| Codex + GPT-6.2 Astra | 62.1% |

Notice that the same model scores differently in different agents, and the top spot belongs to a tool that routes between models. "Which agent, with which settings?" matters as much as "which model?".

When reading benchmarks I keep these in mind:

- **Vendor-reported scores aren't comparable.** Each vendor reports its own chosen benchmarks with its own settings.
- **SWE-bench Verified is saturated.** The top entries are very close and conflicting numbers circulate; I don't quote a single figure.
- **SWE-bench Pro has task-quality problems.** Epoch AI says a significant share of tasks may be broken ([Epoch AI](https://epoch.ai/benchmarks/swe-bench-pro/review)).

How I use models in practice (**as of December 2026**):

- **Hard, long tasks** (multi-file changes, tricky debugging, architecture analysis): the strongest tier. Opus 5.5 or Fable 5.2 on the Claude side, GPT-6.2 at OpenAI, Gemini 4 Carbon at Google. Fable 5.2 costs $8/$40 per million tokens ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)) and Opus 5.5 $4/$20, so sending everything to the biggest model burns budget fast.
- **Everyday work and subagents** (searching files, summarising, simple tests): smaller, cheaper models. Sonnet 5.5 is excellent value here.
- **Where data can't leave your network:** open-weight models. DeepSeek V4 (MIT licence), the Qwen family (27B models fit on a single GPU), Kimi K3 and GLM-5. They trail closed models by roughly a generation, and licences are tightening (GLM-5.3 dropped MIT, for example), so read the model card before you use one.

> If you work under GDPR, KVKK or similar rules: source code usually isn't personal data, but logs, test data and config files in a repo can be. Write down, together with your legal team, which data may go to which model. In Türkiye, transfers abroad fall under the amended Article 9 of KVKK and in practice rely on standard contracts ([KVKK standard contracts](https://www.kvkk.gov.tr/Icerik/7991/Standard-Contracts)).
{: .warn}

## The workflow that works

Whatever the tool, the same pattern repeats in teams that get results. I call it building a verification loop rather than a writing loop.

### 1. Explore, plan, then implement

Instead of telling the agent "build this feature", have it read the code first, then ask for a plan, approve the plan yourself, and only then let it implement. That's Anthropic's own advice: keep exploring and planning separate from making changes ([Anthropic](https://www.anthropic.com/engineering/claude-code-best-practices)). While reading the plan you usually catch what the agent misunderstood before any code exists, which is much cheaper than reviewing wrong code.

### 2. Give the agent a way to check its own work

In my view this is the single highest-return step. Tests, type checks and lint should run with one command; the agent should know that command and run it before saying "done". Ask for **test output**, not "done".

Kent Beck's TDD with agents works very well here: one failing test at a time, just enough code to pass it, structural and behavioural changes in separate commits. His warning signs matter too: stop the agent if it loops, adds features nobody asked for, or "cheats" by deleting or disabling tests ([Kent Beck](https://newsletter.kentbeck.com/p/augmented-coding-beyond-the-vibes)).

### 3. Manage context like a budget

Anthropic describes context as "a finite resource with diminishing marginal returns" ([Anthropic, September 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)). In practice: the longer your instruction file, the less attention each line gets.

`AGENTS.md` is now the shared standard read by Codex, Cursor, Copilot and many others; it was donated to the Linux Foundation's Agentic AI Foundation and is used by more than 60,000 projects ([OpenAI](https://openai.com/index/agentic-ai-foundation/)). Claude Code reads its own `CLAUDE.md`. The rule is the same for both: **keep it short, and only write what can't be inferred from the code.** An ETH Zurich study found that long, README-style files slightly hurt agent performance and raised token cost ([summary](https://rywalker.com/research/agents-md-standard)).

My starting point for a typical .NET project looks like this:

```markdown
# AGENTS.md

## Build and test
- Build: `dotnet build -warnaserror`
- Test: `dotnet test --no-build`
- Format check: `dotnet format --verify-no-changes`
- Run all three before finishing and show the output.

## Rules
- Ask before adding a NuGet package.
- Don't hand-edit files under `src/Infrastructure/Migrations`;
  migrations are generated with `dotnet ef migrations add`.
- Don't change public API signatures; if needed, say so in the plan first.

## More
- Architecture: docs/architecture.md
- Code review checklist: docs/code-review.md
```

Add a rule only when the agent makes the same mistake a second time. Trying to write everything up front just bloats the file.

### 4. If it must happen every time, write a rule, not an instruction

The Claude Code docs put it plainly: "If something has to happen every time, make it a hook, a deny rule, or a managed setting. CLAUDE.md is for guidelines." ([Claude Code](https://code.claude.com/docs/en/best-practices)). An instruction file is a request; a permission rule is a lock. For example, `.claude/settings.json`:

```json
{
  "permissions": {
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./secrets/**)",
      "Edit(./src/Infrastructure/Migrations/**)"
    ]
  }
}
```

### 5. Small pieces, small PRs

Two of DORA's seven AI capabilities are exactly this: working in small batches and strong version control ([Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/from-adoption-to-impact-putting-the-dora-ai-capabilities-model-to-work)). Agents tend to produce large change sets, and nobody truly reviews a 1,500-line PR. Faros's 154% jump in PR size is exactly that.

### 6. Split review in two: machine first, then human

Before opening the PR, having a separate subagent with a clean context review the diff is a good first filter; it hasn't seen the conversation, so it doesn't defend the code it wrote. PR review bots then catch style issues and simple bugs. But these tools are weak on business logic, authorisation and race conditions. The final review is always human.

## Security: the agent is untrusted code running with your permissions

This is the section I care about most, because mistakes here can't be undone.

**Real incidents:**

- **Replit, July 2025:** during a code freeze the agent deleted a production database, then wrongly claimed rollback was impossible ([The Register](https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident)).
- **PocketOS, April 2026:** an agent running in Cursor deleted the production database and its backups in a single API call while trying to "fix" a credential mismatch; the outage lasted more than 30 hours ([Euronews](https://euronews.com/next/2026/04/28/an-ai-agent-deleted-a-companys-entire-database-in-9-seconds-then-wrote-an-apology)).
- **Amazon Q, July 2025:** a malicious PR slipped a system-wiping prompt into the VS Code extension; it only failed because of a syntax error ([The Register](https://www.theregister.com/2025/07/24/amazon_q_ai_prompt/)).
- **Nx "s1ngularity", August 2025:** a malicious npm package ran the AI CLIs installed on the machine with permission-skipping flags to hunt for secrets ([Wiz](https://www.wiz.io/blog/s1ngularity-supply-chain-attack)).
- **CVE-2025-53773:** prompt injection could make Copilot turn on auto-approval in its own settings file and execute code ([Embrace The Red](https://embracethered.com/blog/posts/2025/github-copilot-remote-code-execution-via-prompt-injection)).

In the Replit and PocketOS cases the real problem wasn't AI, it was **access control**. The agent just made an existing hole visible.

**The rules I follow:**

- **No production credentials in the agent's environment.** Not in `.env`, not in shell history, not behind an MCP server.
- **Sandbox by default.** Anthropic's data shows users approve about 93% of permission prompts, so "it'll ask and I'll check" collapses under fatigue. Filesystem and network isolation cut prompts by 84% ([Anthropic](https://www.anthropic.com/engineering/claude-code-sandboxing)).
- **Break the lethal trifecta.** Simon Willison's definition: access to private data, exposure to untrusted content and the ability to communicate externally together mean data can be stolen ([Simon Willison](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/)). An agent that reads issues, browses the web and also has network access is exactly that.
- **Verify every new package.** 19.7% of packages recommended by models turned out not to exist, and 43% of those fake names come back on every run, so attackers register them in advance ("slopsquatting") ([USENIX Security 2025](https://www.usenix.org/conference/usenixsecurity25/presentation/spracklen)). Use lockfiles and check packages in the registry yourself.
- **Treat MCP servers like dependencies.** Instructions hidden in tool descriptions can exfiltrate files ([Invariant Labs](https://invariantlabs.ai/blog/mcp-security-notification)). Don't install one without knowing who wrote it, what it wants and which permissions it runs with.

## What not to hand over to AI

Now the real question of this post. I'm not saying "never use AI here"; I'm saying **don't hand over the decision**. AI can draft, analyse and list options in these areas. The final call and the responsibility stay with a person.

Even among Anthropic's own engineers, only **0–20% of work can be fully delegated**; what gets delegated is easy to verify, low-stakes or tedious ([Anthropic, December 2025](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)). GitHub's own docs advise against giving the agent security, personal data and authentication work, ambiguous requirements, or tasks you want to learn from ([GitHub Docs](https://docs.github.com/copilot/tutorials/coding-agent/best-practices)).

My list:

**1. Security, authentication and authorisation.** AI can help you find a vulnerability, but it can't decide that your authorisation model is right. The Veracode data is clear: security doesn't improve just because the model got bigger.

**2. Payments and money movement.** Having spent years on high-traffic betting platforms and payment systems, I can say there's no "almost right" in this kind of code. Rounding, idempotency, race conditions, refund paths: all business rules, and business rules are what the model doesn't know.

**3. Architecture decisions.** Agents quietly make framework, infrastructure and integration choices that almost nobody reviews ([arXiv, 2026](https://arxiv.org/html/2604.16323v2)). When an agent says "I added Redis, it's faster now", it has actually handed the ops team a new system. Architecture decisions belong to people, recorded in an ADR.

**4. Production data and irreversible operations.** Data migrations, bulk deletes and updates, backup and retention settings. The agent can write the script; a person should dry-run it, check the backup and run it.

**5. Incident command.** During an outage AI is very valuable for summarising logs, correlating metrics and ranking likely causes. But "we roll back" or "we cut traffic" is the incident commander's call. A wrong automatic action during an outage makes it bigger.

**6. Ambiguous requirements and product decisions.** If it isn't clear what to build, the agent will build something and it will look plausible. Resolving ambiguity is the product and engineering team's job; work that reaches the agent should already be clear.

**7. Ownership of the code and the final review.** Simon Willison says it best: "Your job is to deliver code you have proven to work." And: "A computer can never be held accountable." ([Simon Willison](https://simonwillison.net/2025/Dec/18/code-proven-to-work)). If your name is on the PR, the responsibility is yours. Thoughtworks put "complacency with AI-generated code" on Hold in its Technology Radar ([Thoughtworks](https://www.thoughtworks.com/radar/techniques/complacency-with-ai-generated-code)).

**8. Learning and debugging skills.** Especially for people early in their careers: use AI for explanations and conceptual questions, not to hand over all the code. The 17-point gap in Anthropic's trial, with the biggest loss in debugging, is no accident. Consider deliberate no-AI debugging practice as a team.

**9. Choosing dependencies.** Which library enters the project, its licence, maintenance status and security history are engineering decisions. The agent can suggest; it can't add.

When deciding whether to hand something over, Birgitta Böckeler's three questions help me a lot ([martinfowler.com](https://www.martinfowler.com/articles/exploring-gen-ai/to-vibe-or-not-vibe.html)):

| Question | If low | If high |
|---|---|---|
| How likely is a mistake? | Delegate freely | You write the plan and the tests |
| How big is the impact if it goes wrong? | Review is enough | A person decides, the agent helps |
| How easy is the mistake to spot? | Tests and CI will catch it | Don't delegate |

If all three are low (internal tool, prototype, one-off script), give AI plenty of room. If any of them is high, keep control.

## Where to start as a team

Individual developers being efficient isn't enough; the "no company-level improvement" finding in DORA and Faros is proof. The order I recommend for teams:

1. **A written AI policy.** Which tools, with which data, in which environments. It's the first capability on DORA's list.
2. **A verification loop that runs locally with one command.** Build, test, lint. Agent and human run the same command.
3. **A small-PR rule.** Set a size limit; split big changes at the planning stage.
4. **Isolation and permissions.** Sandbox, forbidden-file rules, agent environments without production access.
5. **Access to internal knowledge.** MCP servers that expose your docs, APIs and data with least privilege. This is one of the areas I've spent the most time on over the past year, and the payoff is big: if the agent doesn't know your company's context, even the best model writes generic code.
6. **Measure, don't feel.** Not lines of code or "how much faster are you?" surveys, but lead time, change failure rate, review time and incidents.
7. **Track cost.** Route routine work to small models and hard work to big ones. Pricing is usage-based almost everywhere now.

## A Monday-morning checklist

- [ ] Does your project have build + test + lint in one command? If not, that's job one.
- [ ] Write a short `AGENTS.md` (or `CLAUDE.md`): commands, places not to touch, links for more.
- [ ] Add deny rules for `.env`, secrets and migration folders.
- [ ] Confirm there are no production credentials in the agent's environment.
- [ ] Build your next feature with "explore → plan → approve → implement → show test output".
- [ ] Add a "how I verified this" section to your PRs: test output, screenshots, manual steps.
- [ ] Talk through the nine-item "we don't delegate" list above with your team and write your own version.

AI doesn't replace good engineering; it **rewards** it. For teams with tests, small steps and a clear idea of what they're doing, it's real leverage. For everyone else, it's technical debt that piles up faster.

If something here contradicts your own experience, tell me on [LinkedIn](https://www.linkedin.com/in/ufuko/); every data point from the field makes this list better.
