# Deploy Guide — MyLove App on Render (< 5 minutes)

This app is a Node.js/Express server + a React client, containerized with Docker, using MongoDB.

## Prerequisites
- A [Render](https://render.com) account (free)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) free cluster (or any MongoDB URI)
- This repo pushed to GitHub

## 1. Get a MongoDB connection string
1. Create a free cluster on MongoDB Atlas.
2. Add a database user + password.
3. Under **Network Access**, allow `0.0.0.0/0` (or Render's IPs).
4. Copy the connection string, it looks like:
   ```
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/mylove?retryWrites=true&w=majority
   ```

## 2. Deploy to Render (via Blueprint)

```bash
# 1. Commit and push the render.yaml + Dockerfile to your repo
git add render.yaml Dockerfile .dockerignore
git commit -m "Add Render deployment config"
git push origin main
```

```bash
# 2. In Render Dashboard: New -> Blueprint -> connect this GitHub repo
# Render auto-detects render.yaml and creates the "mylove-app" web service
```

```bash
# 3. Set the required env vars in the Render dashboard for mylove-app:
#    MONGO_URI       = <your Atlas connection string>
#    CLIENT_ORIGIN   = https://mylove-app.onrender.com  (your Render URL)
# Click "Deploy" — Render builds the Dockerfile and starts the container.
```

That's it — Render will build, health-check `/health`, and expose your app at
`https://mylove-app.onrender.com`.

## 3. (Optional) Enable auto-deploy via GitHub Actions

1. In Render, go to your service → **Settings** → **Deploy Hook** → copy the URL.
2. In GitHub repo → **Settings → Secrets and variables → Actions**, add:
   - `RENDER_DEPLOY_HOOK_URL` = the copied URL
3. Every push to `main` will now run tests/build, then trigger a Render deploy.

## Local development with Docker Compose

```bash
docker compose up --build
```

App available at `http://localhost:10000`, MongoDB at `localhost:27017`.

## Important Notes
- **Health check endpoint**: Ensure `server/index.js` exposes `GET /health` returning `200 OK`. Add this if missing:
  ```js
  app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));
  ```
- **Static client serving**: Ensure Express serves `client/build` (CRA) or `client/dist` (Vite). If you use Vite, update the Dockerfile's last `COPY --from=client-build` line path accordingly, and update `client-build` output copy path.
- Never commit real `.env` files — only `.env.example` is tracked.