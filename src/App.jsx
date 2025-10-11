import './App.css';
import {Route, Routes} from 'react-router-dom';
import Layout from "./components/layout/Layout";
import NoMatch from "./pages/noMatch/NoMatch";
import ClockApp from "./pages/clock/ClockApp";
import BiografyApp from "./pages/biografy/BiografyApp";
import PaintApp from "./pages/popularPaint/PaintApp";
import PaintsApp from "./pages/paints/PaintsApp";
import PersonalPage from "./pages/personal/PersonalPage";

function App() {
  return (
    <>
        <Routes>
            <Route path={"/"} element={<Layout/>}>
                <Route index element={<BiografyApp />}/>
                <Route path={"popularPaint"} element={<PaintApp />}/>
                <Route path={"clock"} element={<ClockApp />}/>
                <Route path={"paints"} element={<PaintsApp />}/>
                <Route path={"personal"} element={<PersonalPage />}/>
                <Route path = "*" element={<NoMatch/>}/>
            </Route>
        </Routes>
    </>
  );
}

export default App;
