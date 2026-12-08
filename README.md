# OVNTA Wellnesss — Authentic Ayurvedic Storefront

Customer-ready frontend storefront for **OVNTA Wellnesss** (*Nature se Future tak*), showcasing real-life Ayurvedic craftsmanship, editorial herbal & product photography, full 22-product bilingual catalog, Botanical Intelligence Atlas, cart & coupon management, and a backend-ready service layer.

## Features

- **Real-Life Ayurvedic Craft & Specialty Gallery (`src/components/StudioSection.tsx`)**: Documentary photography of experienced Ayurvedic Vaidyas and herbal formulation alongside interactive specialty & herb views for all 22 formulations.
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
