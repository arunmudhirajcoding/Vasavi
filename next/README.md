# Vasavi Shopping Mall (Next.js)

    pnpm install && pnpm dev

## Hero background
1. `public/media/hero.mp4` (+ optional `.webm`): AI-generated video of a woman in a saree. Keep it under about 6 MB, 1080p, 8 to 12 s loop, no audio.
2. `public/media/hero-fallback.jpg` is currently one of the client photos. Replace it with the AI image. 
The video only replaces the image once it can play. If it is missing, errors, the visitor prefers reduced motion or has data-saver on, the image stays.

## Structure
`src/lib/shopApp.js` holds the ported shop (hash routes, cart, wishlist, checkout, orders, GSAP). Next step: split it into React components and real routes (`/collections/[slug]`, `/products/[slug]`).
