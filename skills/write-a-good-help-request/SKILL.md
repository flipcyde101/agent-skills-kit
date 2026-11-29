---
name: write-a-good-help-request
description: Structure an asynchronous diagnostic help request around one clear question, expected vs. observed behavior, and a minimal redacted example. Skip when final wording is already supplied to send.
---

# Write a Good Help Request

Prepare an asynchronous help request that lets a teammate or maintainer diagnose the issue on the first read without follow-up round-trips.

## When to Use

- Someone needs to ask a colleague, reviewer, or upstream maintainer to diagnose a problem asynchronously.
- Raw logs, long backstory, or multiple mixed questions would slow down or confuse the recipient.

Do not rewrite a message when the user has already provided final wording and only asked to send or post it.

## Steps

1. **Check for pre-approved final wording.** If the user supplied exact final text and asked to send it, preserve their wording rather than rewriting it.
2. **Isolate one specific question.** Narrow the ask to the single decision or failure blocking progress. Split unrelated questions into separate threads or notes.
3. **State expected vs. observed behavior.** Write one concise contrast showing what was expected to happen, what actually occurred (exact error message, exit code, or wrong output), relevant version/environment facts, and what was already ruled out.
4. **Build a minimal example.** Reduce the input, config, or snippet to the smallest self-contained reproduction that still demonstrates the problem.
5. **Redact sensitive data.** Strip tokens, credentials, customer data, and private machine paths from logs and examples while preserving structural hints (format, type, or placeholder labels) needed for diagnosis.

## Output Format

- **Question:** One direct, answerable question.
- **Expected vs. Observed:** Exact contrast plus key environment details and checks already run.
- **Minimal Redacted Example:** Smallest self-contained input, command, or excerpt with secrets and private paths replaced by clear placeholders.

## Quality Checks

- **Source check:** Verify the quoted error, exit code, and environment facts match the observed failure without paraphrasing away key details.
- **Redaction check:** Scan every line of the draft and example to confirm no secrets, tokens, emails, or private filesystem paths remain.
- **Readback check:** Confirm a recipient unfamiliar with the local context has one clear question and enough facts to respond without asking basic clarifying questions.
