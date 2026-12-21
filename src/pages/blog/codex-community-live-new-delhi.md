---
layout: ../../layouts/BlogPost.astro
title: "Codex Community LIVE in New Delhi: A View from the Audience"
date: Dec 21, 2026
category: Event
tags: ["Codex", "Community", "AI Agents"]
excerpt: A Saturday in Delhi with the Codex community, from a live voice demo to the question of how Indian AI startups win customers abroad.
imageUrl: /images/codex-community-live-new-delhi.jpg
slug: codex-community-live-new-delhi
---

In November, I was walking between desks at [Microsoft Ignite in San Francisco](/events/microsoft-ignite-2026/), helping 328 people work through a multi-agent lab with my co-presenters. A month later, I was back in Delhi, sitting on the other side of the microphone.

On **Saturday, 19 December 2026**, I joined [Codex Community LIVE: New Delhi](https://luma.com/codexlivedel) at the Pullman in Aerocity. The organisers gave an OpenAI voice demo an hour and 35 minutes, then put a panel about selling Indian AI products globally right after it. Those two sessions make an interesting pair. Imagine getting a voice assistant working on stage in Delhi. What would it take for a customer in another country to trust it with their bookings on Monday morning?

![Three hosts on stage under the OpenAI Codex Meetup Delhi sign, with colourful plush toys at their feet](../../assets/blog/codex-community-live-new-delhi/welcome.jpg)

## The afternoon and evening at a glance

Here's the [published agenda](https://luma.com/codexlivedel), in Delhi time. I've added some reading and a worked example below for anyone who wants to try building something after the event.

- **2:00–3:00 pm:** Check-in and coffee.
- **3:00–3:10 pm:** Welcome keynote with Nikhil Shukla, Parampreet Singh and Shivay Lamba.
- **3:10–4:45 pm:** OpenAI voice demo with MV Karan and Jerry Thomas.
- **4:45–5:20 pm:** *Bridging Engineering and Capital: How Indian AI Reaches Global Markets*, a panel and audience Q&A moderated by Shivay Lamba.
- **5:30–6:00 pm:** Startup showcases.
- **6:00–6:30 pm:** Fireside discussion with Ansh Mehra and Harkirat Singh, moderated by Nikhil Shukla and Parampreet Singh.
- **6:30–7:00 pm:** Community showcases by ambassadors.
- **7:00–8:00 pm:** Networking and snacks.

## When should a voice agent wait?

![A presenter gestures to the audience during the OpenAI demo](../../assets/blog/codex-community-live-new-delhi/demo.jpg)

Here's a small experiment I'd run with a voice agent for a community event. Call it and say, *“Can you move my Wednesday workshop booking to Friday…”* Pause for a second. Then finish with *“…actually, Friday is when I fly out. Make it Thursday.”*

If the assistant starts reading out Friday's sessions halfway through, that's annoying. If it gives your Wednesday seat to someone on the waitlist before you've confirmed a new date, you've got a much bigger problem. The first mistake is about knowing when to speak. The second is about knowing when you have permission to act.

OpenAI's [guide to voice activity detection](https://developers.openai.com/api/docs/guides/realtime-vad) explains two ways to tackle the first problem. A silence detector listens for a gap in the audio. A semantic detector also considers whether the words sound like a complete thought. Try ending a sentence with “Friday at, um…” and you'll see why a fixed pause can be a poor signal.

For the second problem, I'd separate looking up availability from changing a booking. Let the agent check both days while you talk. Have it read back the final date, time and venue, then wait for confirmation before it changes anything. In a test, I'd check the booking record afterwards. A cheerful “You're all set!” tells me very little about which seat I actually have.

![An attendee in a red jacket takes the microphone among the seated audience](../../assets/blog/codex-community-live-new-delhi/audience-question.jpg)

## What changes when the caller switches languages?

In Delhi, the request might sound like *“Wednesday wala session Thursday ko shift kar do”* (move the Wednesday session to Thursday). A useful test is whether the assistant gets the direction of the change right, even when the two day names are in English and the rest of the sentence is in Hindi.

The [IndicVoices research paper](https://arxiv.org/abs/2403.01926) gives a sense of how much variety there is to account for. The researchers collected 7,348 hours of audio from 16,237 speakers across 145 Indian districts and 22 languages. Only **9%** of the audio was read aloud. The rest was spontaneous speech or conversation.

That's a good reason to put the script away when testing. Give five people the same booking problem and let them explain it in their own words. Count how many get the right seat, how often they have to repeat themselves and whether anyone loses their original booking by mistake.

## Where Codex fits in

![The audience watches the Codex Cloud environment setup screen on stage](../../assets/blog/codex-community-live-new-delhi/codex-cloud.jpg)

One of the screens on stage showed the setup for a Codex Cloud environment. For the booking example, I'd start with a small task that someone else could review in a few minutes: **write a failing test for the Friday-to-Thursday correction**.

I'd give Codex a fake calendar with one Thursday seat left, a sample conversation and a rule: before the caller confirms, the calendar must stay exactly as it was. Then I'd ask it to run the test and show me where the first unexpected change happened.

That rule is worth keeping in the project. OpenAI's [guide to AGENTS.md](https://developers.openai.com/codex/guides/agents-md/) explains how Codex reads repository instructions before starting work. Put the test command and the location of the fake calendar there. The next person working on cancellations can start with the same setup.

## How does an Indian AI product win its first customer abroad?

![Shivay Lamba moderates the engineering and capital panel beneath a slide introducing the panellists](../../assets/blog/codex-community-live-new-delhi/panel.jpg)

The panel slide in the photo lists **Rajan Luthra, Divyashish Jindal, Dr. Tanya S, Joy Banerjee and Jerry Thomas**, with **Shivay Lamba** moderating. The question in the title, *How Indian AI Reaches Global Markets*, is one you can make very specific for a small team.

Suppose an events company in London agrees to try the booking assistant. A Delhi attendee asks for “the six o'clock session” while looking at an agenda displayed in Indian time. The organiser sees the same session in British time. Which six o'clock does the agent repeat back? Who picks up the call if it can't tell?

Paul Graham's essay [Do Things That Don't Scale](https://paulgraham.com/ds.html) makes a case for founders recruiting early users themselves. For this pilot, I'd take that a step further and sit with the organiser during registration. Watch which calls they take back from the assistant. Ask what went wrong. If they spend the evening fixing time zones, that's a pretty clear answer about what to build next.

## The people behind the demos

![A presenter speaks beside a laptop during the evening showcases](../../assets/blog/codex-community-live-new-delhi/showcase.jpg)

The organisers gave startups and community ambassadors half an hour each, with **Ansh Mehra and Harkirat Singh** in conversation between the two blocks. It's a format I'd borrow for a community evening. A founder can show what a customer pays for. An ambassador can show how someone in the audience could build a small version at home.

![Four participants in the fireside discussion on the Codex Meetup Delhi stage](../../assets/blog/codex-community-live-new-delhi/fireside.jpg)

For a demo like the booking assistant, I'd give the microphone to someone in the room and let them change their mind halfway through a request. Then put the calendar on the big screen. Everyone can see whether the right thing happened, even if they've never written a line of code.

![The Delhi Codex community gathers for a group photo in front of the stage](../../assets/blog/codex-community-live-new-delhi/community.jpg)

Thanks to **Nikhil, Parampreet and Shivay** for bringing everyone together in Delhi. If you'd like to join a build night or bring a question of your own to a meetup, check the [Codex Community Events calendar](https://luma.com/codex-community).
