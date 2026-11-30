import { useEffect, useState } from 'react'
import { buscarProdutos } from '../services/produtoService.js'

export function useProdutos() {
    const [produtos, setProdutos] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState(null)

    useEffect(() => {
        buscarProdutos()
            .then((dados) => setProdutos(dados))
            .catch(() => setErro('Não foi possível carregar os produtos.'))
            .finally(() => setCarregando(false))
    }, [])

    return { produtos, carregando, erro }
}