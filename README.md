# OVNTA Wellnesss — Frontend Storefront

Customer-ready frontend storefront for **OVNTA Wellnesss** (*Nature se Future tak*), located in `ovanta_frontend/`.

## Client Storefront (`ovanta_frontend/`)
```powershell
cd ovanta_frontend
npm install
npm run dev     # local preview at http://localhost:5173
npm run build   # production frontend bundle
```

## Local Product Admin Studio (Gitignored)
For internal product creation, MRP/price updates, photo uploads, and description editing, `ovanta_frontend/admin/` and `ovanta_backend/` are kept locally (gitignored) and automatically sync edits into `ovanta_frontend/src/data/products.json` and `ovanta_frontend/public/images/`:

1. Start `ovanta_backend` on port `5000`:
   ```powershell
   cd ovanta_backend
   npm install
   npm start
   ```
2. Start `ovanta_frontend` on port `5173`:
   ```powershell
   cd ovanta_frontend
   npm run dev
   ```
3. Open `http://localhost:5173/admin/` and sign in with:
   - **Email**: `admin@ovntawellness.com`
   - **Password**: `Ovnta@2026#Admin`
