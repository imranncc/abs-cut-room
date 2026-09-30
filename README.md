# ABS Cut Room

Review a fictional application from both sides. A reviewer can rank activities, suggest a new category, leave comments and edit sample essays. The applicant can compare those suggestions in a single inbox.

## Run locally

Use Node.js 22.13 or newer. The demo has no external runtime dependencies.

~~~sh
npm test
npm run preview
~~~

Open [the practice review](http://127.0.0.1:4173/). Use a sample alias such as Blue. All aliases in the same browser profile share the practice inbox. Use fictional content only.

1. Open a review and move the puzzle club to another category.
2. Comment on an activity. Switch to essays and edit the sample response.
3. Wait for the save indicator, then open [the inbox](http://127.0.0.1:4173/owner.html). Check the new category, comment and essay draft.
4. Return as Green to try a separate review. Clear sample feedback in the inbox when finished.

## How it works

The practice pages load six fictional entries and two original sample essays. The school labels illustrate different review formats. The prompts and limits are examples. Drafts stay in local browser storage. Clearing feedback removes only this demo’s records.

The worker and invitation client are retained as separate source examples. Tests use in-memory SQLite, generated test keys and mocked requests. The local server excludes the invitation client, private configuration and encrypted application files. No hosted service or account is required. The demo is unsuitable for personal records.
