import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SkyView from './pages/SkyView';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skyview" element={<SkyView />} />
      </Routes>
    </Router>
  );
}

export default App;