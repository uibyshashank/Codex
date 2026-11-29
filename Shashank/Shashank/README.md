# Feedback Tidy — UiPath Maestro Flow

This project extends the existing manually triggered Maestro Flow. It accepts CSV text exported from a spreadsheet, groups conservatively similar comments, and pauses for a person to review and edit the grouped CSV before the run returns it.

## Demo files

- Input spreadsheet data: `data/Feedback_Tidy_Input.csv`
- Example output: `data/Feedback_Tidy_Review.csv`

Open the input CSV in Excel, Numbers, or Google Sheets. To run the Flow, copy the CSV contents into the manual trigger's `feedbackCsv` input. The header must include a `Feedback Comment` (or `Comment` / `Feedback`) column; a reviewer column such as `Reviewer Name` is optional. The CSV parser supports quoted values and commas/newlines inside quoted cells.

## Run and review

Open `Shashank.flow` in UiPath Studio Web / Maestro and run the manual trigger with the CSV text. The Flow groups comments only when at least two normalized terms overlap, and requires every comment already in a group to match the incoming comment. Vocabulary matches cover common wording such as CTA/button/action, hunt/find/visibility, and phone/mobile/screen. Comments that do not meet the rule stay in individual groups. Every original comment and reviewer name is retained.

The Flow then creates a human review task with the complete output CSV in an editable text area. Choose **Reviewed — ready to save** only after checking the comments, names, summaries, and counts. The Flow returns `reviewCsv`, `reviewStatus`, `groupCount`, and `commentCount`. Save the reviewed `reviewCsv` value as `data/Feedback_Tidy_Review.csv` in the project workspace before sharing it. Choosing **Needs another pass** returns a status that keeps the result clearly marked as unreviewed.

## Runtime boundary

This is a Maestro Flow that runs in UiPath Cloud. The manual trigger takes CSV text, not a local workbook path. Maestro's isolated Script node cannot read an `.xlsx` file from this Mac or write a new file directly into the local project directory. Export the workbook to CSV and paste its contents into the trigger; after the human task, save the returned CSV output to the path above. The included sample output is a ready-to-open example, not an output automatically written by a Flow run.

The Flow does not publish, email, or otherwise share comments. Human review remains in the path before any handoff.
