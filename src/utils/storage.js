export function carregarDados(chave, valorPadrao) {
    const texto = localStorage.getItem(chave)

    if (texto === null) {
        return valorPadrao
    }

    try {
        return JSON.parse(texto)
    } catch {
        return valorPadrao
    }
}

export function salvarDados(chave, valor) {
    localStorage.setItem(chave, JSON.stringify(valor))
}