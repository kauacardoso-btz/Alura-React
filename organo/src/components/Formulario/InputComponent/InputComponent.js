import './InputComponent.css'

const InputComponent = ({ texto, placeholder, type }) => {
    return (
        <div className="campo-texto">
            <label>{texto}</label>
            <input placeholder={placeholder} type={type}></input>
        </div>
    )
}

export default InputComponent