import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Stub from './pages/Stub'
import { bySlug } from './data/products'
import { useParams } from 'react-router-dom'

function ProductStub() {
  const { slug } = useParams()
  const p = bySlug(slug)
  return p ? <Stub title={p.name} note={`${p.descriptor} Product page arrives in step 4.`} /> : <Stub title="Page not found" note="This page does not exist." />
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Stub title="Home" note="Home and the temple intro arrive in step 3." />} />
        <Route path="shop" element={<Stub title="The Collection" note="Shop arrives in step 4." />} />
        <Route path="products/:slug" element={<ProductStub />} />
        <Route path="our-story" element={<Stub title="Our Story" note="Arrives in step 6." />} />
        <Route path="bag" element={<Stub title="The Bag" note="Arrives in step 5." />} />
        <Route path="checkout" element={<Stub title="Checkout" note="Arrives in step 5." />} />
        <Route path="order-confirmation" element={<Stub title="Order Confirmation" note="Arrives in step 6." />} />
        <Route path="*" element={<Stub title="Page not found" note="This page does not exist." />} />
      </Route>
    </Routes>
  )
}
