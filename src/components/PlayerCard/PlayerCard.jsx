import React, { useState } from 'react';
import userImg from '../../assets/user-1.png';
import flagImg from '../../assets/report-1.png';
import { toast } from 'react-toastify';

const PlayerCard = ({
  player,
  setAvailableBalance,
  availableBalance,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  const [isSelected, setIsSelected] = useState(false);
  const handleSelected = playerData => {
    const playerPrice = parseInt(
      playerData.price_usd.split('USD').join('').split(',').join('')
    );
    if (availableBalance < playerPrice) {
      toast('Not enough coins!!');
      return;
    }
    if (purchasedPlayers.length === 6) {
      toast('6 players already selected!');
      return;
    }
    setIsSelected(true);
    setAvailableBalance(availableBalance - playerPrice);
    setPurchasedPlayers([...purchasedPlayers, playerData]);
    toast("Player purchased!")
  };
  return (
    <div className="card bg-base-100 shadow-sm p-4">
      <figure>
        <img
          src={player.player_image}
          alt="Shoes"
          className="w-full h-[400px] rounded-3xl object-cover"
        />
      </figure>
      <div className="mt-4">
        <div className="flex">
          <img src={userImg} alt="" />
          <h2 className="card-title ml-2">{player.player_name}</h2>
        </div>
        <div className="flex justify-between border-b-1 border-gray-300 pb-3 mt-4">
          <div className="flex justify-between items-center">
            <img className="w-[15px] h-[15px]" src={flagImg} alt="" />
            <span className="text-[#6f6464] ml-2">{player.player_country}</span>
          </div>
          <div className="">
            <button className="btn">{player.playing_role}</button>
          </div>
        </div>
        <div className="flex justify-between items-center font-bold">
          <span>Rating</span>
          <span>{player.rating}</span>
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className="font-bold">{player.batting_style}</span>
          <span>{player.bowling_style}</span>
        </div>

        <div className="card-actions mt-4 flex justify-between items-center">
          <p className="font-bold">
            Price: $<span>{player.price_usd}</span>
          </p>
          <button
            disabled={isSelected}
            onClick={() => {
              handleSelected(player);
            }}
            className="btn"
          >
            {isSelected === true ? 'Selected' : 'Choose Player'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
