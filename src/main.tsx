import { initializePaddleTransactionLink, installStaticPurchaseButtons } from "./paddleCheckout";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

initializePaddleTransactionLink();

import "./purchase.css";
installStaticPurchaseButtons(() => {});
