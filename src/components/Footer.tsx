import { Link } from 'react-router-dom'
import PaymentMarks from './PaymentMarks'
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="wordmark">TISETHOR</p>
          <p className="tagline">OWN YOUR PRESENCE</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/shop">SHOP</Link>
          <Link to="/our-story">OUR STORY</Link>
          <Link to="/bag">BAG</Link>
        </nav>
        <p className="demo-note">TISETHOR is a fictional brand. This website is a frontend simulation. No payment is taken and no real order is placed. Prices are demo values.</p>
        <PaymentMarks />
      </div>
    </footer>
  )
}
