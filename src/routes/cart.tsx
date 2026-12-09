import { createFileRoute } from "@tanstack/react-router";
import Cart from "@/components/pages/Cart";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Tu carrito — Ropa de Youtumundial" },
      { name: "description", content: "Revisa tu carrito y finaliza tu compra." },
      { property: "og:title", content: "Tu carrito — Ropa de Youtumundial" },
      { property: "og:description", content: "Revisa tu carrito y finaliza tu compra." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Cart,
});
