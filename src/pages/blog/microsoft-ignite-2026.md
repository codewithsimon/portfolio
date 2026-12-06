---
layout: ../../layouts/BlogPost.astro
title: "Microsoft Ignite 2026: A 328-Person Agent Lab, Two Lightning Talks and a Community Booth"
date: Nov 22, 2026
category: Event
tags: ["Speaking", "AI Agents", "Microsoft"]
excerpt: My week at Microsoft Ignite 2026 in San Francisco, co-leading the hands-on lab "Building multi-agent systems. Lost in San Francisco" for 328 people, giving two lightning talks, and doing booth duty at the Find Your Community booth.
imageUrl: /images/microsoft-ignite-2026.jpg
slug: microsoft-ignite-2026
---

Microsoft Ignite is the event where Microsoft lays out its roadmap for AI and the cloud for the year ahead. In November 2026 it came back to the Moscone Center in San Francisco, and this year I was not just in the audience. Over four days I co-led a hands-on lab, gave two lightning talks and spent time at the community booth. It was easily one of the busiest and most rewarding weeks I have had at a conference.

This post is my write-up of that week: what we built, what I talked about, what I learned, and a few photos from along the way.

![The lab room at Microsoft Ignite 2026, full of attendees building agents](../../assets/blog/microsoft-ignite-2026/01-workshop-room.jpg)

## At a glance

| Session | Format | Code |
| --- | --- | --- |
| Building multi-agent systems. Lost in San Francisco | Hands-on Lab | LAB667 |
| Running a Global AI Chapter | Lightning Talk | LTG1434 |
| From Blog to Workshop | Lightning Talk | LTG1435 |
| Find Your Community | Booth Duty | - |

## The lab: Building multi-agent systems. Lost in San Francisco

The main event for me was the hands-on lab **"Building multi-agent systems. Lost in San Francisco" (LAB667)**. I delivered it together with **Henk Boelman, Anthony Bartolo, Kasam Shaikh, Mei Lin and Roelant Dieben**, and on Wednesday, November 18, **328 people** joined us in Room 3011.

### The story

Most AI labs start with "here is an API, call it". We wanted something more fun, so the lab has a story. You are lost in San Francisco, you have a deadline to make it to Ignite, and the only way out is to code an AI agent that can get you there.

That framing does a lot of work. Every step of the lab is a problem the agent has to solve: figuring out where you are, deciding what to do next, calling the right tools, and adapting when something changes. Attendees are not just following steps; they are trying to get somewhere, and that makes the concepts stick.

### What attendees built

Step by step, attendees used the Microsoft Foundry stack to design an agent that **reasons, acts and adapts in real time**:

- **Foundry Agent Service** to host and run the agent, so you can focus on behaviour instead of infrastructure.
- **Foundry IQ** to ground the agent in knowledge, so its answers are based on real data rather than guesses.
- **Foundry Tools** to give the agent actions it can take in the world.
- **MCP (Model Context Protocol)** tools, so the agent can discover and use external tools through one standard interface instead of a pile of custom integrations.

By the end, attendees had moved from a single agent to the building blocks of a **multi-agent system**: agents with clear responsibilities, the right tools for their job, and an orchestration pattern that lets them work together. The goal was for everyone to leave with hands-on experience they could take straight back to work, not just slides.

![The team who delivered the lab](../../assets/blog/microsoft-ignite-2026/01b-workshop-team.jpg)

### What it is like to run a lab for 328 people

A lab this size is a very different thing from a talk. The content matters, but what really makes or breaks the session is how fast you can unblock people. A few things I took away:

1. **Most of the work happens at the desks.** We spent the bulk of the session walking the room, looking over shoulders and helping people get their agents working. One stuck attendee is a small problem; twenty stuck attendees on the same step is a signal to pause and explain it to the whole room.
2. **A team of proctors is a superpower.** Running it with five other experienced presenters meant that no hand stayed up for long. Everyone covered a section of the room, and we shared what we were seeing so we could spot common problems early.
3. **Story beats checklists.** Because the lab had a clear goal (get to Ignite!), people kept going when it got hard.
4. **MCP lands best when people feel the pain first.** Once attendees had wired a tool by hand, the value of a standard protocol for tools was obvious.

![Helping an attendee get their agent working](../../assets/blog/microsoft-ignite-2026/02-helping-attendee.jpg)

![More debugging at the desks](../../assets/blog/microsoft-ignite-2026/03-helping-attendee-2.jpg)

![The room sign for the lab in Room 3011](../../assets/blog/microsoft-ignite-2026/04-room-3011-sign.jpg)

If you missed it, we also made a short video about the lab:

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;margin:2rem 0">
  <iframe src="https://www.youtube.com/embed/XT3N0W30bso" title="We Built AI Agents to Escape San Francisco | Microsoft Ignite" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

## Lightning talk: Running a Global AI Chapter (LTG1434)

My first lightning talk was about something very close to my heart: the **Global AI Community**. In a short slot on the Agent Platform stage, I shared lessons from helping lead a community with chapters on every continent:

- **Scale programming without making it rigid.** We give chapters a shared playbook and ready-made content, but chapter leads pick what fits their city. A format that works in one place may not work in another, and that is fine.
- **Support the people, not just the events.** Chapter leads are volunteers. The most important thing a global community can do is make their lives easier: templates, speakers, sponsors and a network of other leads they can learn from.
- **Design for inclusion across very different regions.** Time zones, languages, budgets and local tech scenes all vary. An inclusive global community is one where a small chapter in a new city gets the same support as a large one in a tech hub.

![Presenting "Running a Global AI Chapter" on the Microsoft stage](../../assets/blog/microsoft-ignite-2026/05-lightning-talk-global-ai-chapter.jpg)

## Lightning talk: From Blog to Workshop (LTG1435)

My second lightning talk, on Friday, was aimed at MVPs and community creators. The idea is simple: **one strong idea can become many pieces of content**, each reaching a different audience.

The flow I shared looks like this:

1. **Start with a blog post.** Writing forces you to get the idea clear and gives you something to link to.
2. **Turn it into a talk.** Pick the one story in the post that works on stage, and add a demo.
3. **Grow it into a workshop.** Take the demo and turn it into steps that people can follow themselves.
4. **Package it as community resources.** Repos, slides and short videos let other people deliver it in their own communities.

The lab we ran at Ignite is a good example: it started as a scenario, became a demo, and grew into a workshop that 328 people built on the same day.

![Presenting Global AI Community learning content](../../assets/blog/microsoft-ignite-2026/06-presenting-global-ai-learn.jpg)

## Booth duty: Find Your Community

Between sessions I did booth duty at the **Find Your Community** booth. The booth had a big Community Finder screen with a globe showing hundreds of communities across dozens of countries, and our job was simple: help attendees find a local tech community and get involved.

I love this kind of conversation. Many people come to Ignite on their own and go back to a city where they don't know anyone else working on the same things. Showing them that there is a group meeting near them, and that they can show up, speak or even start a chapter, is one of the most useful things you can do at a conference.

![At the Find Your Community booth](../../assets/blog/microsoft-ignite-2026/07-community-booth.jpg)

## My key takeaways from Ignite 2026

- **Agents are now the default way to talk about AI.** Almost every conversation I had was about building, grounding, evaluating or securing agents, not just calling a model.
- **MCP has gone mainstream.** It came up in sessions, hallway chats and our lab. A standard way to connect agents to tools makes agents easier to build and easier to secure.
- **Hands-on learning wins.** 328 people chose to spend their session building, not just watching. People want to leave with something they have built themselves.
- **Community is the multiplier.** The content from Ignite reaches far more people when community leaders take it home and run it again locally.

I also posted a short video about my week at Ignite on LinkedIn:

<iframe src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7527497026469777408?collapsed=1" title="My Microsoft Ignite 2026 video on LinkedIn" style="width:100%;max-width:504px;height:540px;border:0;border-radius:12px;background:#fff;display:block;margin:2rem auto" loading="lazy" allowfullscreen></iframe>

## Thank you

A big thank you to Henk, Anthony, Kasam, Mei and Roelant for an amazing lab, to the Microsoft team behind Ignite for having us, and to every one of the 328 people who came to build agents with us. If you were in the room, I would love to see what you built next.

You can find more photos and the official session listings on my [Microsoft Ignite 2026 event page](/events/microsoft-ignite-2026). And if you would like to run this kind of lab in your own community, [get in touch](/contact).
