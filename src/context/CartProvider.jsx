import { useEffect, useState } from 'react'
import { CartContext } from './CartContext.js'
import { carregarDados, salvarDados } from '../utils/storage.js'

export function CartProvider({ children }) {
    const [itens, setItens] = useState(() => carregarDados('carrinho', []))

    useEffect(() => {
        salvarDados('carrinho', itens)
    }, [itens])

    function adicionarItem(produto, tamanho, cor) {
        const chave = `${produto.id}-${tamanho}-${cor}`
        const itemExistente = itens.find((item) => item.chave === chave)

        if (itemExistente) {
            alterarQuantidade(chave, itemExistente.quantidade + 1)
            return
        }

        const novoItem = {
            chave: chave,
            id: produto.id,
            nome: produto.nome,
            imagem: produto.imagens[0],
            preco: produto.preco,
            precoOriginal: produto.desconto > 0 ? produto.precoOriginal : produto.preco,
            tamanho: tamanho,
            cor: cor,
            quantidade: 1
        }

        setItens([...itens, novoItem])
    }

    function alterarQuantidade(chave, quantidade) {
        if (quantidade < 1) {
            return
        }

        setItens(itens.map((item) => {
            if (item.chave === chave) {
                return { ...item, quantidade: quantidade }
            }
            return item
        }))
    }

    function removerItem(chave) {
        setItens(itens.filter((item) => item.chave !== chave))
    }

    function limparCarrinho() {
        setItens([])
    }

    const quantidadeItens = itens.reduce((soma, item) => soma + item.quantidade, 0)
    const subtotal = itens.reduce((soma, item) => soma + item.precoOriginal * item.quantidade, 0)
    const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0)
    const descontos = subtotal - total

    const valor = {
        itens,
        adicionarItem,
        alterarQuantidade,
        removerItem,
        limparCarrinho,
        quantidadeItens,
        subtotal,
        descontos,
        total
    }

    return (
        <CartContext.Provider value={valor}>
            {children}
        </CartContext.Provider>
    )
}