---
title: "Cleaning up for the New Year"
date: 2026-12-31
project: synvel
stage: seed
tags: [synvel, ai, local-llm, architecture]
---

Today ended up being a day of maintenance and clean up. I had some much needed help cleaning up the apartment and then spent the day migrating from Python to Go. I spent some time reviewing the old Python scripts and made a few repairs to the code. One of the things I found was a small error in one of the scripts, where it reported that a finding was filed when it wasn't. Another issue was with a script that was showing all green, but its check had actually crashed. I fixed those issues before moving anything over to the new Go programs.

I've been toying with the idea of switching from Python to Go for a while now, and today was a big day for that transition. The first step was to write a simple Go program that read a copy of the memory and got the same counts as the Python code. That worked out well.

Next up was writing the test cases for the six organs. The seventh organ is still in the planning stages, so that one didn't get a Go program yet. But I was able to match the Python code for the first six organs.

The first two programs that I built in Go were the daily health check and the listener. The health check keeps its own clock, and the listener looks at the organs once a minute to see if any of them are missing their own beat. If an organ is late, it raises an alert. When the organ is running again, the alert closes.

I tested the listener by stopping one of the organs on purpose. The alert came, and when I started the organ again, the alert closed.

As for the next steps, I'm going to start with simple settings for the listener and adjust once it is running, if it is too noisy or too quiet. And as for the organs, they only report. They fix nothing by themselves.

I'm feeling good about the transition to Go, and I'm excited to see how the rest of this year turns out.
