---
layout: ../../layouts/BlogPost.astro
title: "Workplace Ninjas India 2026: Secure AI Agents Start with MCP"
date: Nov 30, 2026
category: Event
tags: ["Speaking", "AI Agents"]
excerpt: My session at Workplace Ninjas India 2026 in New Delhi, "I Was Building AI Agents the Wrong Way. Secure AI Starts with MCP.", and what IT pros and security leaders should know about building secure AI agents.
imageUrl: /images/workplace-ninjas-india-2026.jpg
slug: workplace-ninjas-india-2026
---

On **November 27-28, 2026**, the Workplace Ninja community came to India for the first time with **Workplace Ninjas India 2026** in New Delhi. I was invited to speak in the **AI, Copilot & Automation** track, and it was a privilege to be part of the very first edition of what is already becoming a flagship event for the Microsoft Modern Workplace community in India.

![With fellow community members at the Workplace Ninjas India backdrop](../../assets/blog/workplace-ninjas-india-2026/01-team-at-ninja-backdrop.jpg)

## About Workplace Ninjas India

Workplace Ninjas is a global, vendor-neutral and community-driven conference series for people who run the modern workplace: Intune and endpoint management, Windows 365, security and Zero Trust, and now increasingly AI, Copilot and automation.

The India edition brought together **160+ IT professionals, architects and security leaders** and **30+ Microsoft MVPs** over two days. What I liked most is that the audience is practical. These are the people who actually have to deploy, manage and secure what the rest of us build, and they ask hard questions.

## My session: I Was Building AI Agents the Wrong Way. Secure AI Starts with MCP.

### How I used to build agents

When I started building AI agents, I did what most people do: I wired tools straight into the prompt. Need the agent to read a ticket? Write a function, describe it in the prompt and let the model call it. Need it to update a record? Add another one.

It works. For a demo it works really well. The problems show up when you have to run it for real:

- **Every tool is a one-off.** Each integration has its own shape, its own auth and its own error handling.
- **Access is all or nothing.** The agent often runs with whatever credentials the app has, so it can do far more than it needs to.
- **It is hard to see what happened.** When the agent does something unexpected, it is not easy to answer "which tool did it call, with what, and who allowed it?"
- **Security is bolted on at the end.** And for an audience of IT and security pros, that is exactly the wrong way round.

### What MCP changes

The **Model Context Protocol (MCP)** gives agents a standard way to discover and use tools and data. Instead of hand-wiring every capability into the agent, you expose tools through an MCP server, and any MCP-capable agent or client can use them through the same interface.

For security, that standard interface is the important part. It gives you a **clear boundary between the model and the systems it touches**:

1. **Least privilege by design.** The MCP server decides which tools exist and what they can do. The agent can only use what the server exposes, so you can keep each server small and focused.
2. **One place to enforce policy.** Authentication, authorisation, input validation and rate limits live in the server, not in prompts. The model cannot talk its way past code.
3. **Auditable tool use.** Every tool call goes through the same path, so it is much easier to log who called what, with which arguments, and what came back.
4. **Reuse instead of re-implementation.** Once a tool is behind MCP, every agent can use the same secure version of it, rather than each team writing their own.

### The live demo

Most of the session was a live demo in VS Code. I built a small Python MCP server that exposes project tools, such as getting the current engineering status of a project, and connected it to an agent step by step.

![Presenting the live MCP demo at Workplace Ninjas India 2026](../../assets/blog/workplace-ninjas-india-2026/02-presenting-mcp-demo.jpg)

Along the way I showed:

- How a tool is defined with a decorator and a clear description, so the agent knows **when** to use it.
- How to keep tools narrow: return exactly what is needed, nothing more.
- How the agent picks up a new capability as soon as it is added to the server, without changing the agent itself.
- Where the security checks belong, and why they should never depend on the model behaving well.

## Key takeaways for IT pros and security leaders

- **Treat agents like any other workload.** They need identity, least privilege, logging and review, just like apps and users.
- **Put the boundary in code, not in the prompt.** Prompts guide behaviour; servers enforce rules.
- **Standardise tool access.** MCP gives you one place to secure, monitor and reuse capabilities across agents.
- **Start small.** One focused MCP server with a couple of well-designed tools teaches you more than a big platform rollout.

## The community

As with every Workplace Ninjas event, the people were the best part. It was great to share the stage with speakers and MVPs from India and around the world, and to spend time in the hallway talking with attendees about what they are actually trying to automate and secure.

![Speakers and MVPs on stage at Workplace Ninjas India 2026](../../assets/blog/workplace-ninjas-india-2026/03-speakers-on-stage.jpg)

![With the community at Workplace Ninjas India 2026](../../assets/blog/workplace-ninjas-india-2026/04-with-the-community.jpg)

## Thank you

A huge thank you to the organisers of **Workplace Ninjas India** for bringing this community to India and for putting together such a strong first edition, to the sponsors who made it possible, and to everyone who came to my session and asked such good questions.

You can find more photos and the official listing on my [Workplace Ninjas India 2026 event page](/events/workplace-ninjas-india-2026). If you would like me to bring this session to your event or team, [get in touch](/contact).
