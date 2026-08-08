# AIOUNAWAN - Fast Food & Online Food Ordering Website

A modern, high-performance, responsive fast-food restaurant website built for **AIOUNAWAN**. Includes an interactive online menu, value deals, special offers, gallery, search and category filtering, shopping cart, and a seamless **WhatsApp online ordering engine**.

---

## 🚀 Key Features

* **Instant WhatsApp Ordering System:** Auto-formats customer name, phone number, delivery address, order items, quantities, subtotal, and total into a clean WhatsApp message (`https://wa.me/923016756225`).
* **Interactive Online Menu:** Filter food items by category (*Burgers, Pizza, Shawarma & Wraps, Fried Chicken, Fries, Sandwiches, Drinks*) with real-time keyword search.
* **Shopping Cart Drawer:** Slide-over cart with quantity adjusters, Delivery vs. Pickup selection, and instant subtotal calculation.
* **Special Deals & Combos:** Family, Couple, Pizza, and Student value bundles with discount badges.
* **Food Gallery:** Image grid with category filters and full-screen Lightbox modal preview.
* **Centralized Configuration:** All business details, prices, menu items, WhatsApp number, opening hours, and social media links are centralized in editable TypeScript files.
* **Mobile-First & Fully Responsive:** Optimized for mobile phones, tablets, and desktop displays with smooth scrolling and animations.
* **SEO & Social Media Ready:** Pre-configured with meta tags, Open Graph card previews, and fast loading performance.

---

## 🛠️ Technology Stack

* **Framework:** React 19 + TypeScript
* **Build Tool:** Vite 6
* **Styling:** Tailwind CSS v4
* **Animations:** Motion (`motion/react`)
* **Icons:** Lucide React
* **Deployment:** GitHub + Vercel compatible

---

## ⚙️ Local Development Setup

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/aiounawan-fast-food.git
cd aiounawan-fast-food
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 4. Build for Production
```bash
npm run build
```

---

## ⚙️ Environment Variables

Copy `.env.example` to `.env` if needed:
```bash
cp .env.example .env
```
* **Note:** For this WhatsApp ordering system, no backend API keys or database secrets are required. All order processing operates through WhatsApp redirect URLs.

---

## ✏️ How to Customise / Edit Restaurant Information

All editable business details are isolated in dedicated data/config files inside `/src/`:

### 1. Restaurant Name, WhatsApp Number & Opening Hours
📁 **`src/config/restaurantConfig.ts`**
* Change **`name`** (e.g. `'AIOUNAWAN'`)
* Change **`whatsappNumberDisplay`** (e.g. `'0301-6756225'`)
* Change **`whatsappNumberFormatted`** (e.g. `'923016756225'`)
* Change **`currency`** (e.g. `'Rs.'`)
* Change **`deliveryFee`** (e.g. `150`)
* Edit **`openingHours`** array
* Edit **`socials`** links

### 2. Menu Items & Prices
📁 **`src/data/menuData.ts`**
Each item contains:
```typescript
{
  id: 'b1',
  name: 'Zinger Burger',
  category: 'Burgers',
  description: 'Crispy fried chicken breast fillet...',
  price: 450,
  originalPrice: 500,
  image: 'https://images.unsplash.com/...',
  popular: true,
  spicy: true,
  available: true,
}
```
* Add new items or modify names, descriptions, prices (in Rs.), and Unsplash or custom image URLs.

### 3. Special Deals & Offers
📁 **`src/data/offersData.ts`**
* Modify combo titles, items list, original prices, and discounted prices.

### 4. Food Gallery Images
📁 **`src/data/galleryData.ts`**
* Update gallery photo URLs and category tags.

### 5. Customer Reviews
📁 **`src/data/reviewsData.ts`**
* Update sample customer testimonials and ratings.

---

## 📤 How to Push to GitHub

1. Create a new repository on [GitHub](https://github.com/new).
2. Run the following commands in your project directory:

```bash
git init
git add .
git commit -m "Initial commit - AIOUNAWAN Fast Food Website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aiounawan-fast-food.git
git push -u origin main
```

---

## 🌐 How to Deploy to Vercel

1. Log in to [Vercel](https://vercel.com).
2. Click **Add New** → **Project**.
3. Import your **`aiounawan-fast-food`** repository from GitHub.
4. Keep default settings:
   * **Framework Preset:** Vite
   * **Build Command:** `npm run build` or `vite build`
   * **Output Directory:** `dist`
5. Click **Deploy**. Vercel will build and launch your live site with an automatic SSL certificate!

---

## 📄 License

© 2026 AIOUNAWAN. All Rights Reserved.
