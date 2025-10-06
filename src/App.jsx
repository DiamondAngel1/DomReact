import './App.css';
import {Route, Routes} from 'react-router-dom';
import Layout from "./components/layout/Layout";
import NoMatch from "./pages/noMatch/NoMatch";
import FavoriteMovie from "./pages/movie/FavoriteMovie";
import PersonalPage from "./pages/personal/PersonalPage";
import ClockApp from "./pages/clock/ClockApp";
import PetApp from "./pages/pet/PetApp";

function App() {
  return (
    <>
        <Routes>
            <Route path={"/"} element={<Layout/>}>
                <Route index element={<FavoriteMovie />}/>
                <Route path={"personal"} element={<PersonalPage />}/>
                <Route path={"clock"} element={<ClockApp />}/>
                <Route path={"pet"} element={<PetApp />}/>
                <Route path = "*" element={<NoMatch/>}/>
            </Route>
        </Routes>
    </>
  );
}

export default App;
