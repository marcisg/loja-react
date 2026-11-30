import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import { FormField } from '../../components/FormField/FormField.jsx'
import { validarLogin } from '../../utils/validacao.js'
import './Login.css'

function Login() {
    const { entrar } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erros, setErros] = useState({})

    // Se veio do carrinho, volta para o carrinho depois de entrar
    const destino = location.state ? location.state.voltarPara : '/'

    function enviar(evento) {
        evento.preventDefault()

        const errosEncontrados = validarLogin({ email, senha })
        setErros(errosEncontrados)

        if (Object.keys(errosEncontrados).length > 0) {
            return
        }

        const deuCerto = entrar(email, senha)

        if (!deuCerto) {
            setErros({ geral: 'E-mail ou senha incorretos.' })
            return
        }

        navigate(destino)
    }

    return (
        <div className="formulario-pagina">
            <form className="formulario" onSubmit={enviar} noValidate>
                <h1 className="formulario-titulo">Entrar</h1>

                {destino === '/carrinho' && (
                    <p className="login-aviso">Entre na sua conta para finalizar a compra.</p>
                )}

                <FormField
                    id="email"
                    label="E-mail"
                    type="email"
                    value={email}
                    onChange={(evento) => setEmail(evento.target.value)}
                    erro={erros.email}
                />
                <FormField
                    id="senha"
                    label="Senha"
                    type="password"
                    value={senha}
                    onChange={(evento) => setSenha(evento.target.value)}
                    erro={erros.senha}
                />

                {erros.geral && <p className="formulario-erro">{erros.geral}</p>}

                <button type="submit" className="botao">Entrar</button>

                <p className="formulario-rodape">
                    Ainda não tem conta? <Link to="/cadastro" state={location.state}>Cadastre-se</Link>
                </p>
            </form>
        </div>
    )
}

export default Login