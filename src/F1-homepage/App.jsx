import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Teams from "./pages/Teams.jsx";
import "./style.css";

function NotFound() {
  return (
    <section className="section">
      <h2>페이지를 찾을 수 없습니다</h2>
      <p><Link to="/">Home으로 돌아가기</Link></p>
    </section>
  );
}

// F1 Fan Page 최상위 컴포넌트 (src/App.js에서 불러다 사용)
export default function App() {
  return (
    <BrowserRouter>
      <div className="f1-app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
