import Dashboard from "./pages/Dashboard"
import {BrowserRouter as Router , Routes , Route} from "react-router-dom"
import Connect from "./pages/Connect"
import Guide from "./pages/Guide"
import Setting from "./pages/Setting"
import Checkout from "./pages/Checkout"
import Subscribtion from "./pages/Subscribtion"
import ProgressBar from "./components/Progressbar"
import Tickets from "./pages/Tickets"
import ButtonFloat from "./components/ButtonFloat"

function App() {

  return (
    <>

      <Router>
        <ProgressBar />
        <ButtonFloat />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/subscribtion" element={<Subscribtion />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/setting" element={<Setting />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/tickets" element={<Tickets />}/>
        </Routes>
      </Router>

    </>

  )
}

export default App
