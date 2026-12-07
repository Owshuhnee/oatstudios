# OAT Studios website

The online shop for **OAT Studios** (oatstudios.co.nz): 3D printed keychains and fun prints, made in Tauranga, NZ.

> **Note:** `index.html`, `style.css` and `assets/` at the top of the repo are the current static placeholder site
> served at oatstudios.co.nz (see `CNAME`). They are left untouched until the new site is ready to replace them.

The new site is two apps that run side by side:

| Folder | What it is | Tech | Runs on |
|---|---|---|---|
| `api/` | The backend. Stores products and answers requests with JSON. | ASP.NET Core Web API (.NET 10, C#), Entity Framework Core, SQLite | http://localhost:5115 |
| `web/` | The frontend. The pages customers see. | React 19, Vite, TypeScript, Tailwind CSS v4 | http://localhost:5173 |

```
Browser ──> React app (web/, port 5173) ──/api/...──> ASP.NET Core API (api/, port 5115) ──> oatstudios.db (SQLite)
```

## What you need installed

- **.NET 10 SDK** (the current LTS version): https://dotnet.microsoft.com/download. Check with `dotnet --version`.
- **Node.js 22 or newer** (includes npm): https://nodejs.org. Check with `node -v`.
- A code editor. VS Code works well for both halves; add the **C# Dev Kit** extension.

## Running it on your computer

You need **two terminals**, one for each app.

**Terminal 1: the API**

```bash
cd api
dotnet run
```

The first run creates `oatstudios.db` and fills it with the sample products from `api/Data/SeedData.cs`.
Check it works by opening http://localhost:5115/api/products in your browser. You should see JSON.

**Terminal 2: the website**

```bash
cd web
npm install     # only needed the first time, or after package.json changes
npm run dev
```

Open http://localhost:5173. You should see the shop with five products. Click one to see its detail page.

Stop either app with `Ctrl + C`.

## API endpoints (phase 1)

| Method | URL | Returns |
|---|---|---|
| GET | `/api/products` | All products, sorted by name |
| GET | `/api/products?category=Keychains` | Only products in that category |
| GET | `/api/products/{slug}` | One product, e.g. `/api/products/kiwi-bird-keychain`, or 404 if it doesn't exist |

`api/OatStudios.Api.http` has these ready to click and send from VS Code (REST Client extension) or Visual Studio.

## Where things are

```
api/
  Program.cs                   App startup: registers the database, CORS and controllers
  Models/Product.cs            What a product is (becomes the Products table)
  Data/ShopDbContext.cs        EF Core's connection to the database
  Data/SeedData.cs             Sample products. Edit these to add your real ones!
  Controllers/ProductsController.cs   The /api/products endpoints
  appsettings.json             Settings, including the database connection string

web/
  vite.config.ts               Tailwind plugin + proxy that forwards /api to the API
  src/main.tsx                 Starts React and sets up the page routes
  src/api.ts                   Every call to the backend lives here
  src/types.ts                 The Product type (matches Product.cs)
  src/components/Layout.tsx    Header and footer around every page
  src/components/ProductCard.tsx   One product tile in the shop grid
  src/pages/ShopPage.tsx       The shop: product grid with category filter
  src/pages/ProductPage.tsx    One product: photo, price, colour picker
  public/images/               Placeholder product pictures (swap for real photos)
```

## Common tasks

**Change or add products.** Edit `api/Data/SeedData.cs` (give each new product a unique `Id` and `Slug`), then
delete `api/oatstudios.db` and run `dotnet run` again. The database is rebuilt with your changes.

**Use your own product photos.** Put them in `web/public/images/` (e.g. `kiwi.jpg`) and set
`ImageUrl = "/images/kiwi.jpg"` in `SeedData.cs`. Square photos look best.

**Change the brand colours.** They're in `web/src/index.css` under `@theme`. Use them in class names like
`bg-oat-500` or `text-oat-900`.

**Something says "Could not load products".** The API isn't running, or it's on a different port.
Start it in Terminal 1 and refresh the page.

## Decisions

See `docs/decisions/`. ADR 003 proposes this ASP.NET Core + React stack in place of ADR 001 (Next.js).

## Roadmap

1. ✅ **Catalogue:** Products API and the shop + product pages (this starter)
2. **Custom keychains:** a form for name, font and colour, saved with the order
3. **Cart + checkout:** a cart in the browser, then Stripe Checkout (NZD) with a webhook that marks orders paid
4. **Admin:** login with ASP.NET Identity and an order list (Printing → Shipped)
5. **Extras:** workshop bookings, email confirmations, reviews

Later: switch from `EnsureCreated()` to EF Core migrations, move to PostgreSQL on AWS RDS, host the API on
AWS App Runner, the React app on S3 + CloudFront, and product photos in S3.
