This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Product data & images

Product data is split into typed modules under `src/data/` and a shared `Product` type in `src/types/product.ts`.

- `src/data/phones.ts`
- `src/data/tablets.ts`
- `src/data/laptops.ts`
- `src/data/accessories.ts`
- `src/data/smartwatches.ts`
- `src/data/audio.ts`

Each file exports a `Product[]` with this shape:

```ts
{
  id: "samsung-galaxy-a55-256",
  name: "Samsung Galaxy A55 5G (256GB)",
  brand: "Samsung",
  category: "Smartphone",
  price: 47000,
  originalPrice: 49000,
  section: "Phones",
  tags: ["new", "sale", "samsung"],
  imageUrl: "/products/phones/samsung-galaxy-a55-256.jpg", // local image under public/
}
```

To add real products:

1. Populate each `Product[]` array with the phones, laptops, tablets, etc. you want.
2. Download the corresponding images (only if you have rights to use them) into:
   - `public/products/phones/...`
   - `public/products/laptops/...`
   - etc.
3. Point each `imageUrl` at the correct local file path.

The homepage will automatically pick up any products you add.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# phoneplace
