import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout/Layout.jsx'
import Home from './pages/Home/Home.jsx'
import ProductPage from './pages/ProductPage/ProductPage.jsx'
import CartPage from './pages/CartPage/CartPage.jsx'
import Login from './pages/Login/Login.jsx'
import Cadastro from './pages/Cadastro/Cadastro.jsx'
import Categoria from './pages/Categoria/Categoria.jsx'
import Promocoes from './pages/Promocoes/Promocoes.jsx'
import Busca from './pages/Busca/Busca.jsx'
import NaoEncontrado from './pages/NaoEncontrado/NaoEncontrado.jsx'
import './App.css'

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/produto/:id" element={<ProductPage />} />
                <Route path="/carrinho" element={<CartPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/cadastro" element={<Cadastro />} />
                <Route path="/categoria/:nome" element={<Categoria />} />
                <Route path="/promocoes" element={<Promocoes />} />
                <Route path="/busca" element={<Busca />} />
                <Route path="*" element={<NaoEncontrado />} />
            </Route>
        </Routes>
    )
}

export default App