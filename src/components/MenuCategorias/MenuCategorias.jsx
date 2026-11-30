import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark, faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons'
import { categorias } from '../../data/categorias.js'
import './MenuCategorias.css'

export function MenuCategorias() {
    const [aberto, setAberto] = useState(false)
    const [categoriaAberta, setCategoriaAberta] = useState(null)

    function alternarMenu() {
        setAberto(!aberto)
        setCategoriaAberta(null)
    }

    function alternarCategoria(slug) {
        if (categoriaAberta === slug) {
            setCategoriaAberta(null)
        } else {
            setCategoriaAberta(slug)
        }
    }

    function fecharMenu() {
        setAberto(false)
        setCategoriaAberta(null)
    }

    return (
        <div className="menu">
            <button
                type="button"
                className="menu-botao"
                aria-label="Menu de categorias"
                aria-expanded={aberto}
                onClick={alternarMenu}
            >
                <FontAwesomeIcon icon={aberto ? faXmark : faBars} />
            </button>

            {aberto && (
                <ul className="menu-painel">
                    {categorias.map((categoria) => (
                        <li key={categoria.slug}>
                            <button
                                type="button"
                                className="menu-categoria"
                                aria-expanded={categoriaAberta === categoria.slug}
                                onClick={() => alternarCategoria(categoria.slug)}
                            >
                                {categoria.nome}
                                <FontAwesomeIcon icon={categoriaAberta === categoria.slug ? faChevronUp : faChevronDown} />
                            </button>

                            {categoriaAberta === categoria.slug && (
                                <ul className="menu-submenu">
                                    <li>
                                        <Link to={`/categoria/${categoria.slug}`} onClick={fecharMenu}>Ver tudo</Link>
                                    </li>
                                    {categoria.subcategorias.map((subcategoria) => (
                                        <li key={subcategoria}>
                                            <Link to={`/categoria/${categoria.slug}?sub=${subcategoria}`} onClick={fecharMenu}>
                                                {subcategoria}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                    <li>
                        <Link to="/promocoes" className="menu-categoria" onClick={fecharMenu}>Promoções</Link>
                    </li>
                </ul>
            )}
        </div>
    )
}