import { ProductCard } from '../ProductCard/ProductCard.jsx'
import './ListaProdutos.css'

export function ListaProdutos({ produtos }) {
    return (
        <div className="lista-produtos">
            {produtos.map((produto) => (
                <ProductCard key={produto.id} produto={produto} />
            ))}
        </div>
    )
}