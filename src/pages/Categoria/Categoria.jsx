import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useProdutos } from '../../hooks/useProdutos.js'
import { ListaProdutos } from '../../components/ListaProdutos/ListaProdutos.jsx'
import { categorias } from '../../data/categorias.js'
import './Categoria.css'

function Categoria() {
    const { nome } = useParams()
    const [parametros] = useSearchParams()
    const subcategoria = parametros.get('sub')
    const { produtos, carregando, erro } = useProdutos()

    const categoria = categorias.find((item) => item.slug === nome)

    if (!categoria) {
        return (
            <div className="pagina">
                <p className="pagina-mensagem">Categoria não encontrada.</p>
                <Link to="/" className="botao-secundario">Voltar para o início</Link>
            </div>
        )
    }

    const filtrados = produtos.filter((produto) => {
        const mesmaCategoria = produto.categoria === categoria.slug
        const mesmaSubcategoria = !subcategoria || produto.subcategoria === subcategoria
        return mesmaCategoria && mesmaSubcategoria
    })

    return (
        <div className="pagina">
            <h1 className="pagina-titulo">{categoria.nome}</h1>

            <div className="categoria-filtros">
                <Link
                    to={`/categoria/${categoria.slug}`}
                    className={!subcategoria ? 'categoria-filtro ativo' : 'categoria-filtro'}
                >
                    Todos
                </Link>
                {categoria.subcategorias.map((item) => (
                    <Link
                        key={item}
                        to={`/categoria/${categoria.slug}?sub=${item}`}
                        className={item === subcategoria ? 'categoria-filtro ativo' : 'categoria-filtro'}
                    >
                        {item}
                    </Link>
                ))}
            </div>

            {carregando && <p className="pagina-mensagem">Carregando produtos...</p>}
            {erro && <p className="pagina-erro">{erro}</p>}
            {!carregando && !erro && filtrados.length === 0 && (
                <p className="pagina-mensagem">Nenhum produto encontrado nesta categoria.</p>
            )}

            <ListaProdutos produtos={filtrados} />
        </div>
    )
}

export default Categoria