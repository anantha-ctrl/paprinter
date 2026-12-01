# PA Printers — Website

One-page website for **PA Printers**, an offset & digital printing press in Erode.
Visitors browse the printing services, filter and search products, view product
details, and send an enquiry by form, phone or WhatsApp.

Built with React 18, TypeScript, Vite, Tailwind CSS and Framer Motion. The
contact form posts to a small PHP script that emails the enquiry.

---

## Page layout

The whole site is a single scrolling page (`src/pages/HomePage.tsx`):

| Section    | Anchor       | File                                  |
| ---------- | ------------ | ------------------------------------- |
| Hero       | `#home`      | `src/pages/HomePage.tsx`              |
| Services   | `#services`  | `src/pages/HomePage.tsx`              |
| Products   | `#products`  | `src/sections/ProductsSection.tsx`    |
| About Us   | `#about`     | `src/sections/AboutSection.tsx`       |
| Contact    | `#contact`   | `src/sections/ContactSection.tsx`     |

- **Navbar links** scroll to a section (`/#about`) and highlight the section
  currently in view.
- **Category filter**: `/?category=Visiting%20Cards#products` filters the product list.
- **Product details** open in a popup (`src/components/ProductDetailModal.tsx`)
  driven by the URL: `/?product=<product-id>`. This keeps product links shareable.
- **Old URLs** from the earlier multi-page site (`/products`, `/products/<id>`,
  `/about`, `/contact`, `/services`) redirect to the matching section or popup
  (see `src/App.tsx`).

## Project structure

```
index.html              Page shell, SEO meta tags, LocalBusiness schema
public/
  .htaccess             Sends all non-file URLs to index.html (Apache)
  api/enquiry.php       Contact form handler — emails the enquiry
  images/logo.png
  images/printing/      Product photos, one per product (<product-id>.jpg)
src/
  App.tsx               Router, legacy-URL redirects, navbar/footer/popup
  data/services.ts      ALL site content: services, products, business details
  pages/HomePage.tsx    The one page: hero + services + the sections below
  sections/             Products, About and Contact sections
  components/           Navbar, Footer, cards, product popup, WhatsApp button
  lib/seo.ts            Page title/description, scroll-to-section on link click
  lib/productLink.ts    Builds the ?product=<id> link for the popup
image-originals/        Original (uncompressed) product photos — not deployed
```

## Editing content

Almost everything you will want to change is in **`src/data/services.ts`**:

- **Business details** — `BUSINESS` (name, owner, phone, email, address).
- **WhatsApp number** — `WHATSAPP_NUMBER` (country code, no `+` or spaces,
  e.g. `918754089068`).
- **Services** — `SERVICES` (name, icon, description, default options).
  Each service is also a product category.
- **Products** — `ITEMS`, grouped by service name:
  `['Product Name', 'Short description.', { options?, includes? }]`.
  The product id is generated from its name
  (e.g. `Bill Books` → `bill-books`).

### Product photos

Put the photo at `public/images/printing/<product-id>.jpg`, for example
`public/images/printing/bill-books.jpg`. Until a photo exists, the service icon
is shown instead. Keep photos small (around 1200px wide, compressed JPG); keep
the large originals in `image-originals/`.

### Contact form email

Settings are at the top of `public/api/enquiry.php`:

- `ENQUIRY_TO` — the address that receives enquiries.
- `ENQUIRY_FROM` — the sender address. Leave it empty to send as
  `no-reply@<website domain>`. Do not use a Gmail address here; Gmail
  rejects or spam-folders mail that claims to be from gmail.com but is sent by
  the web host.

## Development

Requirements: Node.js 20+ (tested with Node 24).

```bash
npm install
npm run dev         # http://localhost:5173
```

The contact form calls `/api/enquiry.php`. In development Vite forwards `/api`
to `http://localhost:8000`, so to test the form locally run PHP alongside Vite:

```bash
php -S localhost:8000 -t public
```

Other scripts:

```bash
npm run typecheck   # TypeScript check
npm run lint        # ESLint
npm run build       # Production build into dist/
npm run preview     # Serve the built dist/ locally
```

## Deployment (cPanel)

The site is hosted on cPanel (Apache + PHP) in the `paprinters.in` folder.

1. **Build:** `npm run build`. This creates `dist/` with `index.html`,
   `.htaccess`, `api/`, `assets/` and `images/`.
2. **Zip `dist/`.** It must be a real `.zip` file. Git Bash's `tar` writes a
   tar archive even when the name ends in `.zip`, and cPanel then fails with
   *"End-of-central-directory signature not found"*. Use PowerShell instead,
   run from the project folder:

   ```powershell
   Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
   $src = (Resolve-Path dist).Path; $zipPath = "$PWD\dist.zip"
   if (Test-Path $zipPath) { Remove-Item $zipPath }
   $zip = [IO.Compression.ZipFile]::Open($zipPath, 'Create')
   Get-ChildItem $src -Recurse -File -Force |
     Where-Object { $_.Name -ne '.DS_Store' -and $_.FullName -notlike "$src\images\products*" -and $_.Name -ne 'hero-gift-set.jpg' } |
     ForEach-Object {
       $name = 'dist/' + $_.FullName.Substring($src.Length + 1).Replace('\', '/')
       [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $name, 'Optimal')
     }
   $zip.Dispose()
   ```

   The paths must use `/`, not `\`, or Linux `unzip` on the server creates
   files with backslashes in their names. The command also leaves out
   `images/products/` and `hero-gift-set.jpg`: these are old images the site
   no longer uses.
3. **Upload** `dist.zip` to `paprinters.in` in cPanel File Manager and
   **Extract** it. This creates a `dist/` folder.
4. Open `dist/`, select everything (enable *Show Hidden Files* in File Manager
   Settings so `.htaccess` is included) and **Move** it to `paprinters.in`,
   overwriting the old files.
5. Delete the empty `dist/` folder and `dist.zip`.

Each build gives the files in `assets/` new names. Old `index-*.js` and
`index-*.css` files left on the server are unused and can be deleted.

`.htaccess` must be present: it lets links such as `/products/bill-books` load
the site instead of returning a 404.
