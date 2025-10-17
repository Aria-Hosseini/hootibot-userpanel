import Dashboard from "./pages/Dashboard";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Connect from "./pages/Connect";
import Guide from "./pages/Guide";
import Setting from "./pages/Setting";
import Checkout from "./pages/Checkout";
import Subscribtion from "./pages/Subscribtion";
import ProgressBar from "./components/Progressbar";
import Tickets from "./pages/Tickets";
import ChatBox from "./components/ChatBox";
import Announcement from "./pages/Announcement";
import Stats from "./pages/Stats";

function App() {
  return (
    <>
      <Router>
        <ProgressBar />
        <ChatBox />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/subscribtion" element={<Subscribtion />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/setting" element={<Setting />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="/announcement" element={<Announcement />} />
          <Route path="/stats" element={<Stats />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
