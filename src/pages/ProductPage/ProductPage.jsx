import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useProdutos } from '../../hooks/useProdutos.js'
import { formatarPreco } from '../../utils/formatar.js'
import './ProductPage.css'

function ProductPage() {
    const { id } = useParams()
    const { produtos, carregando, erro } = useProdutos()
    const [imagemAtual, setImagemAtual] = useState(0)

    if (carregando) {
        return <p className="produto-mensagem">Carregando produto...</p>
    }

    if (erro) {
        return <p className="produto-mensagem">{erro}</p>
    }

    const produto = produtos.find((item) => item.id === Number(id))

    if (!produto) {
        return (
            <div className="produto-mensagem">
                <p>Produto não encontrado.</p>
                <Link to="/">Voltar para o início</Link>
            </div>
        )
    }

    // Se a posição guardada não existir neste produto, usa a primeira foto
    const imagemPrincipal = produto.imagens[imagemAtual] || produto.imagens[0]

    return (
        <div className="produto">
            <div className="produto-galeria">
                {produto.imagens.length > 1 && (
                    <div className="produto-miniaturas">
                        {produto.imagens.map((imagem, indice) => (
                            <button
                                key={imagem}
                                type="button"
                                className={indice === imagemAtual ? 'produto-miniatura ativa' : 'produto-miniatura'}
                                aria-label={`Ver foto ${indice + 1}`}
                                onClick={() => setImagemAtual(indice)}
                            >
                                <img src={imagem} alt="" />
                            </button>
                        ))}
                    </div>
                )}
                <img src={imagemPrincipal} alt={produto.nome} className="produto-imagem" />
            </div>

            <div className="produto-info">
                <p className="produto-categoria">{produto.subcategoria}</p>
                <h1 className="produto-nome">{produto.nome}</h1>

                <div className="produto-precos">
                    {produto.desconto > 0 && (
                        <span className="produto-preco-antigo">{formatarPreco(produto.precoOriginal)}</span>
                    )}
                    <span className="produto-preco">{formatarPreco(produto.preco)}</span>
                    {produto.desconto > 0 && (
                        <span className="produto-desconto">-{produto.desconto}%</span>
                    )}
                </div>
                <p className="produto-parcelas">ou 3x de {formatarPreco(produto.preco / 3)} sem juros</p>

                <p className="produto-descricao">{produto.descricao}</p>
            </div>
        </div>
    )
}

export default ProductPage