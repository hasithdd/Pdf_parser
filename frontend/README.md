# Research Assistant Frontend

Minimal React + Vite UI to upload a research PDF, show the template summary, and chat with an LLM-backed endpoint.

## Run locally
```bash
npm install
npm run dev
```
Then open the printed URL (defaults to http://localhost:5173).

## Environment
- `VITE_API_BASE_URL` (default `http://localhost:8000`): FastAPI base URL.
- `VITE_USE_MOCK` (default `false`): Set to `true` to fake responses before the backend is ready.

## Docker build
```bash
# from repo root
cd frontend
docker build -t research-assistant-frontend .
docker run -p 8080:80 research-assistant-frontend
```

Serve behind the same network as your backend and set `VITE_API_BASE_URL` during `docker build` if needed:
```bash
docker build --build-arg VITE_API_BASE_URL=http://backend:8000 -t research-assistant-frontend .
```
