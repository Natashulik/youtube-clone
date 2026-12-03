import { Navigate, Routes, Route } from "react-router-dom";
import Search from "./pages/Search";
import Result from "./pages/Result";
import Favorites from "./pages/Favorites";

function App() {
  return (
    <div className="wrapper">
      <Routes>
        <Route path="/" element={<Search />} />
        <Route path="/youtube-clone" element={<Search />} />
        <Route path="/search" element={<Search />} />
        <Route path="/result" element={<Result />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="*" element={<Navigate to="/search" replace />} />
      </Routes>
    </div>
  );
}

export default App;
