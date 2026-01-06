# Invest Flow

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cloudflare/templates)

A full-stack chat application built on Cloudflare Workers with Durable Objects for scalable, stateful entity management (Users, Chats, Messages). Features a modern React frontend with shadcn/ui, Tailwind CSS, and Tanstack Query for seamless development.

## ✨ Key Features

- **Durable Objects for Entities**: One DO per User/Chat with automatic indexing for listing/pagination.
- **Real-time Chat Boards**: Create chats, send messages with timestamps.
- **CRUD Operations**: Full create/read/update/delete for users and chats via REST API.
- **Modern UI**: Responsive design with dark mode, sidebar layout, animations.
- **Type-Safe**: Shared types between frontend/backend, full TypeScript support.
- **Production-Ready**: CORS, error handling, health checks, client error reporting.
- **Zero-Server Management**: Deploy globally on Cloudflare's edge network.
- **Hot Reload**: Vite-powered dev server with Workers integration.

## 🛠️ Tech Stack

- **Backend**: Cloudflare Workers, Hono, Durable Objects (SQLite storage)
- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui
- **Data**: Tanstack Query, Zod validation
- **UI/UX**: Lucide icons, Framer Motion, Sonner toasts
- **Dev Tools**: Bun (package manager), Wrangler, ESLint, Prettier

## 🚀 Quick Start

1. **Clone & Install** (requires [Bun](https://bun.sh/)):
   ```bash
   git clone <your-repo-url>
   cd invest-flow-vexs13mnjlxsqni0rsibf
   bun install
   ```

2. **Development**:
   ```bash
   bun dev
   ```
   - Frontend: `http://localhost:3000`
   - API: `http://localhost:8787/api/*`

3. **Type Generation** (for Workers env):
   ```bash
   bun cf-typegen
   ```

4. **Build & Preview**:
   ```bash
   bun build
   bun preview
   ```

## 📚 Usage

### API Endpoints

All endpoints return `{ success: boolean, data?: T, error?: string }`.

- **Users**:
  - `GET /api/users?cursor=&limit=` - List users (paginated)
  - `POST /api/users` - `{ name: string }` → Create user
  - `DELETE /api/users/:id` - Delete user
  - `POST /api/users/deleteMany` - `{ ids: string[] }` → Bulk delete

- **Chats**:
  - `GET /api/chats?cursor=&limit=` - List chats
  - `POST /api/chats` - `{ title: string }` → Create chat
  - `DELETE /api/chats/:id`
  - `POST /api/chats/deleteMany` - Bulk delete

- **Messages**:
  - `GET /api/chats/:chatId/messages` - List messages
  - `POST /api/chats/:chatId/messages` - `{ userId: string, text: string }`

- **Health**: `GET /api/health`
- **Client Errors**: `POST /api/client-errors`

### Frontend Customization

- Edit `src/pages/HomePage.tsx` for your app logic.
- Use `src/lib/api-client.ts` for API calls.
- Components in `src/components/ui/` (shadcn) are pre-installed.
- Hooks: `useTheme`, `useMobile`.
- Layout: `AppLayout` with optional sidebar.

Seed data (users/chats) auto-loads on first API call.

## 🔧 Development

- **Hot Reload**: Changes to `src/` auto-reload frontend; `worker/` triggers rebuild.
- **Custom Routes**: Add to `worker/user-routes.ts` → auto-loaded.
- **Entities**: Extend `IndexedEntity` in `worker/entities.ts`.
- **Linting**: `bun lint`
- **Types**: Paths aliased (`@/*`, `@shared/*`).

| Script | Description |
|--------|-------------|
| `bun dev` | Start dev server (frontend + worker) |
| `bun build` | Production build |
| `bun deploy` | Build + deploy to Workers |
| `bun preview` | Local preview of build |

## ☁️ Deployment

Deploy to Cloudflare Workers in one click:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mariohysa/investflow-modern-portfolio-organizer)

**Manual Deployment**:

1. Install Wrangler: `bun add -g wrangler`
2. Login: `wrangler login`
3. Deploy:
   ```bash
   bun deploy
   ```
   - Config: `wrangler.jsonc` (assets SPA routing, DO migrations).
   - Custom domain: Edit `wrangler.toml`.

**Customizations**:
- Update `wrangler.jsonc` for bindings/migrations.
- Assets served as SPA (404 → `index.html`).

## 🤝 Contributing

1. Fork & PR.
2. Follow TypeScript/Tailwind conventions.
3. Test API/UI changes.
4. Update types in `shared/types.ts`.

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.

---

Built with ❤️ by Cloudflare Workers Templates. Questions? [Cloudflare Docs](https://developers.cloudflare.com/workers/)