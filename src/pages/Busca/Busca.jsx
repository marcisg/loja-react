import { useSearchParams } from 'react-router-dom'
import { useProdutos } from '../../hooks/useProdutos.js'
import { ListaProdutos } from '../../components/ListaProdutos/ListaProdutos.jsx'
import { normalizarTexto } from '../../utils/formatar.js'
import './Busca.css'

function Busca() {
    const [parametros] = useSearchParams()
    const termo = parametros.get('termo') || ''
    const { produtos, carregando, erro } = useProdutos()

    // normalizarTexto tira acentos e maiúsculas: "tenis" encontra "Tênis"
    const encontrados = produtos.filter((produto) =>
        normalizarTexto(produto.nome).includes(normalizarTexto(termo))
    )

    return (
        <div className="pagina">
            <h1 className="pagina-titulo">Resultados para "{termo}"</h1>

            {carregando && <p className="pagina-mensagem">Buscando...</p>}
            {erro && <p className="pagina-erro">{erro}</p>}
            {!carregando && !erro && (
                <p className="busca-total">
                    {encontrados.length} {encontrados.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
                </p>
            )}

            <ListaProdutos produtos={encontrados} />
        </div>
    )
}

export default Busca