import InputComponent from './InputComponent/InputComponent'
import './Formulario.css'
import SelectComponent from './SelectComponent/SelectComponent'
import Botao from '../Botao/Botao'
import { useState } from 'react'

const Formulario = ({ times, setColaboradores }) => {
  const [nome, setNome] = useState('')
  const [cargo, setCargo] = useState('')
  const [urlImagem, setUrlImagem] = useState('')
  const [time, setTime] = useState(times[0])

  const aoSalvar = (event) => {
    event.preventDefault()

    const colaborador = {
      nome: nome,
      cargo: cargo,
      urlImagem: urlImagem,
      time: time
    }

    setColaboradores(colaboradoresAnteriores => [...colaboradoresAnteriores, colaborador])
  
    // Limpando o formulário
    setNome('')
    setCargo('')
    setUrlImagem('')
    setTime(times[0])
  }

  return (
    <section className='formulario'>
      <form onSubmit={aoSalvar}>
        <h2>Preencha os dados para criar o card do colaborador</h2>
        <InputComponent
          texto={'Nome'}
          placeholder={'Digite seu nome'}
          type={'text'}
          required={true}
          valor={nome}
          aoAlterado={valor => setNome(valor)}
        />
        <InputComponent
          texto={'Cargo'}
          placeholder={'Digite seu cargo'}
          type={'text'}
          required={true}
          valor={cargo}
          aoAlterado={valor => setCargo(valor)}
        />
        <InputComponent
          texto={'Imagem'}
          placeholder={'Digite o endereço da imagem'}
          type={'text'}
          valor={urlImagem}
          aoAlterado={valor => setUrlImagem(valor)}
        />

        <SelectComponent
          label={'Times'}
          itens={times}
          valor={time}
          aoAlterado={valor => setTime(valor)}
        />

        <Botao>Criar Card</Botao>
      </form>
    </section>
  )
}

export default Formulario