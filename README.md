# Frame & Field Photography Portfolio

A responsive React and Vite photography portfolio with a featured image, filterable gallery, full screen photo viewer, studio information and email inquiry link.

## Start locally

Install Node.js 20.19 or newer, or Node.js 22.12 or newer. In this folder run

```sh
npm install
npm run dev
```

Open the local address printed by Vite. To create a production build, run `npm run build`. The output is in `dist/`.

## Add your photographs

Edit `src/data.js`. Change the studio name, email and hero image in `studio`. Each gallery entry has a title, category, image ID, shape and descriptive text. Add as many entries as you need. Use the categories listed in `categories`, or update that list too.

The starter uses remote Unsplash sample images. To use local photos, put them in `public/photos/` and replace the `imageUrl` helper with a function returning the appropriate local path. For example, change an entry's `id` to `/photos/my-photo.jpg` and return `id` from `imageUrl`. Set `studio.hero` to a local image path as well.

The viewer supports the arrow keys and Escape. Gallery images load as needed. The site needs an internet connection for the sample images and Google Fonts. System fonts are available as fallbacks.

## Deploy to Vercel

Push this folder to a Git repository, with `package.json` at the repository root. Import the repository in Vercel and choose the Vite preset. The build command is `npm run build` and the output directory is `dist`.
