import InputComponent from './InputComponent/InputComponent'
import './Formulario.css'
import SelectComponent from './SelectComponent/SelectComponent'
import Botao from '../Botao/Botao'

const Formulario = () => {
  const times = [
    'Programação',
    'Front-End',
    'Data Science',
    'DevOps',
    'UX e Design',
    'Mobile',
    'Inovação e Gestão'
  ]

  return (
    <section className='formulario'>
      <form>
        <h2>Preencha os dados para criar o card do colaborador</h2>
        <InputComponent texto={'Nome'} placeholder={'Digite seu nome'} type={'text'} />
        <InputComponent texto={'Cargo'} placeholder={'Digite seu cargo'} type={'text'} />
        <InputComponent texto={'Imagem'} placeholder={'Digite o endereço da imagem'} type={'text'} />
        <SelectComponent label={'Times'} itens={times}/>
        <Botao texto={'Criar card'}/>
      </form>
    </section>
  )
}

export default Formulario