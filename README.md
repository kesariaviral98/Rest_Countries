# Countries

A React + Vite application for exploring country data from the REST Countries API. The app includes search, region filtering, country detail pages, and a dark mode toggle.

## Features

- Browse countries with flag, population, region, and capital information
- Search countries by name
- Filter countries by region
- Open a dedicated details page for each country
- Toggle between light and dark mode

## Tech Stack

- React 19
- Vite
- React Router
- Tailwind CSS
- Axios
- ESLint

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Scripts

- `npm run dev` starts the Vite development server
- `npm run build` creates a production build
- `npm run preview` previews the production build locally
- `npm run lint` runs ESLint

## Project Structure

```text
src/
  components/
  App.jsx
  Details.jsx
  index.css
  main.jsx
```

## Data Source

Country data is fetched from the [REST Countries API](https://restcountries.com/).

## Git Remotes

This project can be pushed to both GitLab and GitHub safely by keeping separate remotes. A common setup is:

- `origin` for GitLab
- `github` for GitHub

That lets you continue using GitLab as your primary remote while pushing the same branch to GitHub when needed.
