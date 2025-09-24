import "./App.css";

import AvailablePlayers from "./Componets/AvialablePlayers/AvialablePlayers"
import SelectedPlayers from "./Componets/SelectedPlayers/SelectedPlayers"
import Navbar from "./Componets/Navbar/Navbar";
import { Suspense, useState } from "react";


const fetchPlayers = async() => {
  const res = await fetch('/players.json')
  return res.json()
}

const App = () => {
  const [toggle, setToggle] = useState(false) 


  const playersPromise = fetchPlayers()
  return (
    
    <>
      
      
      <Navbar></Navbar>

      <div className="max-w-3/4 mx-auto flex justify-between items-center">
        <h1 className="font-bold text-2xl">Available Players</h1>

        <div className="font-bold">
          <button onClick={()=> setToggle(true)} className="py-3 px-4 border-1 border-gray-400 rounded-l-2xl border-r-0 bg-[#E7FE29]">Available</button>

          <button onClick={()=> setToggle(false)} className="py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0">Selected <span>(0)</span></button>
        </div>
      </div>

      {
        toggle === true? <Suspense fallback={<span className="loading loading-spinner text-error"></span>}>
        <AvailablePlayers playersPromise={playersPromise}></AvailablePlayers>
      </Suspense> : <SelectedPlayers></SelectedPlayers>
      }

      
      
    </>
    
  );
};

export default App;