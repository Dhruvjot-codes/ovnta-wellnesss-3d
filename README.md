# OVNTA Wellnesss — Interactive 3D Ayurvedic Storefront

Customer-ready frontend storefront for **OVNTA Wellnesss** (*Nature se Future tak*), featuring an interactive **Three.js 3D Ayurvedic Product Studio**, full 22-product bilingual catalog, Botanical Intelligence Atlas, cart & coupon management, and a backend-ready service layer.

## Features

- **Interactive 3D Ayurvedic Product Showcase (`src/components/AyurvedicScene3D.tsx`)**: Sculpted 3D bottles, serum droppers, apothecary jars, and combo bundles with dynamic wrap-around labels, 360° drag rotation, Front/Back label flip, Herbs Aura orbit toggle, and off-screen pause optimization.
- **22-Product Bilingual Catalog (`src/data/catalog.ts`)**: Authentic Hindi formulation details paired with executive English summaries across 12 wellness categories.
- **Botanical Intelligence Atlas (`src/components/BotanicalAtlas.tsx`)**: Filter formulations by signature Ayurvedic herbs (Ashwagandha, Giloy, Tulsi, Amla, Triphala, Shatavari, Arjuna Bark, Shudh Shilajit).
- **Backend-Ready Service Layer (`src/services/storeApi.ts`)**: Typed persistence layer with `// BACKEND_HOOK:` markers ready to connect REST/GraphQL endpoints and Razorpay payments.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
