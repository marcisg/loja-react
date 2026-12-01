import { Link } from 'react-router-dom'

function NaoEncontrado() {
    return (
        <div className="pagina">
            <h1 className="pagina-titulo">Página não encontrada</h1>
            <p className="pagina-mensagem">Essa página não existe ou ainda está em construção.</p>
            <Link to="/" className="botao">Voltar para o início</Link>
        </div>
    )
}

export default NaoEncontrado