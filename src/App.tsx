import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MealPage from './pages/MealPage';
import SchedulePage from './pages/SchedulePage';
import Navbar from "./components/Navbar";

function App() {
  return (
      <Router>
          <Navbar />
          <Routes>
              {/* 급식 관련 경로 */}
              <Route path="/meal" element={<MealPage />} />
              <Route path="/meal/:year/:month" element={<MealPage />} />

              {/* 시간표 관련 경로 */}
              <Route path="/schedule" element={<SchedulePage />} />
              <Route path="/schedule/:grade/:class" element={<SchedulePage />} />
          </Routes>
      </Router>
  );
}
export default App;