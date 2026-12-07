export function PaymentMethods() {
  return <div className="paddle-payment-methods">
    <ul aria-label="Payment methods available through Paddle on eligible devices" className="paddle-payment-method-list">
      {["VISA", "Mastercard", "PayPal", "Apple Pay"].map(method => <li key={method} className="paddle-payment-method">{method}</li>)}
    </ul>
    <p className="paddle-payment-method-note">Payment methods vary by location and device.</p>
  </div>;
}
