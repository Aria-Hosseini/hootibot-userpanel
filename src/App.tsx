import Dashboard from "./pages/Dashboard"
import {BrowserRouter as Router , Routes , Route} from "react-router-dom"
import Connect from "./pages/Connect"
import Guide from "./pages/Guide"
import Setting from "./pages/Setting"
import Checkout from "./pages/Checkout"
import Subscribtion from "./pages/Subscribtion"
import ProgressBar from "./components/Progressbar"

function App() {

  return (
    <>

      <Router>
        <ProgressBar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/subscribtion" element={<Subscribtion />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/setting" element={<Setting />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </Router>

    </>

  )
}

export default App
