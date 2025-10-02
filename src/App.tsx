import Dashboard from "./pages/Dashboard"
import {BrowserRouter as Router , Routes , Route} from "react-router-dom"
import Products from "./pages/Products"
import Connect from "./pages/Connect"
import Guide from "./pages/Guide"
import Setting from "./pages/Setting"

function App() {

  return (
    <>

      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/setting" element={<Setting />} />
        </Routes>
      </Router>

    </>

  )
}

export default App
