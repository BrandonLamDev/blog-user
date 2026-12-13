# blog-user

The public site for the blog ("Soul Alchemy"), the part readers see. It lists posts, shows each
post with its likes and comments, and lets readers sign up, sign in and manage their account.
Writing and managing posts happens in [blog-admin](../blog-admin).

```
blog-user  ─┐
            ├──HTTP──▶ blog-api ──HTTP (internal)──▶ blog-backend ──▶ Postgres
blog-admin ─┘
```

blog-user talks only to [blog-api](../blog-api) (its `/v1` endpoints), never to blog-backend or the
database. It's built with React 19, TypeScript, Vite, MUI, TanStack Query and react-intl. Post
bodies are Markdown, rendered with `react-markdown` and `remark-gfm` (no raw HTML).

## What it does

| Page                      | Who             | What you can do                                                 |
|---------------------------|-----------------|-----------------------------------------------------------------|
| Home (`/`)                | Everyone        | Browse published posts, filter by tag, load more                |
| Post (`/post/:slug`)      | Everyone        | Read a post. Signed-in readers can like it and comment          |
| Author (`/author/:id`)    | Everyone        | An author's profile and their posts                             |
| About Us, Contact Us      | Everyone        | Static pages (`/about-us`, `/contact-us`)                       |
| Sign in, Sign up          | Signed out only | `/login` and `/register`, with a live username availability check |
| Account (`/account`)      | Signed in only  | Change your profile and password                                |

Notes:

- Anyone can sign up and gets the Reader role. Authors and Admins work in blog-admin.
- Readers can edit and delete their own comments. Hiding other people's comments is done by
  Admins in blog-admin.
- The About Us and Contact Us text, the tagline and the contact email are still placeholders in
  [src/lang/en.json](src/lang/en.json). There's no contact form.

## Run locally

### Prerequisites

- Node.js 22 and npm
- blog-backend and blog-api running (each from its own repo). blog-api listens on
  http://localhost:5000 and allows `http://localhost:3000` by default.

### Start the dev server

```sh
cp .env.example .env.local   # adjust if your API URL differs
npm install
npm start                    # http://localhost:3000
```

If you run blog-api with `dotnet run` instead of Docker, it listens on `http://localhost:5167`,
so set `VITE_API_URL=http://localhost:5167` in `.env.local`.

To sign in, create an account on the Sign up page. To try the Author and Admin tools, use
blog-admin with the Admin that blog-backend seeds (see its README).

## Configuration

| Variable       | Default                 | Purpose                                                                  |
|----------------|-------------------------|--------------------------------------------------------------------------|
| `VITE_API_URL` | `http://localhost:5000` | blog-api's base URL as the browser sees it (no trailing slash, no `/v1`) |

Vite bakes it into the bundle at build time. For `npm start` it comes from `.env.local`
(gitignored). For Docker and Kubernetes it's a build arg, so changing it means rebuilding the
image.

## Scripts

| Command           | What it does                         |
|-------------------|--------------------------------------|
| `npm start`       | Vite dev server on port 3000         |
| `npm run build`   | Type-check and build to `dist/`      |
| `npm run lint`    | ESLint                               |
| `npm run preview` | Serve the built `dist/` locally      |
| `npm run commit`  | Commit with Commitizen               |

Run `npm run build` and `npm run lint` before you commit. Commit messages follow Conventional
Commits (`feat:`, `fix:`, `chore:`, ...).

## Docker

```sh
./docker-up.sh              # build and (re)start the blog-user container: http://localhost:3000
./docker-up.sh --logs       # the same, then follow its logs
./docker-up.sh --no-cache   # rebuild every layer from scratch
```

On Windows, run these from Git Bash (or as `bash docker-up.sh`).

The image builds the app with `node:22-alpine` and serves `dist/` with nginx
([nginx.conf](nginx.conf)). nginx falls back to `index.html` so deep links work, caches the hashed
files in `/assets/` for a year, and never caches `index.html`, so a new deploy shows up straight
away. It also adds gzip and basic security headers.

The container joins the shared `blog` Compose project, so it shows up next to the other repos'
containers in Docker Desktop. **Don't run `docker compose down --remove-orphans` here:** Compose
counts the other repos' containers as orphans and would remove them.

To build against another API URL, set `VITE_API_URL` in your shell before running
`./docker-up.sh`.

## Kubernetes

`helm-install.sh` builds the image and deploys it to the current kubectl context. Despite the name
it uses plain kubectl, no Helm chart. Deploy blog-backend and blog-api first, into the same
namespace.

```sh
./helm-install.sh
VITE_API_URL=https://api.example.com ./helm-install.sh
NAMESPACE=blog ./helm-install.sh
```

| Variable       | Purpose                                                       |
|----------------|---------------------------------------------------------------|
| `VITE_API_URL` | See [Configuration](#configuration)                           |
| `NAMESPACE`    | Optional. The same namespace as the other blog services       |

The script builds `blog-user-image:<timestamp>`, applies [deployment.yaml](deployment.yaml) with
that image and waits for the rollout.

There's **no Service or Ingress yet**, so the site isn't reachable from outside the cluster. To
open it locally:

```sh
kubectl port-forward deployment/blog-user 3000:80
```

The manifest uses `imagePullPolicy: Never`, so the cluster must see this machine's Docker images.
Docker Desktop's **kubeadm** cluster does; its **kind** option doesn't (pods stop at
`ErrImageNeverPull`). Each deploy leaves a timestamped image behind, so prune old
`blog-user-image` tags now and then.

## Troubleshooting

| Symptom                                          | Likely cause                                                                               |
|--------------------------------------------------|--------------------------------------------------------------------------------------------|
| Every request fails with a network or CORS error | blog-api isn't running, `VITE_API_URL` is wrong, or blog-api doesn't allow this origin     |
| Sign-in succeeds but you're still signed out     | The session cookie was dropped: HTTP instead of HTTPS, or the site and API aren't on the same site |
| "Too many attempts" on sign-in or sign-up        | blog-api's rate limit. Wait a moment and try again                                         |
| Changed `VITE_API_URL` has no effect             | It's baked in at build time. Restart `npm start`, or rebuild the image                     |
| A deep link like `/post/...` gives a 404         | The server isn't falling back to `index.html`. Use the provided [nginx.conf](nginx.conf)   |

## Project layout

```
src/
  api/         every blog-api call (one module per resource) and the TanStack Query client
  components/  reusable UI, exported through components/index.ts
  container/   layouts and route guards (RequireAuth, RequireGuest)
  lang/        UI text (en.json), used through react-intl
  theme/       MUI theme, colours and spacing
  util/        routing, dates, errors, validation and other helpers
  view/        one file per page
```

Conventions, design decisions and the rules for changing this repo are in [AGENTS.md](AGENTS.md).
The system as a whole is described in blog-backend's `AGENTS.md`.
