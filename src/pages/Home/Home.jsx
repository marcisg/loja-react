import { useProdutos } from '../../hooks/useProdutos.js'
import { ProductCard } from '../../components/ProductCard/ProductCard.jsx'
import './Home.css'

function Home() {
    const { produtos, carregando, erro } = useProdutos()

    return (
        <div className="home">
            <h1 className="home-titulo">Produtos</h1>

            {carregando && <p>Carregando produtos...</p>}
            {erro && <p className="home-erro">{erro}</p>}

            <div className="home-grade">
                {produtos.map((produto) => (
                    <ProductCard key={produto.id} produto={produto} />
                ))}
            </div>
        </div>
    )
}

export default Home