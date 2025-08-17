import { useState } from 'react';
import { CardPerfil } from './components/CardPerfil';
import { ListaProdutos } from './components/ListaProdutos';
import { Dashboard } from './components/Dashboard';

function App() {

  const exercicios = [<CardPerfil />, <ListaProdutos />, <Dashboard />];
  const [exercicioIndex, setExercicioIndex] = useState<number>(1);

  const handleClick = () => {
    exercicioIndex == (exercicios.length - 1) ?
      setExercicioIndex(0) : setExercicioIndex(exercicioIndex + 1);
  };

  return (
    <>
      <button className='fixed px-4 py-2 bg-amber-800 hover:bg-amber-600 hover:cursor-pointer text-white rounded-lg m-1 transition'
        onClick={handleClick}>
        Mudar exercício
      </button>
      {exercicios[exercicioIndex]}
    </>
  );
}

export default App
