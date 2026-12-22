import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("historia", "routes/history.tsx"),
  route("cardapio", "routes/menu.tsx"),
  route("galeria", "routes/gallery.tsx"),
  route("reservas", "routes/reservation.tsx"),
  route("contato", "routes/contact.tsx"),
  route("politicas", "routes/policies.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
