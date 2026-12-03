import './InputComponent.css'

const InputComponent = ({ 
    texto, 
    placeholder, 
    type, 
    required,
    valor, 
    aoAlterado
}) => {
    const aoDigitado = (event) => {
        aoAlterado(event.target.value)
    }

    return (
        <div className="campo-texto">
            <label>{texto}</label>
            <input
                value={valor}
                onChange={aoDigitado}
                placeholder={placeholder}
                type={type}
                required={required}
            >
            </input>
        </div>
    )
}

export default InputComponent