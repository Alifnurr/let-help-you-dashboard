# Online E-Commerce Shop Transformation Plan

Convert the existing student registration system into a modern, responsive online e-commerce shop.

## 1. Technical Foundation
- Maintain React 19 + Vite + Tailwind CSS + Shadcn UI
- Continue using state-based routing (`useState` for `currentPage`) for consistency
- Utilize Lucide-React for icons and Framer Motion for animations

## 2. Core Data Models (`src/lib/types.ts`)
- `Product`: id, name, description, price, category, image, rating, stock
- `CartItem`: Product + quantity
- `User`: Profile information (extended for shipping)
- Categories: Electronics, Fashion, Home, Accessories

## 3. Navigation & Layout
- **Navbar**: Logo, Search, Shop, Categories, Cart (with badge), User Account
- **Footer**: Brand info, Quick links, Categories, Newsletter, Contact info

## 4. Pages to Implement
- **Home (`src/pages/Home.tsx`)**: Hero section, Featured categories, Trending products, Promotions
- **Products (`src/pages/Products.tsx`)**: Grid view of all products, category filters, sorting
- **Product Detail (`src/pages/ProductDetail.tsx`)**: Detailed view, images, specs, "Add to Cart" functionality
- **Cart (`src/pages/Cart.tsx`)**: List of items, quantity adjustment, remove items, order summary
- **Checkout (`src/pages/Checkout.tsx`)**: Shipping info, Payment method placeholder, Order summary, Place order

## 5. Implementation Steps
1.  **Cleanup**: Remove `Register.tsx`, `Dashboard.tsx`, `Admin.tsx`, `Login.tsx`.
2.  **Types**: Update `src/lib/types.ts` with e-commerce interfaces.
3.  **State Management**: Update `src/App.tsx` to handle `cart` state and navigation logic.
4.  **Components**: Update `Navbar.tsx` and `Footer.tsx`.
5.  **Home Page**: Redesign `Home.tsx` for shopping.
6.  **Shop Pages**: Create `Products.tsx`, `ProductDetail.tsx`, `Cart.tsx`, and `Checkout.tsx`.
7.  **Validation**: Ensure build passes and navigation is seamless.
