import './App.css';
import {Route, Routes} from 'react-router-dom';
import Layout from "./components/layout/Layout";
import NoMatch from "./pages/noMatch/NoMatch";
import FavoriteBookApp from "./pages/book/FavoriteBookApp";
import MusicBandApp from "./pages/musicBand/MusicBandApp";
import ClockApp from "./pages/clock/ClockApp";
import RecipeApp from "./pages/recipe/RecipeApp";

function App() {
  return (
    <>
        <Routes>
            <Route path={"/"} element={<Layout/>}>
                <Route index element={<FavoriteBookApp />}/>
                <Route path={"musicBand"} element={<MusicBandApp />}/>
                <Route path={"clock"} element={<ClockApp />}/>
                <Route path={"recipe"} element={<RecipeApp />}/>
                <Route path = "*" element={<NoMatch/>}/>
            </Route>
        </Routes>
    </>
  );
}

export default App;
