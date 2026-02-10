import {Routes , Route} from "react-router-dom"
import Navbar from "./Components/Navbar"
import Home from "./pages/Home"
import MovieDetails from "./pages/MovieDetails.jsx"
import Favorites from "./pages/Favorites"


function App() {
  return (
    <div style={{ background: "#111", minHeight: "100vh" }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/movie/:id" element={<MovieDetails/>}/>
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </div>
  )
}

export default App
