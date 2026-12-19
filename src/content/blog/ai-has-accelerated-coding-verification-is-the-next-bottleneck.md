---
title: "AI Has Accelerated Coding. Verification Is the Next Bottleneck."
date: "2026-12-07T12:00:00.000Z"
kind: post
draft: false
path: "/posts/ai-has-accelerated-coding-verification-is-the-next-bottleneck/"
category: "Agentic Ai"
tags:
  - "Agentic Ai"
  - "Ai Coding Assistant"
  - "Applied Ai"
  - "Llm"
description: "Writing software has traditionally been expensive and time consuming. AI is changing that. But determining whether software is correct may prove to be a harder problem to scale."
---

Writing software has traditionally been expensive and time consuming. AI is changing that. But determining whether software is correct may prove to be a harder problem to scale.

![AI Has Accelerated Coding. Verification Is the Next Bottleneck.](/images/blog/ai-has-accelerated-coding-verification-is-the-next-bottleneck/cover.jpg)

Consider something as ordinary as paying for an online purchase. You click the payment button, receive an error message and try again. What if the bank had already processed the first transaction? Should the system attempt another payment or wait for confirmation?

AI coding agent can build payment system and write tests that demonstrate it works. But unless someone has considered this scenario, the software could pass every test and still charge the customer twice. The failure may have little to do with AI's coding ability. It may be because we haven't clearly defined what the software should do.

As 2026 draws to a close, AI coding agents are already interpreting requirements, designing solutions, writing software and reviewing code. Businesses are investing in these capabilities to improve productivity and reduce development costs. What concerns me is whether our ability to evaluate software is growing at the same pace as our ability to produce it.

Software engineering has always involved assumptions. What has changed is how much responsibility we now delegate to AI. When an AI agent interprets a requirement incorrectly, that interpretation can influence both the software it builds and the tests it writes. Even a second AI agent reviewing the work may overlook the problem if it operates under similar assumptions.

I distinguish between two problems: incomplete testing and incomplete understanding. Incomplete testing occurs when we know what software should do but fail to test it adequately. Incomplete understanding occurs when we have not established what the software should do in the first place. The second problem is arguably more difficult to solve.

A 2023 research study called [EvalPlus](https://arxiv.org/abs/2305.01210) found that expanding the tests used to evaluate AI-generated code exposed errors in programs previously considered correct. Better testing clearly matters. But adding more tests cannot resolve a business expectation that nobody has identified or agreed upon.

In AI engineering, evaluations play a central role in determining whether a model performs as expected. A convincing response is insufficient evidence of correctness. Now that software itself is increasingly an output of AI systems, I believe the same discipline should become more central to software engineering.

I call this evaluation-first software engineering. Before asking AI to build a solution, we should establish what we expect it to accomplish and how we will determine whether it has succeeded.

For the payment system, one expectation could be expressed in plain language: If a customer has already paid and attempts the same payment again, the system must not charge them again for same transaction.

Software engineering practices such as Behavior-Driven Development have encouraged this approach for decades. What makes it particularly relevant today is the autonomy of AI coding agents. When we delegate implementation, we need to be more deliberate about defining the expectations against which that implementation will be judged.

Instead of starting with a request to build software, we could ask AI to examine our requirements, challenge our assumptions and identify situations we have overlooked. Business stakeholders and engineers can then review these scenarios and establish the criteria against which the software will be evaluated.

Often, trying to define how we will evaluate a solution reveals how little we understand about the problem itself. I see considerable value in using AI to improve this understanding before it begins writing code.

Businesses should also maintain some independence between the process of building software and the process of accepting it. AI can help develop evaluations, but an agent should not have unrestricted authority to change the criteria simply because its implementation fails to meet them.

This does not require businesses to define every requirement upfront. Software development remains an iterative process. Requirements can and should evolve as we learn. However, changing an expectation should be a conscious decision based on new information.

The economics of software engineering also deserve closer examination. As AI reduces the cost of generating code, a greater share of the overall effort is shifting toward verification. In industry AI coding workflow are spending 70 percent of the tokens during activities such as reviewing code, investigating failures, correcting defects and validating results. In such a workflow, generating the initial solution represents a relatively small portion of the total computational effort.

A [May 2026 survey](https://metr.org/blog/2026-05-11-ai-usage-survey/) by AI research organization METR, involving 349 technical workers, offers another perspective. Respondents reported substantially greater improvements in the speed of completing work than in the value of the work delivered. These were self-reported estimates, but they raise a question that businesses should take seriously. How much of the apparent improvement in productivity translates into actual business value?

My hypothesis is that verification will become an increasingly important constraint in AI-driven software engineering. As AI accelerate testing and code review, but if the volume of software grows faster than our ability to evaluate it, businesses may accumulate unverified assumptions faster than they can resolve them.

This has implications for how companies measure engineering productivity. Lines of code, development speed and the number of features delivered are relatively easy to measure. What ultimately matters is the time, effort and cost of turning a business need into reliable software that creates value for customers.

It also has implications for the role of engineers. As AI takes on more implementation work, technical expertise remains essential. Engineers must understand the systems they build well enough to question design decisions, identify security weaknesses and recognize solutions that may create problems over time. Business leaders, meanwhile, must take responsibility for defining expectations and deciding which risks are acceptable.

Heading into 2027, I believe companies should invest as deliberately in their ability to evaluate software as they do in their ability to generate it. Well-designed, reusable evaluations for AI coding can become valuable business assets, helping organizations introduce changes faster and with greater confidence.

My concern is not that we are delegating the writing of code to AI. It is that we may gradually delegate the responsibility of understanding the problem itself.

The customer who clicks the payment button twice does not care which AI model wrote the software or how much development time the company saved. The customer simply wants to be charged once.

We can delegate the writing of code. We cannot delegate accountability for what that code does.

*Originally published on [LinkedIn](https://www.linkedin.com/pulse/ai-has-accelerated-coding-verification-next-ashok-dudhade-ov4fe/).*
