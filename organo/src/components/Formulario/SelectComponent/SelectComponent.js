import './SelectComponent.css'

const SelectComponent = ({ label, itens, valor, aoAlterado }) => {

    const aoSelecionado = (event) => {
        aoAlterado(event.target.value)
    }

    return (
        <div className='lista-suspensa'>
            <label>{label}</label>
            <select 
                value={valor}
                onChange={aoSelecionado}
            >
                {itens.map((item) => {
                    return <option key={item}>{item}</option>
                })}
            </select>
        </div>
    )
}

export default SelectComponent
