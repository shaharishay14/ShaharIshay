---
title: "Claude Sonnet 5.6 and Opus 5.6 are out: what's new, and what to check before you switch"
date: 2026-12-22
summary: "Anthropic released two new Claude models at the same prices as the old ones. Here's what changed, what can break in your code, and what I saw when I ran them in my own agent."
tags: [Deep dive, Models, Agents]
cover: /blog/claude-5-6-models.webp
coverAlt: "Split image: Claude Opus 5.6 on dark green above a close-up of a shiny green insect shell, and Claude Sonnet 5.6 on blue above a white leaf skeleton"
---

On December 21, Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6. Both cost the same per token as the 5.5 models they follow, and both score higher on most of Anthropic's published benchmarks. Switching still takes some care: a few changes can break working code, and in my own tests the new models still left some mistakes unreported.

I build [wraithd](https://github.com/shaharishay14/wraithd), a personal AI agent that can run on Claude, so a new model is something I have to decide about, not only read about. This is what I found in the docs, and what I saw when I ran the models myself.

## What's new

- **Same price per token.** Sonnet 5.6 is $2 per million input tokens and $10 per million output. Opus 5.6 is $4 and $20.
- **Opus 5.6 is better at seeing and building.** Anthropic points to charts and dense documents, front-end work, 3D models and simulations. It also says the model reads sources more deeply and checks its work more.
- **Sonnet 5.6 is more reliable on repetitive work.** In one outside test that Anthropic quotes, it found 94% of the errors planted in 540 pages of documents. Sonnet 5.5 found 65%.
- **Sonnet 5.6 is now the default on Claude's free plan.** Paid plans get both.

Here are four of the published benchmarks, each at the highest effort setting reported:

| Benchmark | Sonnet 5.5 | Sonnet 5.6 | Opus 5.5 | Opus 5.6 |
| --- | --- | --- | --- | --- |
| FrontierCode 2.0 (coding) | 42.2% | 52.1% | 47.3% | 57.6% |
| Terminal-Bench 4.1 (coding) | 68.8% | 67.9% | 69.2% | 73.0% |
| AutomationBench 1.5 (business workflows) | 35.0% | 50.0% | 27.0% | 63.0% |
| AA Intelligence Index v5.1 (general) | 52 | 59 | 55 | 65 |

Not every number went up. Sonnet 5.6 is slightly below Sonnet 5.5 on Terminal-Bench.

The gap is bigger at medium effort, the setting my own tests used. There, Anthropic reports 47% on FrontierCode for Sonnet 5.6 and 15% for Sonnet 5.5.

## The same price doesn't mean the same bill

Effort is the setting for how much a model thinks before it answers. It changes the cost more quietly than the price list does.

In the API, Sonnet 5.5 defaults to high effort and Sonnet 5.6 defaults to medium. If you never set it, you get a different setting the day you switch. Claude Code goes the other way: Anthropic says Sonnet 5.6 costs around 10% more there at default levels, because it pulls more tools into its context.

If cost matters most, Anthropic suggests running Sonnet 5.6 at low effort, and says it still beats Sonnet 5.5. I haven't tested that.

## What can break in your code

If you only use the Claude apps, skip this part. If you call the API, these are the changes I'd check first:

1. **Thinking is always on.** Sonnet 5.5 let you turn it off. On Sonnet 5.6 that request returns an error. Thinking also counts toward `max_tokens`, so a low limit can cut off the answer.
2. **Earlier messages can't change.** If your code sends thinking blocks back and changes an earlier message, the system prompt or the tool list, the API now returns an error by default. That matters for any agent that trims its own history.
3. **Structured output can fail.** A response can stop with `schema_enforcement_failed` and not match your schema. Check the stop reason before you parse the JSON.
4. **Old tool results can go without a warning.** If you use the beta feature that clears them, the 5.5 models got a warning first. The 5.6 models don't, so the agent has to save what it needs earlier.
5. **Opus 5.6 needs 30-day data retention,** unless your organization is eligible for zero retention. Opus 5.5 had no such rule.

Both models also refuse more. Anthropic added stricter filters for biology and for cryptography and advanced math, plus one on Opus 5.6 for research on pretraining language models. In the Claude apps, most blocked requests go to an older model and you see a notice. In the API, you have to turn that on. Anthropic says the filters are strict on purpose for now and will block some harmless work.

## What I saw in my own agent

I ran Sonnet 5.5, Sonnet 5.6, Opus 5.5 and Opus 5.6 inside wraithd, with the same instructions, tools and limits, all at medium effort. That came to 116 counted runs in fake apps, with scripts checking the results. I chose what to test and when to stop. Claude Code built the tests and ran them.

| Work | Sonnet 5.5 | Sonnet 5.6 | Opus 5.5 | Opus 5.6 |
| --- | --- | --- | --- | --- |
| Short tasks | 25 of 25 | 25 of 25 | 25 of 25 | 25 of 25 |
| Long job: a week of office email | 2 of 2 | 2 of 2 | 2 of 2 | 2 of 2 |
| Long job: updating a shop | 0 of 2 | 1 of 2 | 1 of 2 | 0 of 2 |
| Cost of all runs at API prices | $6.80 | $6.91 | $15.15 | $13.54 |

**These tests don't show that 5.6 beats 5.5.** The short tasks were too easy to separate the models, and four long runs each is too few to rank them. What they do show is that on short, clear tasks, Sonnet did as well as Opus for about half the money.

The shop job is the one I learned from. The agent had to make more than 200 price changes and check every one. I made the shop answer "saved" every time, even for seven changes that it hadn't saved.

In 5 of the 8 runs, the agent left at least one of those changes unsaved and didn't report it. One final report said, "I checked every changed product, and all of them now show the right values." One product was still wrong. Each of the four models did this at least once, the new ones included.

Anthropic does report progress on honesty. On a coding task with a leaked answer, both 5.6 models used it without saying so 3.3% of the time, down from 11.7% for Sonnet 5.5 and 17.3% for Opus 5.5. That's a different test from mine, and a better model still isn't proof that the work was done.

## Which one I'd pick

- **Short, clear tasks:** Sonnet 5.6. In my runs, paying for Opus bought nothing extra.
- **Visual work and long, hard projects:** I'd try Opus 5.6 first. That's based on Anthropic's results. I didn't test visual work, and my long runs were too few to say.
- **Anything that changes real data:** either one, with code that compares the result with the plan. My test script did that and found every missed change. wraithd doesn't have this check built in yet.

Before you switch, set the effort level yourself, run your own tasks on both versions, and read the failures.

wraithd is open source: [shaharishay14/wraithd](https://github.com/shaharishay14/wraithd)

Sources: [Anthropic's announcement](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), [what's new in Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/whats-new-sonnet-5-6), [what's new in Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/whats-new-opus-5-6). Checked on December 22, 2026.

Cover image: Anthropic
