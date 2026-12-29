---
title: "Back to the Basic(s)"
date: 2026-12-29
project: synvel
stage: seed
tags: [synvel, ai, local-llm, architecture]
---

My stepfather gave me another bite of inspiration. He was mentioning the latest bit of info he saw. We had a discussion about the resurgence of C and C++ for people working with AI. He mentioned that because these languages compile down to machine code, they're being used to run AI models on lower end machines. A spark of inspiration: could Basic or C do the Synvel work locally?

My initial thought was that Basic could get us closer to machine code, and AI can read machine code, so why use a compiler? Once I got back home though, I learned that a compiler costs almost nothing, only once. It's the language itself that doesn't fix the hardware limit. The models already run on compiled code.

This got me thinking about the organs and how they need to run in the same way every time to keep errors down. Each organ will get its own AI monitor, which will read the organ's output and only send signals up. The monitor can't change anything, just observe and report.

How to handle false alarms? A human body gets aches and pains, the nervous system gets it wrong sometimes. The whole organism works out which ones matter and which can be ignored. I thought about implementing a system where 3 bad signals puts an organ in false alarm mode, still watched, because it needs a fix. 3 good signals raises trust in it.

Each organ will have its own total history and a count since its last change. This will help us keep track of which organs are trustworthy. An emergency will put Synvel in maintenance mode, where internal adjustments can be made, but nothing goes out.

But in an emergency, there needs to be a trusted connection out for help. The thought crossed my mind of the red telephone trope in movies. "This line only for emergencies". This will need to have a sense of importance so it doesn't get lost in the normal maintenance noise.

We'll be marking the signals good or bad during development, and then as Synvel takes over the marking, we'll judge her performance. For now, all of this is still just design on paper. We're waiting on new hardware to build it.
