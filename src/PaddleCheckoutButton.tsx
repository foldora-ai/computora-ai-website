import { useRef, useState, type ReactNode } from "react";
import { openPaddleLiveCheckout, paddlePrimaryVisible, paddleProductionPreview } from "./paddleCheckout";

export default function PaddleCheckoutButton({ location = "pricing", className, children }: { location?: string; className?: string; children?: ReactNode } = {}) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const opening = useRef(false);
  if (!paddlePrimaryVisible) return null;
  async function handleClick() {
    if (paddleProductionPreview || opening.current) return;
    opening.current = true; setBusy(true); setStatus("");
    try {
      await openPaddleLiveCheckout(setStatus);

    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Checkout could not open. Please choose Gumroad or PayPal below.");
    } finally { opening.current = false; setBusy(false); }
  }
  return <>
    <button type="button" disabled={paddleProductionPreview || busy} onClick={handleClick} className={className || "button paddle-primary-button"}>
      {busy ? "Opening checkout…" : children || "Buy Bundle — $34.99"}
    </button>
    {status && <p role="status" aria-live="polite" className={location === "pricing" ? undefined : "purchase-notice"}>{status}</p>}
    {paddleProductionPreview && <p role="status">Local design preview. Payments are disabled.</p>}
  </>;
}
