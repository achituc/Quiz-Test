# The Brussels Times Weekly Quiz

A quiz page that WordPress posts show inside a frame. Each week's questions live in their own text file, so every article keeps showing its own quiz.

## Files
- `index.html`: the quiz itself. You never need to edit this.
- `quizzes/`: one text file per week, named after the week, for example `2026-11-23.txt`.
- `wordpress-embed.txt`: the line of code to paste into a WordPress post.

## One-time setup on GitHub
1. Create a **public** repository, for example `weekly-quiz`, and upload `index.html` and the `quizzes` folder (drag the folder in).
2. Go to **Settings**, then **Pages**. Set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and save.
3. After a minute or two GitHub shows your address, such as `https://YOUR-USERNAME.github.io/weekly-quiz/`.

## Each week
1. On GitHub, open the `quizzes` folder, click **Add file**, then **Create new file**.
2. Name it `quizzes/2026-12-07.txt` (use the week's start date). Copy the text of last week's file into it and replace the questions and the `WEEK:` line. Click **Commit changes**.
3. In the new WordPress post, add a **Custom HTML** block with the code from `wordpress-embed.txt`, replacing `YOUR-USERNAME` (in two places), `YOUR-REPOSITORY-NAME` and the date at the end (`?quiz=2026-12-07`) so it matches the new file. The small script in that code makes the frame grow and shrink to fit each question, so nothing is cut off.

Old articles keep pointing at their own file, so their quizzes never change.

## Things to know
- File names can only use letters, numbers, hyphens and underscores.
- Anyone can read the files in a public repository, including answers, and next week's file would be visible if you add it early. Create it shortly before publishing.
- If a line has the wrong format, the quiz skips it and shows a warning.
- The quiz only loads from the GitHub Pages address, not by double-clicking `index.html`.
