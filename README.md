# Tutoring website

A two-page site (home + booking) that runs for free on GitHub Pages.

## 1. Put in your details
Open `config.js` and change the name, subjects, rates, FAQ, contact info and weekly hours.
Set `sample: false` when you're done so the yellow "sample details" bar disappears.

## 2. Connect Acuity Scheduling
1. In Acuity, set up your appointment types (for example "1-on-1 class, 30 min, $25",
   "1-on-1 class, 60 min, $35", group classes and packages) and your availability.
2. Go to **Scheduling Page → Link** and copy your scheduling page link
   (it looks like `https://app.acuityscheduling.com/schedule.php?owner=12345678` or `https://yourname.as.me/`).
3. Paste it into `acuityUrl` in `config.js`.

The Book page then shows your Acuity calendar. Underneath it, the backup request form
(connected to Formspree) lets students ask for times that aren't on the calendar.

## 3. Publish on GitHub Pages (free)
1. Sign in at github.com and create a new **public** repository, e.g. `tutoring`.
2. Click **Add file → Upload files** and drag in all files from this folder. Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", pick **Deploy from a branch**, branch `main`, folder `/ (root)`, and click **Save**.
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/tutoring/`.

Tip: name the repository `YOUR-USERNAME.github.io` and the site lives at `https://YOUR-USERNAME.github.io/`.
To edit later, open `config.js` on GitHub, click the pencil, change it, and commit. The site updates in about a minute.

Other free hosts that also work: Netlify Drop (drag the folder onto app.netlify.com/drop) or Cloudflare Pages.
