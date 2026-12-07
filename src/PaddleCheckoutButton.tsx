import { useRef, useState } from "react";
import { openPaddleLiveCheckout, paddlePrimaryVisible, paddleProductionPreview } from "./paddleCheckout";

export default function PaddleCheckoutButton() {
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
    <button type="button" disabled={paddleProductionPreview || busy} onClick={handleClick} className="button paddle-primary-button">
      {busy ? "Opening checkout…" : "Buy Computora Bundle — $34.99"}
    </button>
    {status && <p role="status" aria-live="polite">{status}</p>}
    {paddleProductionPreview && <p role="status">Local design preview. Payments are disabled.</p>}
  </>;
}
