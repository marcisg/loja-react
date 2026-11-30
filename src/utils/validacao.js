const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function calcularIdade(dataNascimento) {
    const [ano, mes, dia] = dataNascimento.split('-').map(Number)
    const hoje = new Date()
    let idade = hoje.getFullYear() - ano

    const mesAtual = hoje.getMonth() + 1
    const aindaNaoFezAniversario = mesAtual < mes || (mesAtual === mes && hoje.getDate() < dia)

    if (aindaNaoFezAniversario) {
        idade = idade - 1
    }

    return idade
}

export function validarLogin(dados) {
    const erros = {}

    if (dados.email.trim() === '') {
        erros.email = 'Informe o e-mail.'
    } else if (!regexEmail.test(dados.email)) {
        erros.email = 'Digite um e-mail válido.'
    }

    if (dados.senha === '') {
        erros.senha = 'Informe a senha.'
    }

    return erros
}

export function validarCadastro(dados) {
    const erros = {}

    if (dados.nome.trim().length < 3) {
        erros.nome = 'Informe seu nome completo.'
    }

    if (dados.email.trim() === '') {
        erros.email = 'Informe o e-mail.'
    } else if (!regexEmail.test(dados.email)) {
        erros.email = 'Digite um e-mail válido.'
    }

    if (dados.nascimento === '') {
        erros.nascimento = 'Informe a data de nascimento.'
    } else if (calcularIdade(dados.nascimento) < 18) {
        erros.nascimento = 'É preciso ter pelo menos 18 anos.'
    } else if (calcularIdade(dados.nascimento) > 120) {
        erros.nascimento = 'Digite uma data válida.'
    }

    const telefone = dados.telefone.replace(/\D/g, '')
    if (telefone.length < 10 || telefone.length > 11) {
        erros.telefone = 'Digite o telefone com DDD (10 ou 11 números).'
    }

    if (dados.senha.length < 6) {
        erros.senha = 'A senha precisa ter pelo menos 6 caracteres.'
    }

    if (dados.confirmarSenha === '') {
        erros.confirmarSenha = 'Confirme a senha.'
    } else if (dados.confirmarSenha !== dados.senha) {
        erros.confirmarSenha = 'As senhas não são iguais.'
    }

    return erros
}