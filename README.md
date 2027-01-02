# SVXVS HACK 2027

24-hour online student hackathon website. Static HTML, CSS and JavaScript; no build step.

Live: https://sahilberwer.github.io/svxvs-hack-2027/

## Edit
All settings are in `CONFIG` at the top of `script.js`. Set `ideaSubmissionUrl` when the form is ready,
`scheduleConfirmed: true` to start the countdown, and `registrationStatus: "closed"` to close registration.
Timeline text, dates and default links are also written in `index.html`, so update both if they change.

## Deploy (PowerShell)
```powershell
cd D:\svxvs-hack-2027
git add index.html style.css script.js favicon.svg README.md
git commit -m "Redesign SVXVS HACK 2027 website"
git push
```

## Organizer decisions pending
- Confirm dates, deadline times, opening ceremony, judging and results times
- Idea submission form
- Approve rules, intellectual property, AI policy and judging rubric
- Certificate criteria
