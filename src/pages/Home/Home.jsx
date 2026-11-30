import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTruckFast, faRotateLeft, faCreditCard } from '@fortawesome/free-solid-svg-icons'
import { useProdutos } from '../../hooks/useProdutos.js'
import { ListaProdutos } from '../../components/ListaProdutos/ListaProdutos.jsx'
import './Home.css'

const banners = [
    { chamada: 'Nova coleção', titulo: 'Seu estilo, todos os dias.', link: '/categoria/roupas', botao: 'Ver novidades' },
    { chamada: 'Promoções', titulo: 'Até 30% de desconto', link: '/promocoes', botao: 'Ver promoções' },
    { chamada: 'Frete grátis', titulo: 'Em compras acima de R$ 299', link: '/categoria/calcados', botao: 'Ver calçados' }
]

function Home() {
    const { produtos, carregando, erro } = useProdutos()
    const [ordem, setOrdem] = useState('padrao')
    const [bannerAtual, setBannerAtual] = useState(0)

    const banner = banners[bannerAtual]

    const promocoes = produtos.filter((produto) => produto.desconto > 0).slice(0, 4)

    const produtosOrdenados = [...produtos]
    if (ordem === 'menor-preco') {
        produtosOrdenados.sort((a, b) => a.preco - b.preco)
    } else if (ordem === 'maior-preco') {
        produtosOrdenados.sort((a, b) => b.preco - a.preco)
    } else if (ordem === 'nome') {
        produtosOrdenados.sort((a, b) => a.nome.localeCompare(b.nome))
    }

    return (
        <>
            <section className="home-banner">
                <p className="home-banner-chamada">{banner.chamada}</p>
                <h1 className="home-banner-titulo">{banner.titulo}</h1>
                <Link to={banner.link} className="botao">{banner.botao}</Link>

                <div className="home-banner-pontos">
                    {banners.map((item, indice) => (
                        <button
                            key={item.titulo}
                            type="button"
                            className={indice === bannerAtual ? 'home-banner-ponto ativo' : 'home-banner-ponto'}
                            aria-label={`Ver banner ${indice + 1}`}
                            onClick={() => setBannerAtual(indice)}
                        />
                    ))}
                </div>
            </section>

            <div className="pagina">
                <ul className="home-beneficios">
                    <li>
                        <FontAwesomeIcon icon={faTruckFast} />
                        <span>Frete grátis acima de R$ 299</span>
                    </li>
                    <li>
                        <FontAwesomeIcon icon={faRotateLeft} />
                        <span>Primeira troca grátis em até 30 dias</span>
                    </li>
                    <li>
                        <FontAwesomeIcon icon={faCreditCard} />
                        <span>Parcele em até 6x sem juros</span>
                    </li>
                </ul>

                {carregando && <p className="pagina-mensagem">Carregando produtos...</p>}
                {erro && <p className="pagina-erro">{erro}</p>}

                {promocoes.length > 0 && (
                    <section className="home-secao">
                        <div className="home-secao-topo">
                            <h2 className="pagina-titulo">Promoções</h2>
                            <Link to="/promocoes" className="home-ver-mais">Ver todas</Link>
                        </div>
                        <ListaProdutos produtos={promocoes} />
                    </section>
                )}

                {produtos.length > 0 && (
                    <section className="home-secao">
                        <div className="home-secao-topo">
                            <h2 className="pagina-titulo">Todos os produtos</h2>
                            <label className="home-ordenar">
                                Ordenar por
                                <select value={ordem} onChange={(evento) => setOrdem(evento.target.value)}>
                                    <option value="padrao">Destaques</option>
                                    <option value="menor-preco">Menor preço</option>
                                    <option value="maior-preco">Maior preço</option>
                                    <option value="nome">Nome (A-Z)</option>
                                </select>
                            </label>
                        </div>
                        <ListaProdutos produtos={produtosOrdenados} />
                    </section>
                )}
            </div>
        </>
    )
}

export default Home