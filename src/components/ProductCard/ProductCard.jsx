import { Link } from 'react-router-dom'
import { formatarPreco } from '../../utils/formatar.js'
import './ProductCard.css'

export function ProductCard({ produto }) {
    return (
        <Link to={`/produto/${produto.id}`} className="card">
            <div className="card-imagem">
                <img src={produto.imagens[0]} alt={produto.nome} />
                {produto.desconto > 0 && (
                    <span className="card-desconto">-{produto.desconto}%</span>
                )}
            </div>

            <div className="card-info">
                <p className="card-nome">{produto.nome}</p>
                {produto.desconto > 0 && (
                    <p className="card-preco-antigo">{formatarPreco(produto.precoOriginal)}</p>
                )}
                <p className="card-preco">{formatarPreco(produto.preco)}</p>
            </div>
        </Link>
    )
}