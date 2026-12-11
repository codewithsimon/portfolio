---
layout: ../../layouts/BlogPost.astro
title: "Workplace Ninjas India 2026: Secure AI Agents Start with MCP"
date: Nov 30, 2026
category: Event
tags: ["Speaking", "AI Agents"]
excerpt: My session at the very first Workplace Ninjas India in New Delhi, "I Was Building AI Agents the Wrong Way. Secure AI Starts with MCP.", what I got wrong about agents, and what I wish every IT and security team knew before shipping one.
imageUrl: /images/workplace-ninjas-india-2026.jpg
slug: workplace-ninjas-india-2026
---

There is something special about being in the room for the first edition of anything.

On **November 27-28, 2026**, the Workplace Ninja community came to India for the very first time, and I got to be part of it. **Workplace Ninjas India 2026** took over a hotel in New Delhi for two days, and I was invited to speak in the **AI, Copilot & Automation** track. I'll be honest: when I walked in and saw the ninja (complete with an Indian flag behind him) on every wall, I knew this was going to be a good one.

![The entrance to Workplace Ninjas India 2026 in New Delhi](../../assets/blog/workplace-ninjas-india-2026/09-venue-entrance.jpg)

## Why this event felt different

If you have not come across it before, Workplace Ninjas is a global, vendor-neutral, community-run conference series for the people who keep the modern workplace running. Intune, endpoint management, Windows 365, security, Zero Trust, and now, more and more, AI, Copilot and automation.

The India edition brought together **160+ IT professionals, architects and security leaders** and **30+ Microsoft MVPs**.

What I love about this crowd is that they are practical. Most conferences I speak at are full of builders. This one was full of the people who have to *deploy, manage and secure* what the builders ship. They don't get excited by a flashy demo. They want to know what happens on day 30, who has access to what, and what shows up in the logs when something goes wrong.

That shaped how I prepared my talk. I didn't want to show off a clever agent. I wanted to show them one they could trust.

![A packed room at Workplace Ninjas India 2026](../../assets/blog/workplace-ninjas-india-2026/06-full-room-welcome.jpg)

## My session: I Was Building AI Agents the Wrong Way

The title was a confession, and I meant it.

### How I used to build agents

When I first started building AI agents, I did what almost everyone does. I wired tools straight into the prompt. The agent needs to read a ticket? Write a function, describe it in the prompt, and let the model call it. Needs to update a record? Add another function. Then another.

And it works. For a demo, it works really well. That is the trap.

The problems only show up when you try to run it for real:

- **Every tool is a one-off.** Each integration has its own shape, its own auth and its own error handling. Ten tools later, you have ten little snowflakes.
- **Access is all or nothing.** The agent usually runs with whatever credentials the app has, which means it can do far more than it actually needs to.
- **Nobody can tell you what happened.** When the agent does something weird, try answering "which tool did it call, with what, and who allowed that?" It is surprisingly hard.
- **Security comes last.** It gets bolted on after the demo impresses someone. For a room full of security people, that is exactly backwards.

I had built agents like this. I'd shipped demos like this. So I opened the talk by owning that.

![On stage at Workplace Ninjas India 2026](../../assets/blog/workplace-ninjas-india-2026/07-on-stage.jpg)

### What MCP changes

The **Model Context Protocol (MCP)** gives agents a standard way to discover and use tools and data. Instead of hand-wiring every capability into one agent, you expose tools through an MCP server, and any MCP-capable agent or client can use them through the same interface.

People often describe MCP as "USB-C for AI". That's fair, but for this audience the more useful way to think about it is this: **MCP gives you a clear boundary between the model and the systems it touches.** And boundaries are something every IT and security person already knows how to manage.

That boundary gives you four things:

1. **Least privilege by design.** The MCP server decides which tools exist and what they can do. The agent can only use what the server exposes, so you can keep each server small and focused.
2. **One place to enforce policy.** Authentication, authorisation, input validation and rate limits live in the server, not in the prompt. The model cannot sweet-talk its way past code.
3. **Tool use you can audit.** Every call goes through the same path, so logging who called what, with which arguments, and what came back stops being a nightmare.
4. **Reuse instead of rebuilding.** Once a tool sits behind MCP, every agent can use the same secure version of it, instead of every team writing their own slightly different one.

### The live demo (my favourite part)

Most of the session was a live demo in VS Code, which is always a little nerve-wracking with a room full of people watching your screen.

I built a small Python MCP server that exposes project tools, like getting the current engineering status of a project: is it healthy, is it at risk, who owns it, and what was most recently deployed. Then I connected it to an agent, one step at a time.

![Walking through the MCP server code live on screen](../../assets/blog/workplace-ninjas-india-2026/08-live-demo-on-screen.jpg)

Along the way, I showed:

- **How a tool is defined** with a decorator and a clear description, so the agent knows *when* to use it, not just how.
- **How to keep tools narrow.** Return exactly what's needed and nothing more. A status tool shouldn't hand back the entire database row.
- **How extensibility works.** I uncommented a new tool, restarted the server, and the agent picked up the new capability immediately, without touching the agent at all.
- **Where the security checks really belong**, and why they should never depend on the model behaving nicely.

For an IT and security audience, that is the conversation that matters: not which model is smartest, but who can reach what, and how you prove it afterwards.

![The audience during the session](../../assets/blog/workplace-ninjas-india-2026/05-audience-front-rows.jpg)

## What I want IT pros and security leaders to take away

If you only remember a few things from my talk, I hope it's these:

- **Treat agents like any other workload.** They need an identity, least privilege, logging and review, just like your apps and your users do.
- **Put the boundary in code, not in the prompt.** Prompts guide behaviour. Servers enforce rules. Don't confuse the two.
- **Standardise how agents reach tools.** MCP gives you one place to secure, monitor and reuse capabilities across every agent you run.
- **Start small.** One focused MCP server with two well-designed tools will teach you more than a big platform rollout ever will.

You don't need to be an AI expert to get this right. If you already know how to secure an API, you are most of the way there.

## The people

As with every Workplace Ninjas event, the people were the best part.

I shared the stage with speakers and MVPs from India and around the world, and some of my favourite conversations happened in the hallway, not the session rooms. People talked about the real work they want to automate, and the real worry that comes with letting an agent anywhere near production.

That worry is healthy. My hope is that people left feeling it is manageable.

![With fellow community members at the Workplace Ninjas India backdrop](../../assets/blog/workplace-ninjas-india-2026/01-team-at-ninja-backdrop.jpg)

![Speakers and MVPs on stage at Workplace Ninjas India 2026](../../assets/blog/workplace-ninjas-india-2026/03-speakers-on-stage.jpg)

![With the community at Workplace Ninjas India 2026](../../assets/blog/workplace-ninjas-india-2026/04-with-the-community.jpg)

## Thank you

A huge thank you to the organisers of **Workplace Ninjas India** for bringing this community home to India and pulling off such a strong first edition. Thank you to the sponsors who made it possible, and to everyone who came to my session and asked such good questions.

I really hope this becomes a yearly tradition. I'd love to come back.

You can find more photos and the official listing on my [Workplace Ninjas India 2026 event page](/events/workplace-ninjas-india-2026). And if you'd like me to bring this session to your event or team, [get in touch](/contact).
