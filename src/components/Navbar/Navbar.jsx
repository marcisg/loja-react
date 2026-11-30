import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart, faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { faUser } from '@fortawesome/free-regular-svg-icons'
import { MenuCategorias } from '../MenuCategorias/MenuCategorias.jsx'
import { categorias } from '../../data/categorias.js'
import { useCart } from '../../hooks/useCart.js'
import { useAuth } from '../../hooks/useAuth.js'
import './Navbar.css'

export function Navbar() {
    const [termo, setTermo] = useState('')
    const navigate = useNavigate()
    const { quantidadeItens } = useCart()
    const { usuario, sair } = useAuth()

    function buscar(evento) {
        evento.preventDefault()

        if (termo.trim() === '') {
            return
        }

        navigate(`/busca?termo=${termo.trim()}`)
    }

    return (
        <header className="navbar">
            <Link to="/" className="navbar-logo">
                <p>Vibe Store</p>
                <p className="navbar-slogan">Seu estilo, todos os dias</p>
            </Link>

            <div className="navbar-centro">
                <form className="navbar-busca" onSubmit={buscar}>
                    <input
                        type="search"
                        aria-label="Buscar produtos"
                        placeholder="Buscar produtos"
                        value={termo}
                        onChange={(evento) => setTermo(evento.target.value)}
                    />
                    <button type="submit">Buscar</button>
                </form>

                <nav className="navbar-menu">
                    <MenuCategorias />
                    <ul className="navbar-categorias">
                        {categorias.map((categoria) => (
                            <li key={categoria.slug}>
                                <Link to={`/categoria/${categoria.slug}`}>{categoria.nome}</Link>
                            </li>
                        ))}
                        <li><Link to="/promocoes">Promoções</Link></li>
                    </ul>
                </nav>
            </div>

            <div className="navbar-icones">
                <Link to="/favoritos" aria-label="Favoritos">
                    <FontAwesomeIcon icon={faHeart} />
                </Link>

                <div className="navbar-conta">
                    <FontAwesomeIcon icon={faUser} />
                    {usuario ? (
                        <div className="navbar-conta-links">
                            <span>Olá, {usuario.nome.split(' ')[0]}</span>
                            <button type="button" onClick={sair}>Sair</button>
                        </div>
                    ) : (
                        <div className="navbar-conta-links">
                            <Link to="/login">Entrar</Link>
                            <Link to="/cadastro">Cadastrar</Link>
                        </div>
                    )}
                </div>

                <Link to="/carrinho" className="navbar-carrinho" aria-label={`Carrinho com ${quantidadeItens} itens`}>
                    <FontAwesomeIcon icon={faCartShopping} />
                    {quantidadeItens > 0 && (
                        <span className="navbar-badge">{quantidadeItens}</span>
                    )}
                </Link>
            </div>
        </header>
    )
}