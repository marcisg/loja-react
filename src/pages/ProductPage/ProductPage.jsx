import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useProdutos } from '../../hooks/useProdutos.js'
import { useCart } from '../../hooks/useCart.js'
import { FormFrete } from '../../components/FormFrete/FormFrete.jsx'
import { formatarPreco } from '../../utils/formatar.js'
import './ProductPage.css'

function ProductPage() {
    const { id } = useParams()
    const { produtos, carregando, erro } = useProdutos()
    const [imagemAtual, setImagemAtual] = useState(0)
    const [tamanho, setTamanho] = useState('')
    const [cor, setCor] = useState('')
    const { adicionarItem } = useCart()
    const [mensagem, setMensagem] = useState('')
    const [adicionado, setAdicionado] = useState(false)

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

    // Se o produto só tem uma opção, ela já vem escolhida
    const tamanhoEscolhido = produto.tamanhos.length === 1 ? produto.tamanhos[0] : tamanho
    const corEscolhida = produto.cores.length === 1 ? produto.cores[0] : cor

    function comprar() {
        if (tamanhoEscolhido === '' || corEscolhida === '') {
            setMensagem('Escolha a cor e o tamanho antes de comprar.')
            setAdicionado(false)
            return
        }

        adicionarItem(produto, tamanhoEscolhido, corEscolhida)
        setMensagem('')
        setAdicionado(true)
    }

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

                <div className="produto-opcoes">
                    <p className="produto-opcoes-titulo">Cor: {corEscolhida}</p>
                    <div className="produto-opcoes-lista">
                        {produto.cores.map((opcao) => (
                            <button
                                key={opcao}
                                type="button"
                                className={opcao === corEscolhida ? 'produto-opcao ativa' : 'produto-opcao'}
                                aria-pressed={opcao === corEscolhida}
                                onClick={() => setCor(opcao)}
                            >
                                {opcao}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="produto-opcoes">
                    <p className="produto-opcoes-titulo">Tamanho: {tamanhoEscolhido}</p>
                    <div className="produto-opcoes-lista">
                        {produto.tamanhos.map((opcao) => (
                            <button
                                key={opcao}
                                type="button"
                                className={opcao === tamanhoEscolhido ? 'produto-opcao ativa' : 'produto-opcao'}
                                aria-pressed={opcao === tamanhoEscolhido}
                                onClick={() => setTamanho(opcao)}
                            >
                                {opcao}
                            </button>
                        ))}
                    </div>
                </div>

                <button type="button" className="botao produto-comprar" onClick={comprar}>Comprar</button>

                {mensagem && <p className="produto-erro">{mensagem}</p>}
                {adicionado && (
                    <p className="produto-adicionado">
                        Produto adicionado ao carrinho! <Link to="/carrinho">Ver carrinho</Link>
                    </p>
                )}

                <FormFrete />
            </div>
        </div>
    )
}

export default ProductPage