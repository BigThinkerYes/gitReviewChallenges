# gitReviewChallenges
building out features with git

Persistence: Your tasks are saved directly into the browser's storage (localStorage). They stay right there even if you close down the browser or refresh.

Interactive States: Clicking the text of a task instantly toggles it between active and strikethrough/completed styles.

State-Driven Architecture: Instead of grabbing and writing raw HTML strings directly into the DOM on every tiny change, the JavaScript acts as a clean source of truth (tasks array) that maps perfectly to what displays on the screen.



git branch first-session — Creates a brand-new branch with that name.

git checkout first-session — Immediately switches your working directory over to it.

If you are running a recent version of Git, you can also use the newer, more explicit command:

Bash
git switch -c first-session
(The -c stands for "create", making it the direct equivalent of checkout -b).


git config --global --add safe.directory location:/git_crash_course/project name

Author identity unknown

*** Please tell me who you are.

Run

  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"

to set your account's default identity.
Omit --global to set the identity only in this repository