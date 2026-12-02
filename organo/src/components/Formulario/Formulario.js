import InputComponent from './InputComponent/InputComponent'
import './Formulario.css'

const Formulario = () => {
  return (
    <section className='formulario'>
      <form>
        <h2>Preencha os dados para criar o card do colaborador</h2>
        <InputComponent texto={'Nome'} placeholder={'Digite seu nome'} type={'text'} />
        <InputComponent texto={'Cargo'} placeholder={'Digite seu cargo'} type={'text'} />
        <InputComponent texto={'Imagem'} placeholder={'Digite o endereço da imagem'} type={'text'} />
      </form>
    </section>
  )
}

export default Formulario