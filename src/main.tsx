import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Relatorios } from "./Pages/Relatorios/Relatorios.tsx";
import { Lancamentos } from "./Pages/Lancamentos/Lancamentos.tsx";
import { Categorias } from "./Pages/Categorias/Categorias.tsx";
import { NovoLancamento } from "./Pages/NovoLancamento/NovoLancamento.tsx"

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [{ index: true, element: <Relatorios /> },
      {path: "lancamentos", element: <Lancamentos/>},
      { path: "categorias", element: <Categorias /> },
      { path: "novo-lancamento", element: <NovoLancamento /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
