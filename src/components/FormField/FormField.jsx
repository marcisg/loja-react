import './FormField.css'

export function FormField({ id, label, erro, ...outrasProps }) {
    return (
        <div className="campo">
            <label htmlFor={id} className="campo-label">{label}</label>
            <input
                id={id}
                className={erro ? 'campo-input campo-input-erro' : 'campo-input'}
                aria-invalid={erro ? true : false}
                {...outrasProps}
            />
            {erro && <span className="campo-erro">{erro}</span>}
        </div>
    )
}