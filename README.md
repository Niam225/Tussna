# TUSSNA ASBL Website

This is a modern, responsive, and fully functional website built for TUSSNA ASBL, an association dedicated to solidarity, education, and integration.

## Tech Stack

- **Framework:** [Next.js 14 (App Router)](https://nextjs.org/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

## Project Structure

- `/src/app` - Contains the pages and routing (App Router).
  - `/` - Home page
  - `/about` - About page (Mission & Values)
  - `/services` - Services page (Pillars & Activities)
  - `/contact` - Contact page (Form & Contact Info)
- `/src/components` - Reusable UI components including `shadcn/ui`.
- `/src/lib` - Utility functions (e.g., `utils.ts` for class merging).

## Getting Started

First, ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Customization

- **Colors & Theme:** You can modify the global styles, variables, and theme colors in `src/app/globals.css`.
- **Content:** Update the text and copy directly in the page files located in `src/app/`.

## Deployment

This project is optimized for deployment on Vercel, but can also be deployed to Azure Static Web Apps or any other platform supporting Next.js.

### Deploying to Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Import the project into Vercel.
3. Vercel will automatically detect Next.js and build your app.

### Deploying to Azure Static Web Apps

1. Push your code to a GitHub repository.
2. Create a new Azure Static Web App in the Azure Portal.
3. Select your GitHub repository.
4. Set the build presets to "Next.js".
5. Azure will automatically create a GitHub Action to build and deploy your application.
