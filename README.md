# OMOLUABI

**The Global Nigerian Community.** *Your roots. Your people. Your world.*

**Live demo:** https://omoluabi-ng.vercel.app

Omoluabi is a front-end prototype of a community platform connecting Nigerians at home and across the diaspora. It is named for the Yoruba idea of the *ọmọlúàbí*, a person of good character, and welcomes Nigerians of every ethnic group.

> **Rooted in character. Connected by community.**

![Landing page](docs/landing.jpg)

| Member dashboard | Business directory |
| --- | --- |
| ![Dashboard](docs/dashboard.jpg) | ![Businesses](docs/businesses.jpg) |

<img src="docs/mobile-dashboard.jpg" alt="Dashboard on a phone" width="280">

## Product vision

Moving to a new place should not mean starting from nothing. Omoluabi brings people, businesses, events, opportunities, settling-in guidance and culture into one welcoming home.

## Features

- Demo sign-up, log-in, "remember me", protected member pages and log-out
- Personalised dashboard with profile completion, suggestions, events, businesses, posts and a daily proverb
- Member discovery with search, country, city, profession and interest filters, and connect
- Business directory with search, filters, favourites and detail dialogs
- Events with search, filters, save and register-interest
- Community board: posts with optional photo, likes, comments, search, categories and delete
- Opportunities with filters, and mentorship requests
- Relocation guide with a saved checklist and official links for the UK, US, Canada and Ireland
- Cultural corner: seven values, proverbs, greetings, traditions and the Omoluabi Code pledge
- Editable profile; settings for privacy, notifications, theme, text size and motion; data download and deletion

## Technology

HTML5, CSS3 and vanilla JavaScript (ES modules). Font Awesome and Google Fonts load from CDNs. No frameworks, npm packages or build step.

## Structure

```
*.html              14 pages plus 404.html
css/                variables, reset, typography, components, layout, public, dashboard, home, responsive
js/                 shared modules (config, utils, auth, navigation, logo, cards, posts) and one script per page
data/demo-data.js   all sample content
assets/             photographs, logo mark and image credits
docs/               screenshots
vercel.json         security and caching headers
```

## Run locally

ES modules need a web server; opening the files directly with `file://` will not work.

```bash
npx serve .
```

Any static server works, including the VS Code Live Server extension.

## Demo authentication

**This is not real authentication.**

- Create a profile on `signup.html`, or press **Try the sample member account** on `login.html` (David, a fictional member in London).
- Profiles are stored in the browser's `localStorage`. Passwords are checked for format and then discarded. They are never stored.
- Logging in needs the email of a profile created on that device, plus any password of 8 or more characters.
- Page protection is a client-side redirect and secures nothing. To go further, replace `js/auth.js` with a real identity provider.

## Demo data

Every member, business, event, mentor, opportunity and seeded post is fictional and labelled as a sample. Landing-page figures are illustrative. City photographs are from Pexels. All other photographs were supplied by the site owner and **their licences have not been verified** (see [assets/CREDITS.md](assets/CREDITS.md)); the people shown have no connection to the product. Relocation content is general information, not legal, immigration, financial or medical advice.

## Deployment

A static site: import the repository into Vercel with the **Other** framework preset and no build command, or run `vercel --prod` from the project root.

## Before this could be a real service

A backend would be needed for secure authentication, a database, real profiles, messaging, notifications, business verification, event registration, payments and moderation. Later steps include maps, recommendations, an admin dashboard and mobile apps. Legal pages need professional review, Yoruba copy should be proofread by a fluent speaker, and photography should be replaced with commissioned images with model releases.
