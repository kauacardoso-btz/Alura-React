import './InputTexto.css'

const InputTexto = ({ texto, placeholder }) => {
    return (
        <div className="campo-texto">
            <label>{texto}</label>
            <input placeholder={placeholder} type="text"></input>
        </div>
    )
}

export default InputTexto