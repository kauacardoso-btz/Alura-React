import './CardColaborador.css'

const CardColaborador = ({ colaborador }) => {
    return (
        <div className='colaborador'>
            {colaborador.urlImagem && (
                <div className='cabecalho' style={{ backgroundColor: colaborador.time.corPrimaria }}>
                    <img
                        src={colaborador.urlImagem}
                        alt={`Foto de ${colaborador.nome}`}
                    />
                </div>
            )}
            <div className='rodape'>
                <h4>
                    {colaborador.nome}
                </h4>
                <h5>{colaborador.cargo}</h5>
            </div>
        </div>
    )
}

export default CardColaborador