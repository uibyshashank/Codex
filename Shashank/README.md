# Feedback Tidy

A small, local-first web app for organizing design feedback. Paste one comment per line, optionally prefix a reviewer name with `Name:`, and group comments that share similar wording. Suggested summaries are editable, reviewer labels and original comments remain visible, and anything that does not match confidently stays in its own group.

## Run it

Open `index.html` in a browser. No build step, account, API key, or server is required. Feedback is processed in the browser and is not sent to a service.

## Grouping approach

Feedback Tidy normalizes words, applies a small set of explicit vocabulary matches (such as “CTA” and “button”), then compares comments with token overlap. A comment joins a group only when it clears a conservative similarity threshold against at least one comment in that group. Otherwise, it remains a one-comment group. Check the original notes before using any suggested summary.

## UiPath Maestro workflow

The workspace also contains a runnable UiPath Maestro Flow in [Shashank](Shashank/README.md). It accepts CSV exported from a spreadsheet, groups related feedback, and asks for a human review before returning the grouped CSV. Sample input and a review output are in `Shashank/data/`.
