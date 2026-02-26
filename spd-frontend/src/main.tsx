import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/index.css";
//se o import do css estiver dando erro quando abrir o projeto, abra o arquivo custom.d.ts, para de dar erro, aparentemente é um bug do typescript
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Template from "./pages/Template";
import Templates from "./pages/Templates";
import Processos from "./pages/Processos";
import NovoProcesso from "./pages/NovoProcesso";
import Perfil from "./pages/Perfil";
import PrivacidadeSeguranca from "./pages/PrivacidadeSeguranca";
import AdministracaoContas from "./pages/AdministracaoContas";
import EditarDocumento from "./pages/EditarDocumento";
import { ToastProvider } from "./components/toast/ToastProvider";


const router = createBrowserRouter([
  {
    element: <AppLayout />, // layout, sidebar
    children: [
      
      {
        //rota template do Cristiano, primeira versão, não está na sidebar
        path: "/template",
        element: <Template />,
      },
      {
        index: true,
        element: <Templates />,
      },
      {
        path: "/processos",
        element: <Processos />,
      },
      {
        path: "/administração-contas",
        element: <AdministracaoContas />,
      },
      {
        path: "/novo-processo",
        element: <NovoProcesso />,
      },
      {
        path: "/perfil",
        element: <Perfil />,
      },
      {
        path: "/privacidade-segurança",
        element: <PrivacidadeSeguranca />,
      },
      {
       
        path: "/documento-template",
        element: <EditarDocumento />,
      },
    ],
  },
]);


export default router;

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  </React.StrictMode>
);