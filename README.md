# The Brussels Times Weekly Quiz

A small quiz page that WordPress posts can show inside a frame. The questions live in one text file, so updating the quiz each week means editing that file on GitHub, and nothing in WordPress changes.

## Files
- `index.html`: the quiz itself. You never need to edit this.
- `questions.txt`: this week's questions. This is the only file you edit each week.
- `wordpress-embed.txt`: the single line of code to paste into a WordPress post (once).

## One-time setup on GitHub
1. Sign in to GitHub and click **New repository**. Name it, for example, `weekly-quiz`. Choose **Public** (GitHub Pages needs a public repository on free plans). Click **Create repository**.
2. Click **uploading an existing file**, drag in `index.html` and `questions.txt` (not this README), and click **Commit changes**.
3. Go to **Settings**, then **Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, and click **Save**.
4. Wait a minute or two. GitHub then shows your quiz address at the top of the Pages screen, in the form `https://YOUR-USERNAME.github.io/weekly-quiz/`. Open it to check that the quiz works.

## One-time setup in WordPress
1. Open `wordpress-embed.txt` and replace `YOUR-USERNAME` and `YOUR-REPOSITORY-NAME` with your own details, so it matches the address from step 4.
2. In a post, add a **Custom HTML** block and paste that one line in.
3. Preview the post.

## Each week
1. On GitHub, open `questions.txt` and click the pencil icon (Edit).
2. Change the questions and the `WEEK:` line, following the format shown at the top of the file.
3. Click **Commit changes**. The quiz updates within a minute or two, in every post that shows it.

## Things to know
- Anyone can read `questions.txt` on a public repository, including the answers. Edit it shortly before publishing, and don't leave next week's questions in the repository.
- If a line has the wrong format, the quiz skips it and shows a warning, so check the quiz after each edit.
- The quiz only loads from the GitHub Pages address, not by double-clicking `index.html` on your computer.
- All posts that embed the quiz show the same questions at the same time, so an old article will show the new week's quiz. If you need old quizzes to stay unchanged, copy the files into a new folder or repository for each week.
