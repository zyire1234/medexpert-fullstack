# MedExpert — Backend + Frontend

This repo has two independent halves:

```
/server   → Node.js + Express + MongoDB backend (deploy to Render)
/client   → React + Vite frontend (deploy to Netlify or Vercel)
```

They are deployed **separately** and talk to each other over HTTPS using an
environment variable, not a shared build.

---

## 1. Deploy the backend to Render

1. Push this repo to GitHub.
2. In Render: **New → Web Service** → connect the repo.
3. Render will detect `render.yaml` at the repo root and pre-fill settings.
   If asked manually, use:
   - **Root directory:** `server`
   - **Build command:** `npm install`
   - **Start command:** `npm start`
4. Add environment variable:
   - `MONGODB_URI` = your real MongoDB Atlas connection string
   - (`PORT` is set automatically by Render — you don't need to add it)
5. Deploy. Once live, your backend URL will look like:
   `https://your-service-name.onrender.com`
6. Test it: visit that URL in a browser — you should see `API Running`.

### Backend endpoints
| Method | Path               | Description                          |
|--------|--------------------|---------------------------------------|
| GET    | `/`                | Health check — returns "API Running" |
| POST   | `/api/chat/send`   | `{ message }` → `{ reply, chat }`    |
| GET    | `/api/chat/history`| Last 100 chat messages                |
| POST   | `/api/users`       | Create a user                         |
| GET    | `/api/users`       | List users                            |
| GET    | `/api/users/:id`   | Get one user                          |
| PUT    | `/api/users/:id`   | Update a user                         |
| DELETE | `/api/users/:id`   | Delete a user                         |

---

## 2. Deploy the frontend to Netlify or Vercel

The frontend needs **one environment variable** pointing at your live Render
backend:

```
VITE_API_URL=https://your-service-name.onrender.com
```

### Netlify
1. **New site from Git** → select this repo.
2. Netlify reads `netlify.toml` at the root automatically:
   - Base directory: `client`
   - Build command: `npm run build`
   - Publish directory: `client/dist`
3. In **Site settings → Environment variables**, add `VITE_API_URL` (value from
   step 1 above).
4. Deploy.

### Vercel
1. **New Project** → import this repo.
2. Set **Root Directory** to `client` (Vercel asks this in the import wizard).
3. Vercel auto-detects Vite (`npm run build`, output `dist`). `client/vercel.json`
   handles SPA routing rewrites.
4. In **Settings → Environment Variables**, add `VITE_API_URL`.
5. Deploy.

---

## 3. Local development

**Backend:**
```bash
cd server
cp .env .env   # edit .env with your real MONGODB_URI
npm install
npm run dev
```

**Frontend:**
```bash
cd client
cp .env.example .env   # set VITE_API_URL=http://localhost:5000 for local dev
npm install
npm run dev
```

---

## Important notes

- **`/client/src/pages/*` and several components are placeholders.** Your
  uploaded zip only contained 8 frontend files, but `App.jsx` imports 14
  page/component files that weren't included (e.g. `Login.jsx`, `Chat.jsx`,
  `NavBar.jsx`, full symptom-checker logic). Minimal working versions were
  scaffolded using your existing design tokens (`index.css`) so the app
  builds and runs — replace their content with your real designs/logic.
- **The Chat page is fully wired** to the new backend's `/api/chat/send`
  endpoint and works end-to-end once `VITE_API_URL` is set.
- **`useSocket.js` requires a Socket.IO server.** The backend built here is
  plain REST (per your spec — "no unnecessary microservices", no real-time
  requirement). If you want live chat over WebSockets later, the backend
  will need `socket.io` added; right now anything using `useSocket` will
  simply fail to connect (it won't crash the app, but no socket events will
  fire).
- **Auth (`AuthContext.jsx`) expects `/api/auth/login`, `/signup`,
  `/refresh`, `/logout`.** These routes do not exist on this backend, since
  your spec explicitly said "no authentication unless required." Login/Signup
  pages render but calls to them will fail until those routes are added.
- Your original static `index.html` (the long hand-built HTML page) is
  preserved untouched at `/static-original-design/index.html` — it was not
  deleted, just not used as the Vite entry point, since it can't mount React.
