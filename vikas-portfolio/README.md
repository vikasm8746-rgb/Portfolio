# Vikas M — Developer Portfolio

A responsive React + Vite portfolio website for Vikas M.

## Included
- Professional hero and profile photo
- About, education, technical skills and project sections
- Three GitHub project links
- Three certificate previews with a modal
- Resume download
- Contact form with validation (opens the visitor's default email app)
- Responsive navigation and layout
- SEO metadata and favicon

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- Git (optional, for GitHub publishing)

## Run locally on Windows
1. Extract the ZIP.
2. Open the extracted `vikas-portfolio` folder in VS Code.
3. Open Terminal in VS Code (`Terminal` → `New Terminal`).
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Production build
```bash
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## Deploy to Vercel
1. Create a GitHub repository named `vikas-portfolio`.
2. In the project terminal, run:

```bash
git init
git add .
git commit -m "Build Vikas M portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/vikas-portfolio.git
git push -u origin main
```

3. Sign in at https://vercel.com using GitHub.
4. Select **Add New → Project**, import `vikas-portfolio`.
5. Keep the framework preset as **Vite** and click **Deploy**.
6. Vercel will provide a `.vercel.app` URL.

## Contact form note
The form validates the inputs and prepares an email using `mailto:`. It opens the visitor's default email application; it does not silently send email. To enable direct website-to-email delivery, configure EmailJS or a backend email service later.

## Accuracy notes
Project descriptions are based on the information supplied by Vikas M and have not been independently checked against the repository source code. No live demo links or external certificate verification URLs are claimed.
