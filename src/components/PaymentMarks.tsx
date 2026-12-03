/* Decorative demo marks drawn in our own line language. Not official logos. No payment is taken. */
export default function PaymentMarks() {
  return (
    <div className="pay-marks" role="group" aria-label="Accepted payment methods (demo only)">
      <p className="pay-label" aria-hidden="true">PAYMENT METHODS (DEMO ONLY)</p>
      <div className="pay-row">
      <svg viewBox="0 0 64 40" width="64" height="40" fill="none" stroke="#C9C9D2" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Visa (drawn mark)" focusable="false">
        <title>Visa (drawn mark)</title>
        <rect x=".5" y=".5" width="63" height="39" rx="6"/><path d="M13 14L17.5 26L22 14M26.5 14V26M36.5 15C36 12.5 30 12.5 30 16C30 19.5 37 19.5 37 23C37 26.5 31 26.5 30 24M40.5 26L45.5 14L50.5 26M42.5 22H48.5"/>
      </svg>
      <svg viewBox="0 0 64 40" width="64" height="40" fill="none" stroke="#C9C9D2" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Mastercard (drawn mark)" focusable="false">
        <title>Mastercard (drawn mark)</title>
        <rect x=".5" y=".5" width="63" height="39" rx="6"/><circle cx="25.5" cy="20" r="11"/><circle cx="38.5" cy="20" r="11"/>
      </svg>
      <svg viewBox="0 0 64 40" width="64" height="40" fill="none" stroke="#C9C9D2" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="American Express (drawn mark)" focusable="false">
        <title>American Express (drawn mark)</title>
        <rect x=".5" y=".5" width="63" height="39" rx="6"/><rect x="9.5" y="11.5" width="45" height="17" rx="2"/><path d="M13.25 24L16.25 16L19.25 24M14.25 21.5H18.25M22.75 24V16L26.25 20.5L29.75 16V24M38.25 16H33.25V24H38.25M33.25 20H37.25M41.75 16L47.75 24M47.75 16L41.75 24"/>
      </svg>
      <svg viewBox="0 0 64 40" width="64" height="40" fill="none" stroke="#C9C9D2" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Generic card (drawn mark)" focusable="false">
        <title>Generic card (drawn mark)</title>
        <rect x=".5" y=".5" width="63" height="39" rx="6"/><rect x="11.5" y="9.5" width="41" height="21" rx="3"/><path d="M11.5 16H52.5"/><rect x="15.5" y="21" width="8" height="5" rx="1"/><path d="M40 24H48" opacity=".6"/>
      </svg>
      </div>
    </div>
  )
}
