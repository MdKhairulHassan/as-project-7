import './App.css';
import { ToastContainer } from 'react-toastify';
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers';
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers';
import Navbar from './components/Navbar/Navbar';
import { Suspense, useState } from 'react';

const fetchPlayers = async () => {
  const res = await fetch('/players.json'); // don't write it like this /public/players.json. write it like /players.json this.
  return res.json();
};
const playersPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] = useState(true);
  // const playersPromise = fetchPlayers(); // if you use it inside the function. it will rerender with app function
  const [availableBalance, setAvailableBalance] = useState(6000000000);

  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  const removePlayer = p => {
    const filteredData = purchasedPlayers.filter(
      ply => ply.player_name !== p.player_name
    );
    console.log(filteredData);
    setPurchasedPlayers(filteredData);
    setAvailableBalance(
      availableBalance +
        parseInt(p.price_usd.split('USD').join('').split(',').join(''))
    );
  };

  // console.log(purchasedPlayers);
  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>
      <div className="max-w-11/12 mx-auto flex justify-between items-center">
        <h1 className="font-bold text-3xl">
          {toggle === true
            ? 'Available players'
            : `Selected Player (${purchasedPlayers.length}/6)`}
        </h1>

        <div>
          <button
            onClick={() => setToggle(true)}
            className={`border-1 py-3 px-5 border-gray-300 rounded-l-2xl border-r-0 ${
              toggle === true ? 'bg-[#E7FE29]' : 'bg-none'
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`border-1 py-3 px-5 border-gray-300 rounded-r-2xl border-r-0 ${
              toggle === false ? 'bg-[#E7FE29]' : 'bg-none'
            }`}
          >
            Selected <span>({purchasedPlayers.length})</span>
          </button>
        </div>
      </div>

      {toggle === true ? (
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <AvailablePlayers
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
            availableBalance={availableBalance}
            playersPromise={playersPromise}
            setAvailableBalance={setAvailableBalance}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          removePlayer={removePlayer}
          purchasedPlayers={purchasedPlayers}
        ></SelectedPlayers>
      )}
      <ToastContainer />

      <div className="max-w-11/12 mx-auto flex justify-between items-center mt-10">
        <button
          onClick={() => setToggle(true)}
          className={`border-1 py-3 px-5 bg-[#E7FE29] rounded-2xl max-w-11/12 ${
            toggle === false ? 'block' : 'hidden'
          }`}
        >
          Add More Player
        </button>
      </div>
    </>
  );
}

export default App;
