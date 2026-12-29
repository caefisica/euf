import { createRouter, intentPreload } from "@solidjs/router";
import { lazy } from "solid-js";

export const Router = createRouter({
  routes: [
    { path: "/", component: lazy(() => import("./pages/home.tsx")) },
    { path: "/examen", component: lazy(() => import("./pages/exam.tsx")) },
    { path: "/areas/:area", component: lazy(() => import("./pages/area.tsx")) },
    { path: "/pruebas/:paper", component: lazy(() => import("./pages/paper.tsx")) },
    { path: "/pruebas/:paper/:code", component: lazy(() => import("./pages/question.tsx")) },
    { path: "/repaso", component: lazy(() => import("./pages/review.tsx")) },
    { path: "/simulacros/:paper", component: lazy(() => import("./pages/mock.tsx")) },
    { path: "/teoria/:topic", component: lazy(() => import("./pages/theory.tsx")) },
    { path: "/formulario", component: lazy(() => import("./pages/formulas.tsx")) },
    { path: "/cuenta", component: lazy(() => import("./pages/account.tsx")) },
    { path: "*404", component: lazy(() => import("./pages/not-found.tsx")) },
  ],
  preloadLinks: intentPreload(),
});

export const { paths } = Router;
