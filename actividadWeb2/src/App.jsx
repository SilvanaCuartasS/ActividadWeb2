import './App.css'
import { useState } from 'react'
import CardColors from './components/card/card';

function App() {

  const [concertBuy, setConcertBuy] = useState([]);

  const handleAddConcert = (title, price) => {
    const newList = [...concertBuy];
    newList.push({ title, price });
    setConcertBuy(newList);
  };

  return (
  
    <>
          <CardColors />

    </>
  )
}



export default App