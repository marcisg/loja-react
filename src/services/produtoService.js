export async function buscarProdutos() {
    const resposta = await fetch('/produtos.json')

    if (!resposta.ok) {
        throw new Error('Erro ao carregar os produtos')
    }

    return resposta.json()
}