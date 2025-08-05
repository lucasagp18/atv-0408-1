import { useState } from 'react'

function App() {
  const [results, setResults] = useState(0)
  const [n1, setN1] = useState(0)
  const [n2, setN2] = useState(0)

    function somar(){
      setResults(n1+n2)
    }



  return (
    <div>


      <input type="number" 
      value={n1} 
      onChange={(e) => setN1(Number(e.target.value))} />

      <input type="number" 
      value={n2}  
      onChange={(e) => setN2(Number(e.target.value))} />

      <button onClick={somar}>somar</button>

      { results !== 0 && <p>O resultado é de: {results}</p>}
    </div>


  )
}

export default App
