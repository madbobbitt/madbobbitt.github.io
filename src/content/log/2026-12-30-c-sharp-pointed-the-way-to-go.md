---
title: "C# pointed the way to Go"
date: 2026-12-30
project: synvel
stage: seed
tags: [synvel, ai, local-llm, architecture]
---

So after deciding to go back to the basics, today I had a chance to revisit the question of which language to use for the organs. The goal was to find something flexible and easy to maintain. I considered C, C++, and C#.

After a discussion with Fable; C# came out on top. It manages memory for you, has text handling built in, and runs on Windows, Linux, and Mac. C, on the other hand, requires manual memory management and text handling, which is where many C programs go wrong. C++ is a powerful language that can do everything, but it is also the hardest of the three to read and keep up.

As a side note, Go was already installed on my PC (my mother had sent me an article that AI devs had been switching to that language), and it says it will run anywhere the same way and there won't be libraries to keep up to date on new releases. Going back to dll hell is one thing that made C# unattractive. Go has its own strengths and weaknesses. It's a small language that rarely changes, which is great for maintainability. But it also has a small footprint and was designed for small programs that run in the background, which is exactly what the organs are.

**Go for Maintainability**

After reading the pros and cons, I decided to go with Go. I will always choose what will be the easiest to maintain, its almost a no brainer. Plus, it's a great opportunity to learn a new language.

**Organ Design**

Once I was good with the decision on choosing Go, I went back to the organ design. Each organ will be its own program that never exits, keeping its own clock. Each beat will write a short pulse with a pain number. A small listener with a threshold will read the pulses, and a missing pulse will count as pain, because a dead organ cannot report.

I've also decided to move the internal security scan to its own organ, it will perform an internal security audit and feed back up to the higher reasoning levels. It will send up counts and locations, but never the text it finds.

**First Steps**

My plan is to write a throwaway Go program that reads a copy of the memory and gets the same counts as the current code. Then I'll freeze today's behaviour as test cases. After that, I'll create a one-page spec sheet per organ before its code.

My first organ will be the daily health check, which will run beside the old task until the two match.
