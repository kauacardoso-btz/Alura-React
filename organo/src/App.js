import { useState } from 'react';
import Banner from './components/Banner/Banner';
import Formulario from './components/Formulario/Formulario';
import Time from './components/Times/Time';

function App() {
  const times = [
    'Programação',
    'Front-End',
    'Data Science',
    'DevOps',
    'UX e Design',
    'Mobile',
    'Inovação e Gestão'
  ]

  const [colaboradores, setColaboradores] = useState([])
  const addNovoColaborador = (colaborador) => {
    setColaboradores(colaboradoresAnteriores => [...colaboradoresAnteriores, colaborador])
  }


  return (
    <div className="App">
      <Banner />
      <Formulario 
        times={times} 
        addNovoColaborador={addNovoColaborador} />
      <Time 
        colaboradores={colaboradores} 
        times={times}/>
    </div>
  );
}

export default App;
