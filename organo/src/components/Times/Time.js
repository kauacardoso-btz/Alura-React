import CardColaborador from './CardColaborador/CardColaborador'
import './Time.css'

const Time = ({ colaboradores, times }) => {
    return (
        <div>
            {/* 
                Percorre todos os times e a cada time percorre os colaboradores
                Faz uma filtragem separando os colaboradores de tal time
            */}
            {times.map((time) => {
                const colaboradoresDoTime = colaboradores.filter(
                    (colaborador) => colaborador.time === time.nome
                )

                // Retorna o componente montado como uma seção do time
                return (
                    <section
                        key={time.nome}
                        className='time'
                        style={{ backgroundColor: time.corSecundaria }}
                    >
                        <h3
                            style={{ borderColor: time.corPrimaria }}
                        >
                            {time.nome}
                        </h3>
                        {/* 
                            Se houver colaboradores, ele percorre essa lista (antes filtrada) 
                            e cria um componente card individual para cada um
                        */}
                        {colaboradoresDoTime.length > 0 ? (
                            colaboradoresDoTime.map((colaborador) => (
                                <CardColaborador
                                    key={colaborador.nome}
                                    colaborador={colaborador}
                                />
                            ))
                        ) : (
                            <p>Não há nenhum colaborador para esse time...</p>
                        )}
                    </section>
                )
            })}
        </div>
    )
}

export default Time