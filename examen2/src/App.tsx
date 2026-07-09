import { Calculator } from "./components/Calculator"
import HistoryList from "./components/HistoryList"

function App() {
  
  return (
    <>
      <Calculator />
      <HistoryList history={[]} />
    </>
  )
}

export default App