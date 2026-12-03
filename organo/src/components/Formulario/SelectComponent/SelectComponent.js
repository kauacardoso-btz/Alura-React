import './SelectComponent.css'

const SelectComponent = ({ label, itens, valor, aoAlterado }) => {

    const aoSelecionado = (event) => {
        const timeSelecionado = itens.find(
          (item) => item.nome === event.target.value
        )
    
        aoAlterado(timeSelecionado)
      }

    return (
        <div className='lista-suspensa'>
            <label>{label}</label>
            <select 
                value={valor}
                onChange={aoSelecionado}
            >
                {itens.map((item) => {
                    return <option key={item.nome}>{item.nome}</option>
                })}
            </select>
        </div>
    )
}

export default SelectComponent
