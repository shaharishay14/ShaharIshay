---
title: "I built my own Mac dictation app in about an hour with Claude Code"
date: 2026-12-15
summary: "Tap or hold one hotkey, talk, and the text lands at my cursor. Speech runs on my Mac, silence is trimmed, and nothing goes to the cloud."
tags: [Build log, Swift]
cover: /blog/utter-mac-dictation.webp
---

I type a lot. Messages to clients, prompts to Claude, notes, PR descriptions. Talking is faster than typing, and tools like Wispr Flow showed me how good dictation on a Mac can feel. I wanted my own version: one hotkey, works in any app, runs on my machine, and does exactly what I want.

So I built Utter. It's a native Swift menu bar app. I press Ctrl+Option+Space, speak, and the text is pasted wherever my cursor is. It went from an empty Xcode project to a finished first version in about an hour, built with a Claude Code session running on my own Mac.

## What it does

- **Two ways to use one key.** Tap it to start, tap again to stop. Or hold it while I talk and let go when I'm done.
- **Speech to text on device.** NVIDIA's Parakeet model runs on the Mac, so my audio never leaves it.
- **Silence and noise ignored.** The quiet before and after a sentence is cut, and an accidental tap pastes nothing.
- **Paste at the cursor.** Works in any app, and my clipboard comes back the way it was.
- **A small recording indicator.** It wraps the notch, with a red dot and live level bars while I talk.

## How I built it

I wrote the plan first, that morning: what v1 should do, the stack, and a kickoff prompt for Claude Code. The prompt had one main rule: build a thin slice first, from hotkey to pasted text, before anything else.

Then I opened a Claude Code session on my Mac from Claude Duet and let it work through that slice step by step, one commit each: a menu bar app with no Dock icon, the hotkey, recording, the speech engine, and the paste. Once text landed in Notes, it added silence trimming, the notch indicator and an app icon. My part was the scope, testing it in real apps, and steering when something felt off.

## One key, two gestures

The hotkey logic is a small state machine with no UI, so it's easy to test. This is the core of it (trimmed):

```swift
var holdThreshold: Duration = .milliseconds(300)

mutating func keyDown(at now: ContinuousClock.Instant) -> Action {
    switch state {
    case .idle:
        state = .holding(since: now)
        return .start
    case .toggledOn:
        state = .busy
        return .stop
    case .holding, .busy:
        return .none
    }
}

mutating func keyUp(at now: ContinuousClock.Instant) -> Action {
    guard case .holding(let since) = state else { return .none }
    if now - since >= holdThreshold {
        state = .busy
        return .stop
    }
    state = .toggledOn
    return .none
}
```

What happens here: recording starts the moment the key goes down, before the app knows which gesture I mean, so my first word is never cut. If I let go after 300 ms or more, it was a hold, and recording stops. If I let go sooner, it was a tap, and recording keeps going until the next press. While the app is transcribing, it ignores presses. Seven unit tests cover these cases.

## Speech on device

The speech model is Parakeet TDT v3, run through the FluidAudio library on Apple's Neural Engine. It downloads once, about 600 MB, and after that it works fully offline. Parakeet rejects very short clips, so a short recording gets padded with silence up to its minimum. For now it's English only.

## Trimming silence

Before the audio goes to Parakeet, the Silero voice activity model (also from FluidAudio) finds where speech starts and ends. The app keeps everything from the first word to the last, plus 0.3 seconds on each side so word edges aren't clipped. Pauses in the middle stay.

Two details made a real difference:

1. **Lower threshold.** The library's default cut quiet speech, so it runs at 0.5 instead of 0.85.
2. **No speech, no paste.** Before this, an accidental tap sent room noise to the model, and it would invent a word like "Yeah." Now, if the voice model finds no speech at all, nothing is pasted. Recordings under 0.3 seconds are dropped too, and any recording stops on its own after 5 minutes.

## The paste trick

There's no clean way to type into every app on macOS, so Utter borrows the clipboard (trimmed):

```swift
let saved = snapshot(pasteboard)

pasteboard.clearContents()
let item = NSPasteboardItem()
item.setString(text, forType: .string)
item.setData(Data(), forType: transientType)
pasteboard.writeObjects([item])
let ourChangeCount = pasteboard.changeCount

await waitForHotkeyModifiersReleased()
postCommandV()

try? await Task.sleep(for: restoreDelay)   // 250 ms
guard pasteboard.changeCount == ourChangeCount else { return }
pasteboard.clearContents()
pasteboard.writeObjects(saved)
```

What happens here: it saves whatever is on the clipboard, puts the text there, sends Cmd+V to the app in front, waits 250 ms, and puts the old clipboard back. If something else wrote to the clipboard in that window, it leaves it alone.

Two small bugs hide in this. In hold mode I may still be pressing Ctrl and Option when the text is ready, so the app would receive Ctrl+Option+Cmd+V. It waits up to half a second for those keys to come up first. And the temporary entry is marked as transient, so clipboard managers don't save every dictation.

## The stack

- **App:** Swift 6 with strict concurrency, SwiftUI menu bar app, macOS 15+, Apple silicon
- **Hotkey:** the KeyboardShortcuts library
- **Audio:** AVAudioEngine, recorded as 16 kHz mono in memory
- **Speech and silence:** FluidAudio, with Parakeet TDT v3 and Silero VAD
- **Paste:** the system clipboard plus a simulated Cmd+V. It needs Microphone and Accessibility permissions.

## Trade-offs

- **English only.** Parakeet has no Hebrew, and I write in Hebrew a lot.
- **Model size.** The first launch downloads about 600 MB.
- **Raw text.** It pastes what I said, filler words included.
- **Just for me.** It isn't signed or notarized for other people yet.

## What's next

Hebrew first, through Whisper on Groq, and later a Hebrew model from ivrit.ai running locally on whisper.cpp. Then an optional AI cleanup pass for filler words, punctuation and "no wait, I meant" corrections, plus settings and a history of recent dictations. After v1, I want meeting notes that reuse the same audio and speech parts.

## What I learned

The model was the easy part. The work was in the small edges: the first word, the empty tap, the keys still held down, the clipboard I didn't want to lose. Writing the plan first and asking for a thin slice meant I had a working app early, and then each edge was one small commit I could test right away.
