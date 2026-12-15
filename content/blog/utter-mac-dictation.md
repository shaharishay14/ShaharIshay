---
title: "I built my own free dictation app for my Mac in about an hour"
date: 2026-12-15
summary: "Tap or hold one key, talk, and the text shows up wherever I'm typing. It runs on my Mac, ignores silence and noise, and costs nothing each month."
tags: [Build log, Mac]
cover: /blog/utter-mac-dictation.webp
---

I type a lot. Messages to clients, prompts to Claude, notes, emails. Talking is a lot faster than typing, and apps like Wispr Flow showed me how good dictation on a Mac can feel. But tools like Wispr Flow and Granola come with a monthly subscription, and I didn't want one more of those for something I use all day.

So I built my own. It's called Utter, and the first version took me about an hour with Claude Code.

## What it does

Utter lives in the menu bar. There's no window to open and no Dock icon. When I want to type with my voice, I press Ctrl+Option+Space wherever I am: Slack, Gmail, Notes, my code editor, a chat with Claude. I say what I want, and the text is pasted right where my cursor is.

That's really it. It's meant to be quick, and to get out of the way.

## Tap or hold

The same key works two ways, so I can use whichever feels right in the moment:

- **Tap** it once to start, talk as long as I like, and tap again to stop. Good for longer messages.
- **Hold** it while I talk and let go when I'm done, like a walkie-talkie. Good for a quick line.

Recording starts the moment I press the key, so my first word never gets cut off.

## It ignores silence and noise

Most of us pause for a second before we start talking, and take a breath after. Utter cuts that quiet out before it turns my voice into text, so I don't get stray words at the start or end.

If I press the key by accident and say nothing, it pastes nothing. Before I added that, room noise would sometimes turn into a random "Yeah." Now it just stays quiet.

## It runs on my Mac

The speech recognition runs on the Mac itself, using an open speech model from NVIDIA called Parakeet. The model downloads once, and after that it works offline. My voice never leaves my computer.

It also leaves my clipboard alone. Whatever I had copied before is still there after it pastes.

## Why I like it

- **It's fast.** Press, talk, done. No app to switch to.
- **It works everywhere.** If I can type there, I can talk there.
- **It's private.** Everything happens on my Mac.
- **It's free.** No subscription, no account.

## What it can't do yet

For now it only understands English. I write in Hebrew a lot, so that's the next thing I'm adding. After that, I want an optional cleanup step that removes "um"s and fixes my "no wait, I meant" moments, a small settings screen, and a history of what I've dictated. Meeting notes, Granola style, are on the list too.

## Built in about an hour

I wrote a short plan in the morning, then let Claude Code build it on my Mac step by step while I tested each piece in real apps. About an hour later I had a working app on my Mac.

Anyone with a Mac could use something like this. Right now it's just on my machine, but I may make it public some day.
