Feedback Tidy

Feedback Tidy helps UI/UX designers make sense of comments from design reviews and usability sessions. It groups comments that describe the same issue, while keeping the original wording and reviewer names visible.

## Why I built it

Design feedback often arrives from several people and can be repetitive or scattered. Sorting through it by hand takes time. Feedback Tidy brings similar comments together so designers can spot recurring issues and decide what to work on.

## How it works

The UiPath workflow takes plain-text feedback. It groups comments that appear to describe the same issue and creates a suggested summary for each group.

The workflow keeps the original comments and reviewer names with each group. Different comments stay separate. A person can review the result before sharing it or using it to plan design work.

## Input format

Write one reviewer and comment per paragraph, with a blank line between comments:

    Ava: The checkout button is difficult to find.

    Noah: I cannot find where to complete checkout.

    Mia: The confirmation screen text is too small.

## Example result

**Make the checkout action easier to find**
- Reviewers: Ava, Noah
- Comments: 2
- Original comments:
  - The checkout button is difficult to find.
  - I cannot find where to complete checkout.

**Review this individual comment**
- Reviewer: Mia
- Comments: 1
- Original comment:
  - The confirmation screen text is too small.

## Using it

1. Enter feedback in the format above.
2. Run the `groupFeedback` workflow in UiPath.
3. Review the suggested groups and original comments.
4. Use the reviewed output to guide a design discussion or plan follow-up work.

## Human review

The summaries are suggestions. Designers should check that comments have been grouped correctly and decide what action to take. The workflow does not make design decisions or share feedback on its own.
