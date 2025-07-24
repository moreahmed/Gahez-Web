import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './features/auth/AuthContext'
import Login from './routes/Login'
import BranchPage from './routes/Branch'
import ProtectedRoute from './features/auth/ProtectedRoute'
import Item from './routes/Item'

function App() {

  return (
    <>
      <BrowserRouter>
        <AuthProvider>


            <Routes>
              
                <Route path="/" element={
                  <ProtectedRoute>
                    <div>Home Page</div>
                  </ProtectedRoute>
                } />

              <Route path="/login" element={<Login />} />
              <Route path="/branch/:branchId" element={<BranchPage />} />
              <Route path='/item/:itemId' element={
                  <Item />
              } />
            </Routes>


        </AuthProvider>
      </BrowserRouter>
    </>
  )
}

export default App
