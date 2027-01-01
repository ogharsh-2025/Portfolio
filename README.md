# Harsh Awasthi · AI/ML portfolio

This project includes a Next.js website and an in-memory Socket.IO server. Run both together with the supplied package scripts. Use Node.js 24 and pnpm 11.

## Run locally

From the extracted project folder, run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Visit [the local site](http://127.0.0.1:3000). To use another port on macOS, run `PORT=3147 pnpm dev`. Stop the server with Control+C. For a production preview, use `pnpm build` followed by `pnpm start`. Keep the custom start script so chat, cursors, counters and the game share the same port as the site.

## Personal content

- Update the profile and social URLs in `src/data/config.ts`.
- Edit the ordered keyboard entries and internships in `src/data/constants.ts`. The six-column keyboard reads the list directly. Key icons are local SVGs in `public/assets/keyboard/logos/`.
- Update the biography, academic details and seven credentials in `src/components/sections/profile.tsx`.
- Edit the project descriptions, links and gallery paths in `src/data/projects.tsx`. Images live in `public/assets/projects-screenshots/`. To replace the task dashboard error-state image, save a new capture as `tasks.png` and update the accompanying project paragraph.
- The article in `src/content/blogs/` is a draft based on the final-year project notes. Review the wording and date before publication.
- The viewer and download serve `public/Harsh-Awasthi.pdf` with the phone number removed for public sharing. The website uses the common grade value of 8.0 because the supplied materials differ on the GPA label.
- Update `public/assets/nav-link-previews/` and `public/assets/seo/og-image.png` after major visual changes.

## Contact

For free delivery without a custom domain, create a [Web3Forms form](https://web3forms.com/) using the inbox that should receive messages. Verify the inbox and set `WEB3FORMS_ACCESS_KEY` to its public form Access Key in Vercel Production or locally in `.env.local`. Rebuild and redeploy after changing the public form ID. The production build includes the validated public ID in the contact form so it can submit immediately, even before JavaScript finishes loading. Never use a private token in this setting.

The browser sends the visitor’s name, email and message to [Web3Forms](https://docs.web3forms.com/getting-started/api-reference). The form ID selects the recipient independently of the visible email link in `config.email`. The email field sets Reply-To. A failed submission keeps the visitor’s text for retry. The form clears only after the provider confirms success.

If the public form ID is absent, the site can use Resend instead. Set both `RESEND_API_KEY` and `RESEND_FROM` privately on the server with a verified production sender. Resend uses `config.email` as the recipient. When neither service is configured, visitors can still use the direct email link.

## Hosting without a purchased domain

On Vercel, import the repository as Next.js with Fluid compute. The browser connects to `api/realtime.mjs` over WebSocket. Sessions, chat, scores and rooms are scoped to a single function instance and may reset on reconnect. A shared store is required to coordinate multiple instances.

For local-style hosting, the included `render.yaml` describes a single free Node web service on Render. When ready to publish, use the project root as the service root and the included Blueprint or its equivalent build and start commands. Render assigns an onrender.com subdomain. The app uses `RENDER_EXTERNAL_URL` when supplied, or `NEXT_PUBLIC_SITE_URL` for another public origin. Rebuild with the correct public origin to enable indexing, canonical URLs and the sitemap.

[Render free service limits](https://render.com/docs/free) include idle spin-down and usage allowances. A cold start can delay the first visit. The application needs a [WebSocket-capable host](https://render.com/docs/websocket). All chat history, visitor sessions, game rooms, scores and keyboard totals live in one server process and reset on restart. Chat is shared among visitors. Do not enter private information. Chat avatars are generated locally. No third-party analytics is enabled.

## Checks

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

The tests cover keyboard interactions, counter geometry, game navigation and two simultaneous Socket.IO clients. To try the real-time features manually, open two browser profiles. Use the people icon to chat and the gamepad icon to create or join a room. In the skills section, press 1 for Python. The menu includes a reduced-motion switch for the HTML skill grid.

Keep the MIT notice in LICENSE, the included font and asset notices, and the licenses distributed with the dependencies. The 3D keyboard uses Chibi and Three.js. Additional key icons use Simple Icons or custom SVG marks.

## Verification record

The production build completed and TypeScript passed. All 19 automated tests passed. ESLint reported 45 warnings and zero errors, primarily in the existing animation, React hook and image code. The browser run verified the 3D scene, the Python key caption, reduced-motion grid, theme switch, navigation, all five project dialogs, screenshot zoom, mobile drawer, contact validation, blog article, chat panel, résumé download and game launch. The public résumé omits the phone number. Its remaining content was verified against the supplied PDF. The page made no external HTTP requests in the final isolated browsing check. A source and generated-output scan found the prior author's name only in the required source license.

The four demo URLs responded to HTTP requests. Their complete app workflows and authenticated social accounts were outside the local checks. No email was sent. These checks cover the local build.
