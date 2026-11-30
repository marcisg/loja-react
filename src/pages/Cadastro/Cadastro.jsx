import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth.js'
import { FormField } from '../../components/FormField/FormField.jsx'
import { validarCadastro } from '../../utils/validacao.js'
import './Cadastro.css'

function Cadastro() {
    const { cadastrar } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const [dados, setDados] = useState({
        nome: '',
        email: '',
        nascimento: '',
        telefone: '',
        senha: '',
        confirmarSenha: ''
    })
    const [erros, setErros] = useState({})

    const destino = location.state ? location.state.voltarPara : '/'

    // Um onChange só para todos os campos: usa o "name" do input para saber qual atualizar
    function atualizarCampo(evento) {
        const { name, value } = evento.target
        setDados({ ...dados, [name]: value })
    }

    function enviar(evento) {
        evento.preventDefault()

        const errosEncontrados = validarCadastro(dados)
        setErros(errosEncontrados)

        if (Object.keys(errosEncontrados).length > 0) {
            return
        }

        const novoUsuario = {
            nome: dados.nome.trim(),
            email: dados.email.trim(),
            nascimento: dados.nascimento,
            telefone: dados.telefone,
            senha: dados.senha
        }

        const deuCerto = cadastrar(novoUsuario)

        if (!deuCerto) {
            setErros({ email: 'Já existe uma conta com esse e-mail.' })
            return
        }

        navigate(destino)
    }

    return (
        <div className="formulario-pagina">
            <form className="formulario" onSubmit={enviar} noValidate>
                <h1 className="formulario-titulo">Criar conta</h1>

                <FormField
                    id="nome"
                    name="nome"
                    label="Nome completo"
                    value={dados.nome}
                    onChange={atualizarCampo}
                    erro={erros.nome}
                />
                <FormField
                    id="email"
                    name="email"
                    label="E-mail"
                    type="email"
                    value={dados.email}
                    onChange={atualizarCampo}
                    erro={erros.email}
                />

                <div className="cadastro-dupla">
                    <FormField
                        id="nascimento"
                        name="nascimento"
                        label="Data de nascimento"
                        type="date"
                        value={dados.nascimento}
                        onChange={atualizarCampo}
                        erro={erros.nascimento}
                    />
                    <FormField
                        id="telefone"
                        name="telefone"
                        label="Telefone com DDD"
                        type="tel"
                        placeholder="(46) 99999-9999"
                        value={dados.telefone}
                        onChange={atualizarCampo}
                        erro={erros.telefone}
                    />
                </div>

                <div className="cadastro-dupla">
                    <FormField
                        id="senha"
                        name="senha"
                        label="Senha"
                        type="password"
                        value={dados.senha}
                        onChange={atualizarCampo}
                        erro={erros.senha}
                    />
                    <FormField
                        id="confirmarSenha"
                        name="confirmarSenha"
                        label="Confirmar senha"
                        type="password"
                        value={dados.confirmarSenha}
                        onChange={atualizarCampo}
                        erro={erros.confirmarSenha}
                    />
                </div>

                <button type="submit" className="botao">Cadastrar</button>

                <p className="formulario-rodape">
                    Já tem conta? <Link to="/login" state={location.state}>Entrar</Link>
                </p>
            </form>
        </div>
    )
}

export default Cadastro