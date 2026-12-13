---
title: Hardening a Public LLM Endpoint on a $5-a-Day Budget
slug: hardening-a-public-llm-api
date: 2026-12-12
summary: An unauthenticated LLM API is an abuse surface for cost, injection and hallucination all at once. These are the layered controls I shipped on a live security Q&A service, and the limits I chose to document instead of hide.
category: Security Engineering
featured: true
readingTime: 5 min
tags:
  - AI Security
  - API Security
  - Abuse Prevention
---
# The problem
My [Vulnerability Advisory](https://github.com/perugoal2/Vulnerability-Advisory-Project) service is public and unauthenticated, so anyone can POST a question to it. That makes it a target in three ways: someone can run up my model bill, someone can try to steer the model, and the model can confidently cite an advisory that doesn't exist.

## Order controls by cost
Each request passes through checks in order of how cheap they are:

1. **Per-IP rate limit.** In memory, no DB round-trip, so it runs first and returns `429` when exceeded.
2. **Exact-match cache.** A repeat question costs $0 and is served even on a day the budget is spent.
3. **Hard daily spend cap.** Spend is computed from the cost already logged per query, so there is no second counter to drift. When the cap is hit, the API returns a clear "daily limit reached" message, not a `500`.
4. **Prompt-level defences.** The question is wrapped in delimiters and treated as data, and off-topic requests are refused.

## Validate output with code, not hope
The strongest control sits *after* the model. Answers must match a Pydantic schema, and every cited advisory ID must come from the set that was actually retrieved. A hallucinated citation is rejected deterministically. That's the difference between a guarantee and a request.

## Be honest about the weak layers
Prompt defences depend on the model, so I label them that way. The rate limiter is per-process and resets on restart. That's fine for one instance, but it's the first thing to move to a shared store or an API gateway before scaling. Writing these limits down is part of the control: the next engineer knows where the real boundary is.

## Takeaway
For any public LLM feature, I ask three questions. Who pays when it's abused? What stops the input from becoming instructions? What checks the output before a user trusts it? If an answer is "the prompt", there's more work to do.
