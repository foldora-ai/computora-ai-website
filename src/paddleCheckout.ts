type LivePaddleApi = {
  Initialize: (options: { token: string; checkout?: { settings: { displayMode: "overlay"; variant: "one-page" } }; eventCallback: (event: { name: string }) => void }) => void;
  Checkout: { open: (options: { items: Array<{ priceId: string; quantity: number }> } | { transactionId: string }) => void };
};

// Only a public browser token belongs here; never use a server API key.
const token = (import.meta.env?.VITE_PADDLE_LIVE_CLIENT_TOKEN || "").trim();
const priceId = (import.meta.env?.VITE_PADDLE_LIVE_PRICE_BUNDLE || "").trim();
const browser = typeof window !== "undefined";
const loopback = browser && ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
export const paddleProductionPreview = import.meta.env?.DEV && import.meta.env?.MODE === "paddle-production-preview" && loopback;
export const paddleLiveReady = import.meta.env?.VITE_PADDLE_LIVE_ENABLED === "true" &&
  import.meta.env?.MODE !== "paddle-sandbox" && !paddleProductionPreview && browser &&
  window.location.protocol === "https:" && ["computoraai.com", "www.computoraai.com"].includes(window.location.hostname) &&
  /^live_[A-Za-z0-9_]+$/.test(token) && /^pri_[a-z0-9]{26}$/.test(priceId);
export const paddlePrimaryVisible = paddleLiveReady || paddleProductionPreview;

let loading: Promise<void> | undefined;
let initialization: Promise<LivePaddleApi> | undefined;
let initialized = false;
let notify: ((message: string) => void) | undefined;

function transactionLink(): string | null {
  const values = browser ? new URLSearchParams(window.location.search).getAll("_ptxn") : [];
  if (!values.length) return null;
  if (values.length !== 1 || !/^txn_[a-z0-9]{26}$/.test(values[0])) throw new Error("This payment link is invalid. Please contact support or use the purchase options below.");
  return values[0];
}

async function ensurePaddle(): Promise<LivePaddleApi> {
  if (!paddleLiveReady) throw new Error("Paddle checkout is not available. Please choose Gumroad or PayPal.");
  if (initialization) return initialization;
  initialization = (async () => {
    if (!loading) {
      loading = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => {
          script.remove(); loading = undefined;
          reject(new Error("Paddle could not load. Please retry or use Gumroad or PayPal below."));
        };
        document.head.append(script);
      });
    }
    await loading;
    const paddle = (window as unknown as { Paddle?: LivePaddleApi }).Paddle;
    if (!paddle) { loading = undefined; throw new Error("Paddle is unavailable. Please use Gumroad or PayPal below."); }
    if (!initialized) {
      // Fresh pages use Paddle's default LIVE environment, with no Sandbox imports.
      // Paddle itself opens _ptxn links at initialization. Do not replace their items.
      paddle.Initialize({ token, checkout: { settings: { displayMode: "overlay", variant: "one-page" } }, eventCallback: event => {
        if (event.name === "checkout.completed") notify?.("Checkout completed. Your license details will be delivered instantly by email after successful payment. The receipt is separate from the license email.");
        if (event.name === "checkout.payment.failed" || event.name === "checkout.error") notify?.("Checkout could not be completed. Please retry or choose another payment option.");
      }});
      initialized = true;
    }
    return paddle;
  })();
  try { return await initialization; }
  catch (error) { initialization = undefined; throw error; }
}

export async function openPaddleLiveCheckout(onStatus: (message: string) => void): Promise<void> {
  const transactionId = transactionLink();
  const wasInitialized = initialized;
  notify = onStatus;
  const paddle = await ensurePaddle();
  if (transactionId) {
    if (wasInitialized) paddle.Checkout.open({ transactionId });
  } else {
    paddle.Checkout.open({ items: [{ priceId, quantity: 1 }] });
  }
}

export function initializePaddleTransactionLink(): void {
  if (!paddleLiveReady || !new URLSearchParams(window.location.search).has("_ptxn")) return;
  const status = document.createElement("p");
  status.setAttribute("role", "status");
  status.style.cssText = "margin:0;padding:16px;text-align:center;font:inherit";
  status.textContent = "Your license details will be delivered instantly by email after successful payment.";
  document.body.append(status);
  notify = message => { status.textContent = message; };
  try {
    transactionLink();
    void ensurePaddle().catch(error => {
      status.textContent = error instanceof Error ? error.message : "Checkout could not load. Please use another payment option or contact support.";
    });
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : "Invalid payment link.";
  }
}

// Bind only the static homepage mirror; React purchase buttons use their own handler.
export function installStaticPurchaseButtons(onIntent: () => void): void {
  if (!paddleLiveReady) {
    document.querySelectorAll<HTMLElement>("[data-paddle-buy]").forEach(button => { button.hidden = true; });
    return;
  }
  document.addEventListener("click", async event => {
    const target = event.target instanceof Element ? event.target.closest<HTMLButtonElement>("button[data-paddle-buy]") : null;
    if (!target || target.disabled) return;
    event.preventDefault(); target.disabled = true;
    const status = document.createElement("p"); status.setAttribute("role", "status");
    target.closest("[data-purchase-summary]")?.append(status);
    try { await openPaddleLiveCheckout(message => { status.textContent = message; }); onIntent(); }
    catch (error) { status.textContent = error instanceof Error ? error.message : "Please use PayPal or Gumroad, or contact support."; }
    finally { target.disabled = false; }
  });
}
