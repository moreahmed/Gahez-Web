import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './features/auth/AuthContext'
import Login from './routes/Login'
import BranchPage from './routes/Branch'
import ProtectedRoute from './features/auth/ProtectedRoute'
import Item from './routes/Item'
import { BranchProvider } from './features/restaurant/BranchContext'
import { CartProvider } from './features/cart/CartContext'
import Cart from './routes/Cart'
import CartOverview from './routes/CartOverview'
import Checkout from './routes/Checkout'
import Orders from './routes/Orders'
import Order from './routes/Order'
import DeliverConfirmation from './features/order/DeliverConfirmation'
import Home from './routes/Home'

function App() {

  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>

            <Routes>
              
                <Route path="/" element={
                  <Home/>
                } />

              <Route path="/login" element={<Login />} />

              <Route path="/cart-overview" element={
                <CartOverview />
              } />

              <Route element={<BranchProvider><Outlet /></BranchProvider>}>

              
                <Route path="/branch/:branchId" element={<BranchPage />} />
                <Route path='/item/:itemId' element={
                  <Item />
                } />

                <Route path="/cart/:branchId" element={
                  <Cart />
                } />

                <Route path="/checkout/:branchId" element={
                  <ProtectedRoute>
                    <Checkout />
                  </ProtectedRoute>
                } />

                <Route path="/orders" element={
                  <ProtectedRoute>
                    <Orders />
                  </ProtectedRoute>
                } />

                <Route path='/orders/:orderId' element={
                  <ProtectedRoute>
                    <Order />
                  </ProtectedRoute>
                } />

                <Route path='/order/confirm-delivery/:orderId' element={
                  <ProtectedRoute>
                    <DeliverConfirmation />
                  </ProtectedRoute>
                } />
                
              </Route>
            </Routes>
            
          </CartProvider>

        </AuthProvider>
      </BrowserRouter>
    </>
  )
}

export default App
