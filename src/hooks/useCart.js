import { useContext } from 'react'
import { CartContext } from '../context/CartContext.js'

export function useCart() {
    const contexto = useContext(CartContext)

    if (!contexto) {
        throw new Error('useCart precisa estar dentro do CartProvider')
    }

    return contexto
}