---
title: "I built a gateway so each of my AI chats works in its own accounts"
date: 2026-12-15
summary: "One connector, many Supabase orgs, zero reconnects. Built end to end with Claude Code, running on AWS Lightsail behind a Cloudflare Tunnel."
tags: [Deep dive, MCP]
cover: /blog/mcp-account-switcher.webp
video: /videos/mcp-account-switcher-promo.webm
videoFallback: /videos/mcp-account-switcher-promo.mp4
videoLength: "0:46"
---

<p>Try it: <a href="https://mcp-account-switcher.vercel.app/" target="_blank" rel="noopener noreferrer">mcp-account-switcher.vercel.app</a></p>

I run a lot of projects at the same time. There's my day job, a few products of my own and some client work. Most of them have their own Supabase organization, and some have their own Gmail, Notion and GitHub too.

I do most of that work through Claude Duet, with one channel per project. The problem showed up fast. An MCP connector holds one login. So either every channel shared the same account, or I disconnected and reconnected every time I moved from one project to the next. I wanted each channel to work in the account it needs, and nothing else.

So I built MCP Account Switcher. It's a self-hosted gateway that keeps many accounts per tool behind one connector and sends each call to the right one. I built it end to end with Claude Code, driven from Claude Duet, and it runs 24/7 on an AWS Lightsail server.

## The problem: one connector, one account

MCP servers bind one account per connection. You can work around that in two ways, and both are bad.

1. Add the same server three times. Now the agent sees three near-identical sets of tools and has to guess which one you meant. A guess on a write tool can run a migration in the wrong org.
2. Keep one connection and sign in again every time you switch. That's safe, but it kills the flow, and it doesn't work when two channels need different accounts at the same time.

## How it works

The gateway sits between the agent and the real MCP servers. To the agent it's one MCP server. Behind it, the gateway holds one upstream connection per account.

A config for three Supabase orgs looks like this:

```yaml
upstreams:
  supabase:
    url: https://mcp.supabase.com/mcp
    auth: oauth
    accounts: [personal, acme, client]
    default: personal
    write_tools_require_account: true
```

Four rules make it work:

- **Namespaced tools.** Every upstream tool shows up as `supabase__list_projects`, with an optional `account` argument.
- **An active account per chat.** Three meta tools, `accounts_list`, `accounts_current` and `accounts_switch`, set which account each tool uses. Each chat session keeps its own, so switching in one channel doesn't touch another.
- **A write guard.** Tools that send, delete or change data refuse to run unless the call names the account. Reads can use the active account, but writes never rely on a guess.
- **A label on every result.** Each answer ends with `(supabase account: acme)`, so I always see who acted.

In practice, "list my projects" uses the active account, "list the projects in acme" uses acme for that one call, and "switch Supabase to acme" changes it for the rest of the chat.

## Login and storage

Each account signs in through its own OAuth flow with PKCE. On my laptop that's a CLI command, `login supabase acme`, and the token goes into the OS keychain, never into a file or git.

Claude Duet needs a remote connector, so the gateway is also its own OAuth authorization server, with discovery, dynamic client registration and PKCE. I add it once as a custom connector and sign in with my own owner password.

On the server, everything is encrypted at rest with AES-256-GCM: tokens per user, the tool list and my own OAuth client secrets. The owner password is a salted scrypt hash. Sign-in is rate limited, every button carries a CSRF value, the page's Content Security Policy allows no outside scripts, and secrets are scrubbed from logs and errors.

## The stack, and how I built it

- **Code:** TypeScript in strict mode, the official MCP SDK's low-level server, Express and zod.
- **Quality:** 139 Vitest tests and ESLint. GitHub Actions runs lint, type checks, tests, a Docker build and a Docker smoke test on every PR.
- **Deploy:** Docker Compose with two containers, the gateway and Cloudflare's `cloudflared`. A named tunnel only makes outgoing connections, so the Lightsail server has no open ports. The encrypted store lives on a Docker volume that survives rebuilds.

I wrote the plan first: milestones M0 to M8, one branch and one PR per milestone. It went from scaffold, account store and meta tools, to the proxy, OAuth login, the write guard, remote connector mode, and finally a setup wizard and a one-command install. Each milestone was a Claude Code session I started from a Claude Duet channel. My part was the architecture, the decisions, and reviewing and merging every PR.

## Using it in Claude Duet

I added the gateway's address as a custom connector once. Everything else happens on the gateway's accounts page. I pick a tool from a preset list, log each account in on its own sign-in page, rename it, press Test, and set a default. The gateway picks up the change without a restart.

Now each project channel says "switch Supabase to acme" once and stays there. Writes still have to name the account, so nothing lands in the wrong org by accident.

## Results

| Measure | Result |
| --- | --- |
| Tests | 139, on every PR in CI |
| Accounts verified live | 3 Supabase orgs through Claude Duet |
| Reconnects to switch accounts | 0 |
| Added time per call (median) | about 0.7 ms (2.35 ms vs 1.63 ms direct) |
| Added time per call (p95) | 4.17 ms vs 2.22 ms direct |
| Hosting | 24/7 on AWS Lightsail, Docker Compose and a named Cloudflare Tunnel |

The speed numbers come from the repo's benchmark: a fake MCP server and the gateway on one machine, 300 calls each.

## What I learned

Proxying calls was the easy part. The real work was everything around trust: who signs in, where tokens live, and what happens when the agent guesses wrong. The write guard was the most useful decision in the project. It costs one extra word on a write, and it means a wrong guess can never change the wrong account's data.

## Run your own

It's free and open source under MIT, and every person runs their own copy, so nobody else holds your logins.

```bash
git clone https://github.com/shaharishay14/mcp-account-switcher && cd mcp-account-switcher
./scripts/install.sh
```

The script asks for your address and, if you want one, a Cloudflare Tunnel token, then starts everything and prints a one-time setup code.

<p>Landing page: <a href="https://mcp-account-switcher.vercel.app/" target="_blank" rel="noopener noreferrer">mcp-account-switcher.vercel.app</a><br>Repo: <a href="https://github.com/shaharishay14/mcp-account-switcher" target="_blank" rel="noopener noreferrer">shaharishay14/mcp-account-switcher</a></p>
