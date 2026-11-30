import { useProdutos } from '../../hooks/useProdutos.js'
import { ListaProdutos } from '../../components/ListaProdutos/ListaProdutos.jsx'
import './Promocoes.css'

function Promocoes() {
    const { produtos, carregando, erro } = useProdutos()

    const emPromocao = produtos.filter((produto) => produto.desconto > 0)

    return (
        <div className="pagina">
            <h1 className="pagina-titulo">Promoções</h1>
            <p className="promocoes-aviso">Descontos por tempo limitado. Aproveite!</p>

            {carregando && <p className="pagina-mensagem">Carregando produtos...</p>}
            {erro && <p className="pagina-erro">{erro}</p>}

            <ListaProdutos produtos={emPromocao} />
        </div>
    )
}

export default Promocoes