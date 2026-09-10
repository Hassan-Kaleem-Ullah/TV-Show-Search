import Api from "./Home/Api";
import SearchBar from "./Home/SearchBar";
import Navbar from "./Navbar";

const App = () => {
  return(
    <div>
      <Navbar />
      <SearchBar />
      <Api />
    </div>
  )
}

export default App;