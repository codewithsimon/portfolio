---
layout: ../../layouts/BlogPost.astro
title: "Stop Just Prompting: 5 Claude Code Commands You Should Know"
date: Dec 10, 2026
category: Technology Trends
tags: ["Developer Tools", "AI Agents"]
excerpt: "Most people use Claude Code by typing prompts and hoping for the best. These five slash commands, /init, /context, /compact, /clear and /resume, help you teach Claude about your project, manage tokens and pick up right where you left off."
imageUrl: /images/claude-code-commands.jpg
slug: claude-code-commands-you-should-know
---

Most people use Claude Code the same way: type a prompt, wait, then type *"pls fix it again"*.

But Claude Code has a set of built-in **slash commands** that make it faster, cheaper and far less repetitive to work with. Here are the five I use all the time, and when to reach for each one.

![Stop just prompting: Claude Code commands](/images/claude-code-commands.jpg)

## 1. /init: teach Claude about your project

Say you've just opened an existing project in Claude Code.

Instead of manually explaining your architecture, coding conventions and tech stack every time, type:

```
/init
```

Claude analyses your project and generates a file called **`CLAUDE.md`**.

Think of it as an **instruction manual for Claude**. You can define:

- which frameworks you're using,
- how your tests should be written,
- your naming conventions,
- and what Claude should **avoid** doing.

Because Claude reads these instructions in future sessions, **you don't have to keep repeating yourself**.

For example, open the generated `CLAUDE.md` and add:

```markdown
- Always use TypeScript.
- Use Zod for input validation.
- Run tests after modifying business logic.
- Never hardcode API keys.
```

Now Claude has project-specific rules to follow, every session.

## 2. /context: see what's consuming your tokens

Ever wondered why Claude is burning through tokens even though your prompts are fairly short?

Type:

```
/context
```

This gives you a breakdown of what's occupying your **context window**. Something like this:

<div style="max-width: 560px; margin: 1.5rem auto; padding: 1.25rem 1.5rem; border-radius: 12px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12);">
  <div style="display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap;">
    <span style="font-size: 2rem; font-weight: 700;">78,000</span>
    <span style="opacity: 0.7;">/ 200,000 tokens</span>
    <span style="margin-left: auto; font-weight: 600; color: #facc15;">39% used</span>
  </div>
  <div style="display: flex; height: 12px; border-radius: 6px; overflow: hidden; margin: 0.75rem 0 1rem; background: rgba(255,255,255,0.08);">
    <div style="width: 4%; background: #818cf8;"></div>
    <div style="width: 3%; background: #34d399;"></div>
    <div style="width: 7%; background: #f472b6;"></div>
    <div style="width: 25%; background: #fb923c;"></div>
  </div>
  <div style="display: grid; grid-template-columns: 1fr auto; gap: 0.35rem 1rem; font-size: 0.95rem;">
    <span><span style="color: #818cf8;">â– </span> System instructions</span><span>8,000</span>
    <span><span style="color: #34d399;">â– </span> Project instructions</span><span>6,000</span>
    <span><span style="color: #f472b6;">â– </span> Tools and extensions</span><span>14,000</span>
    <span><span style="color: #fb923c;">â– </span> Conversation and tool results</span><span>50,000</span>
    <span style="opacity: 0.7;">Remaining context</span><span style="opacity: 0.7;">122,000</span>
  </div>
  <div style="font-size: 0.8rem; opacity: 0.6; margin-top: 0.75rem;">Illustrative numbers.</div>
</div>

Claude isn't just processing your latest prompt. It's also carrying your **conversation history**, **project instructions**, **tool definitions** and everything it has collected while working.

So whenever a conversation starts feeling heavy, `/context` is the quickest way to see what's happening behind the scenes.

## 3. /compact: shrink the context without starting over

Imagine you've been debugging for the last 30 minutes. You've gone through multiple files, error logs, terminal output and dozens of messages.

You don't need every one of those details anymore. Type:

```
/compact
```

Claude **summarises the existing conversation** to free up space in the context window.

Even better, you can tell Claude **what to prioritise** while summarising:

```
/compact Focus on the authentication bug,
the files modified, and the remaining tasks.
```

| | Tokens in context |
|---|---|
| **Before** `/compact` | 78,000 |
| **After** `/compact` | 24,000 |

*Illustrative numbers. The actual reduction depends on your session.*

You keep working without dragging every unnecessary detail into future requests. Claude also compacts automatically, but this command gives you **control over what's kept**.

## 4. /clear: start a fresh conversation

Now say you've finished your authentication feature and want to start on something completely different, like payment integration.

Why carry all that previous history into the new task? Type:

```
/clear
```

This starts a **fresh conversation** without the previous context. A few things to know:

- It **doesn't delete your source code** or undo changes Claude already made.
- Your project instructions in **`CLAUDE.md` are still loaded**.

A simple rule I follow:

> **Same task?** Use `/compact`.
> **Unrelated task?** Use `/clear`.

## 5. /resume: continue a previous conversation

You were working on a feature yesterday, closed your terminal and went home.

The next morning, you don't need to explain everything to Claude again. Open Claude Code and type:

```
/resume
```

Pick a previous conversation from the list and **carry on where you left off**.

If you just want to jump back into your **most recent** conversation, run this straight from your terminal:

```
claude --continue
```

This is especially handy when you're juggling multiple features across multiple coding sessions.

## Quick reference

| Command | What it does | Use it when |
|---|---|---|
| `/init` | Generates `CLAUDE.md` with project instructions | You open a project for the first time |
| `/context` | Shows what's filling your context window | Token usage feels higher than it should |
| `/compact` | Summarises the conversation to free space | You're deep into the same task |
| `/clear` | Starts a fresh conversation | You're switching to an unrelated task |
| `/resume` | Picks up a previous conversation | You're coming back to earlier work |

Getting more out of Claude Code isn't about writing longer prompts. It's about **managing what Claude knows**, and these five commands are where that starts.

## Watch the video

If you'd rather watch than read, here's the video version:

<div style="max-width: 480px; margin: 1.5rem auto;">
  <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 12px;">
    <iframe src="https://www.youtube.com/embed/Aj3SdgGbmgA" title="Stop Just Prompting: 5 Claude Code Commands You Should Know" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  </div>
</div>
