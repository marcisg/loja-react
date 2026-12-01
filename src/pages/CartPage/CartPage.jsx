import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart.js'
import { useAuth } from '../../hooks/useAuth.js'
import { CartItem } from '../../components/CartItem/CartItem.jsx'
import { formatarPreco } from '../../utils/formatar.js'
import './CartPage.css'

function CartPage() {
    const { itens, alterarQuantidade, removerItem, limparCarrinho, quantidadeItens, subtotal, descontos, total } = useCart()
    const { usuario } = useAuth()
    const navigate = useNavigate()

    // Guarda o pedido finalizado (null enquanto não finalizou)
    const [pedido, setPedido] = useState(null)

    const freteGratis = total >= 299

    function finalizarCompra() {

        //funcao para validar se passou de 100, caso passou nao pode fechar a compra
        /*if(total < 100){
            alert("O valor do pedido não pode ser maior que R$100,00. Por favor, remova alguns itens do carrinho.")
            return
        }*/

        if (!usuario) {
            navigate('/login', { state: { voltarPara: '/carrinho' } })
            return
        }

        setPedido({ nome: usuario.nome.split(' ')[0], total: total })
        limparCarrinho()
    }

    if (pedido) {
        return (
            <div className="carrinho-pagina carrinho-vazio">
                <h1 className="carrinho-titulo">Compra finalizada!</h1>
                <p>Obrigada, {pedido.nome}! Seu pedido de {formatarPreco(pedido.total)} está aguardando pagamento.</p>
                <Link to="/" className="botao">Voltar para a loja</Link>
            </div>
        )
    }

    if (itens.length === 0) {
        return (
            <div className="carrinho-pagina carrinho-vazio">
                <h1 className="carrinho-titulo">Carrinho</h1>
                <p>Seu carrinho está vazio.</p>
                <Link to="/" className="botao">Continuar comprando</Link>
            </div>
        )
    }

    return (
        <div className="carrinho-pagina">
            <h1 className="carrinho-titulo">Carrinho</h1>

            <div className="carrinho">
                <div className="carrinho-lista">
                    {itens.map((item) => (
                        <CartItem
                            key={item.chave}
                            item={item}
                            onAlterarQuantidade={alterarQuantidade}
                            onRemover={removerItem}
                        />
                    ))}

                    <button type="button" className="carrinho-limpar" onClick={limparCarrinho}>
                        Esvaziar carrinho
                    </button>
                </div>

                <aside className="carrinho-resumo">
                    <h2 className="carrinho-resumo-titulo">Resumo da compra</h2>

                    <div className="carrinho-linha">
                        <span>Subtotal ({quantidadeItens} {quantidadeItens === 1 ? 'item' : 'itens'})</span>
                        <span>{formatarPreco(subtotal)}</span>
                    </div>
                    <div className="carrinho-linha carrinho-desconto">
                        <span>Descontos</span>
                        <span>- {formatarPreco(descontos)}</span>
                    </div>
                    <div className="carrinho-linha">
                        <span>Frete</span>
                        <span>{freteGratis ? 'Grátis' : 'Calculado na entrega'}</span>
                    </div>
                    <div className="carrinho-linha carrinho-total">
                        <span>Total</span>
                        <span>{formatarPreco(total)}</span>
                    </div>

                    {!freteGratis && (
                        <p className="carrinho-aviso">
                            Faltam {formatarPreco(299 - total)} para ganhar frete grátis.
                        </p>
                    )}

                    <button type="button" className="botao" onClick={finalizarCompra}>Finalizar compra</button>
                    <button type="button" className="botao-secundario" onClick={() => navigate('/')}>Continuar comprando</button>
                </aside>
            </div>
        </div>
    )
}

export default CartPage