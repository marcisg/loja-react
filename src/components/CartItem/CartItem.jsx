import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan } from '@fortawesome/free-regular-svg-icons'
import { formatarPreco } from '../../utils/formatar.js'
import './CartItem.css'

export function CartItem({ item, onAlterarQuantidade, onRemover }) {
    return (
        <div className="item">
            <Link to={`/produto/${item.id}`} className="item-imagem">
                <img src={item.imagem} alt={item.nome} />
            </Link>

            <div className="item-info">
                <Link to={`/produto/${item.id}`} className="item-nome">{item.nome}</Link>
                <p className="item-opcoes">Tamanho: {item.tamanho} | Cor: {item.cor}</p>
                <p className="item-preco">{formatarPreco(item.preco)}</p>
            </div>

            <div className="item-quantidade">
                <button
                    type="button"
                    aria-label="Diminuir quantidade"
                    onClick={() => onAlterarQuantidade(item.chave, item.quantidade - 1)}
                    disabled={item.quantidade === 1}
                >
                    −
                </button>
                <span aria-label="Quantidade">{item.quantidade}</span>
                <button
                    type="button"
                    aria-label="Aumentar quantidade"
                    onClick={() => onAlterarQuantidade(item.chave, item.quantidade + 1)}
                    
                >
                    +
                </button>
            </div>

            <p className="item-total">{formatarPreco(item.preco * item.quantidade)}</p>

            <button
                type="button"
                className="item-remover"
                aria-label={`Remover ${item.nome}`}
                onClick={() => onRemover(item.chave)}
                /*onClick={() =>{ 
                    confirm(`Tem certeza que deseja remover ${item.nome} do carrinho?`) &&
                    onRemover(item.chave)
                }}*/
            >

                
                <FontAwesomeIcon icon={faTrashCan} />
            </button>
        </div>
    )
}