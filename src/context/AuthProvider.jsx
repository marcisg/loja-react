import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext.js'
import { carregarDados, salvarDados } from '../utils/storage.js'

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(() => carregarDados('usuarioLogado', null))

    useEffect(() => {
        salvarDados('usuarioLogado', usuario)
    }, [usuario])

    function cadastrar(dados) {
        const usuarios = carregarDados('usuarios', [])
        const emailJaUsado = usuarios.some((u) => u.email === dados.email)

        if (emailJaUsado) {
            return false
        }

        salvarDados('usuarios', [...usuarios, dados])
        setUsuario({ nome: dados.nome, email: dados.email })
        return true
    }

    function entrar(email, senha) {
        const usuarios = carregarDados('usuarios', [])
        const encontrado = usuarios.find((u) => u.email === email && u.senha === senha)

        if (!encontrado) {
            return false
        }

        setUsuario({ nome: encontrado.nome, email: encontrado.email })
        return true
    }

    function sair() {
        setUsuario(null)
    }

    const valor = { usuario, cadastrar, entrar, sair }

    return (
        <AuthContext.Provider value={valor}>
            {children}
        </AuthContext.Provider>
    )
}