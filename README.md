# Tyler J. Miller - Portfolio

My personal portfolio: experience, projects, skills, and a contact form.

**Live site:** https://tyler-j-miller.vercel.app/

## Stack

- React 18 (Create React App)
- styled-components and Material UI
- Motion and typewriter-effect for animation
- Web3Forms for the contact form
- Deployed on Vercel

## Highlights

- Content lives in one file, `src/data/constants.js`, so adding a project or job is a data change
- Projects can be filtered by web or mobile, and one project can appear under both
- The contact form checks its fields, reports failed sends, keeps the visitor's message so they can retry, and has a honeypot for spam

## Run locally

```bash
npm install
npm start
```

To send messages from the contact form, create a free access key at [web3forms.com](https://web3forms.com) and add it to a `.env` file:

```
REACT_APP_WEB3FORMS_KEY=your-access-key
```

`npm run build` creates the production build.
