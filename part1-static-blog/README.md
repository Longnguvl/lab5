# Static Blog

A static blog built with Next.js Pages Router.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## Features

- Shared layout and navigation.
- Homepage displaying blog posts.
- Individual blog post pages generated from Markdown files.
- Markdown parsing and rendering using `gray-matter` and `remark`.
- Static Site Generation (SSG) using `getStaticProps` and `getStaticPaths`.
- API Routes for handling HTTP requests.
- Static HTML export.

## Markdown Content

Blog posts are stored as Markdown files in the `posts/` directory.

Each post includes frontmatter metadata such as its title and date, followed by its Markdown content.

The application reads and processes these files using `lib/posts.js`.

## API Routes

This project includes an API endpoint at `/api/hello`, implemented in `pages/api/hello.js`.

The endpoint:
- Handles HTTP requests using a Next.js API Route handler.
- Returns an HTTP 200 status code.
- Responds with JSON data: `{ "name": "John Doe" }`.

To test it:

1. Start the development server with `npm run dev`.
2. Visit [http://localhost:3000/api/hello](http://localhost:3000/api/hello).
3. Verify that the JSON response is returned.

**API Routes vs. Static Generation**

- Static pages and blog posts are generated at build time.
- API Routes execute on the server when a request is received.
- API Routes require a running server and are not supported by static export.

## Static Export

The project uses conditional configuration in `next.config.mjs`:

- During development, `output: "export"` is omitted, allowing API Routes to work.
- During production builds, `output: "export"` is enabled to generate a static version of the website.

To generate the static export:

```bash
npm run build
```

The exported files are generated in the `out/` directory.

The export includes:
- Homepage (`index.html`)
- About page (`about.html`)
- Individual blog post pages
- Supporting JavaScript, CSS, and other static assets

To test the exported website locally, run:

```bash
python -m http.server 8000 --directory out
```

Then open [http://localhost:8000](http://localhost:8000).

**Note:** API Routes are not included in the static export. The `/api/hello` endpoint must be tested separately using the Next.js development server.

## Testing

The following checks have been performed:

- `npm run lint` — passed.
- `npm run build` — passed.
- API endpoint tested successfully in development mode.
- Static export generated successfully.
- Exported homepage, About page, and both blog posts verified.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Pages Router](https://nextjs.org/docs/pages)
- [Next.js Static Exports](https://nextjs.org/docs/pages/guides/static-exports)