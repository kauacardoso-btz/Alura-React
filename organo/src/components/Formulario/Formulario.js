import InputComponent from './InputComponent/InputComponent'
import './Formulario.css'

const Formulario = () => {
  return (
    <div className='formulario'>
      <InputComponent texto={'Nome'} placeholder={'Digite seu nome'} type={'text'} />
      <InputComponent texto={'Cargo'} placeholder={'Digite seu cargo'} type={'text'} />
      <InputComponent texto={'Imagem'} placeholder={'Digite o endereço da imagem'} type={'text'}/>
    </div>
  )
}

export default Formulario