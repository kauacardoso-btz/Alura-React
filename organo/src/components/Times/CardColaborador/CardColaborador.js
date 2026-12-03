import './CardColaborador.css'

const CardColaborador = ({ colaborador }) => {
    return (
        <div>
            <h3>{colaborador.nome}</h3>
            <p>{colaborador.cargo}</p>
            <p>{colaborador.time}</p>
            {colaborador.urlImagem && (
                <img
                    src={colaborador.urlImagem}
                    alt={`Foto de ${colaborador.nome}`}
                />
            )}
        </div>
    )
}

export default CardColaborador