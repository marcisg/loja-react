import { useState } from 'react'
import './FormFrete.css'

export function FormFrete() {
    const [cep, setCep] = useState('')
    const [erro, setErro] = useState('')
    const [calculado, setCalculado] = useState(false)

    function calcularFrete(evento) {
        evento.preventDefault()

        const numeros = cep.replace(/\D/g, '')

        if (numeros.length !== 8) {
            setErro('Digite um CEP com 8 números.')
            setCalculado(false)
            return
        }

        setErro('')
        setCalculado(true)
    }

    return (
        <form className="frete" onSubmit={calcularFrete} noValidate>
            <label htmlFor="cep" className="frete-titulo">Calcular frete</label>

            <div className="frete-linha">
                <input
                    id="cep"
                    className="frete-campo"
                    placeholder="00000-000"
                    maxLength={9}
                    value={cep}
                    onChange={(evento) => setCep(evento.target.value)}
                />
                <button type="submit" className="botao-secundario">Calcular</button>
            </div>

            {erro && <p className="frete-erro">{erro}</p>}
            {calculado && <p className="frete-resultado">Entrega em até 7 dias úteis: R$ 15,90</p>}
        </form>
    )
}