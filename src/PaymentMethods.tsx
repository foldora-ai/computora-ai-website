export function PaymentMethods() {
  return <div className="purchase-methods">
    <ul aria-label="Supported payment methods on eligible devices">
      {[["visa", "Visa"], ["mastercard", "Mastercard"], ["paypal", "PayPal"], ["apple-pay", "Apple Pay"]].map(([file, name]) => <li key={file}><img src={`/payment-methods/${file}.svg`} alt={name} width="36" height="24" /></li>)}
    </ul>
    <p>Availability depends on your device and location.</p>
  </div>;
}
