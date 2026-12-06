---
layout: ../../layouts/BlogPost.astro
title: "Stop Using the Wrong Claude Model: Haiku, Sonnet, Opus or Fable?"
date: Dec 6, 2026
category: Technology Trends
tags: ["AI Models", "Developer Tools", "AI Agents"]
excerpt: Fable 5.1, Opus 5, Opus 4.8, Sonnet 5, Haiku 4.5. What do these names and numbers actually mean, and why would you ever pick Haiku over Opus? Here's how to choose the right Claude model and stop wasting tokens.
imageUrl: /images/which-claude-model.jpg
slug: which-claude-model-should-you-use
---

If you use Claude or Claude Code, you've probably seen the model picker and wondered what you're actually choosing between.

**Fable 5.1, Opus 5, Opus 4.8, Sonnet 5, Haiku 4.5.**

What do these names and numbers mean? And why would anyone choose Haiku when there's a more powerful model like Opus sitting right there?

It matters more than you might think. Pick the wrong model and you could be **spending more money**, **burning through your usage limits**, or **waiting longer for responses** you didn't need a heavyweight model for.

Let me explain.

![Which Claude model? Haiku, Sonnet, Opus, Fable](/images/which-claude-model.jpg)

## Model families vs. model versions

The first thing to understand: **Haiku, Sonnet, Opus and Fable are four different model families** from Anthropic, the company behind Claude. Each family is designed for a different kind of workload.

The **number** next to the name is the **version** within that family.

<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 1rem; margin: 2rem auto; text-align: center;">
  <div style="padding: 1rem 1.5rem; border-radius: 12px; background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.4);">
    <div style="font-size: 1.75rem; font-weight: 700;">Opus</div>
    <div style="font-size: 0.85rem; opacity: 0.75;">Model family</div>
  </div>
  <div style="font-size: 2rem; font-weight: 700;">+</div>
  <div style="padding: 1rem 1.5rem; border-radius: 12px; background: rgba(250,204,21,0.15); border: 1px solid rgba(250,204,21,0.45);">
    <div style="font-size: 1.75rem; font-weight: 700;">4.8</div>
    <div style="font-size: 0.85rem; opacity: 0.75;">Model version</div>
  </div>
</div>

So **Opus 4.6, Opus 4.7 and Opus 5** belong to the same family; they're just different releases. Newer versions generally bring improvements in reasoning, coding, instruction following and efficiency.

But **Sonnet 5 and Opus 5** are two different models from two different families. Sharing the number "5" doesn't make them equivalent.

**Don't choose a model based on the version number alone.** Choose the family first, then the latest version that's available to you.

Here's what each family is designed for.

## Haiku: fast and cost-efficient

Imagine you're building an AI application that needs to **analyse thousands of application logs**, extract the error messages and categorise them.

You don't need advanced reasoning for that. You need something **fast and cheap**.

That's where Haiku comes in. It's particularly useful when your application makes **hundreds or thousands of LLM calls** to perform relatively straightforward tasks: classification, extraction, tagging, summarising short text.

## Sonnet: your everyday default

Next is Sonnet.

Say you're **building a React application**, creating a **REST API**, writing **unit tests**, or **learning a new programming language**.

You need a model that understands code, follows instructions and can solve problems, but you also want reasonable response times and costs.

Sonnet strikes a **balance between intelligence, speed and cost**. For everyday development and learning, it's a great starting point.

## Opus: complex engineering

Now imagine you're working on an enterprise application. Your API works perfectly locally but **keeps failing in production**.

The problem could be in your code, your database, your configuration, or the way your services talk to each other.

Solving that requires a model that can **understand multiple components**, investigate different possibilities and reason its way through the problem.

That's when you switch to Opus. It's particularly useful for:

- complex debugging,
- system design and architectural decisions,
- reviewing large codebases.

## Fable: the most demanding, long-running work

Finally, there's Fable.

Imagine you want to **migrate an entire legacy application to a modern architecture**. The AI needs to understand the existing codebase, identify dependencies, plan the migration, modify many components, run tests and fix failures.

It might need to keep working on that problem **for hours**.

That's the kind of demanding engineering and **long-running agentic workload** where Fable shines.

But you probably don't need Fable to write a Python function that checks whether a number is even or odd.

## At a glance

| Family | Best for | Example |
|---|---|---|
| **Haiku** | Fast, repetitive, high-volume tasks | Categorising thousands of log errors |
| **Sonnet** | Everyday development and learning | Building a REST API, writing unit tests |
| **Opus** | Complex engineering and reasoning | Debugging a production-only failure |
| **Fable** | Most demanding, long-running agentic work | Migrating a legacy app end to end |

## Why it matters: tokens

There's another important reason model selection matters: **tokens**.

Whenever you send a prompt, source code or a document to a model, it's broken down into small units called tokens. Those are your **input tokens**. The text the model generates back is your **output tokens**.

Different models have **different prices per million tokens**. And when a model performs extended reasoning, or an agent repeatedly calls tools, it can consume additional tokens along the way.

That doesn't mean a more powerful model will *always* use more tokens. But the tokens it does use can be **more expensive**, depending on the model.

This becomes especially important when you're building AI applications or using **Claude Code** heavily, where the same choice gets multiplied across hundreds of calls.

## Bonus: model routing

If you're building an AI agent, you don't have to use the same model for every step.

You could use:

1. **Haiku** to classify the incoming request,
2. **Sonnet** to execute a routine task,
3. **Opus** to solve the genuinely complex problem.

This approach is called **model routing**, and it's one of the easiest ways to make an AI system faster and cheaper without making it worse.

## The simple way to remember it

- **Haiku** for fast, repetitive tasks.
- **Sonnet** for everyday development.
- **Opus** for complex engineering.
- **Fable** for your most demanding projects.

Being good at using AI isn't just about knowing how to write prompts. It's also about knowing **which model to use, when, and why**.

## Watch the video

If you'd rather watch than read, here's the video version:

<div style="max-width: 480px; margin: 1.5rem auto;">
  <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 12px;">
    <iframe src="https://www.youtube.com/embed/h67aSHeuJ1Q" title="Stop Using the Wrong Claude Model" style="position: absolute; inset: 0; width: 100%; height: 100%; border: 0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
  </div>
</div>