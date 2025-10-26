import React from 'react';

const SelectedCard = ({ player, removePlayer }) => {
  // console.log(player);
  const handleRemove = () => {
    removePlayer(player);
  };
  return (
    <div className="border-2 border-gray-100 rounded-xl p-3 flex justify-between items-center mt-5">
      <div className="flex items-center">
        <img
          src={player.player_image}
          alt=""
          className="h-[50px] w-[50px] rounded-xl"
        />
        <div className="ml-2">
          <h1>{player.player_name}</h1>
          <p className="text-xs">{player.batting_style}</p>
        </div>
      </div>
      <div onClick={handleRemove}>
        <img src="https://i.ibb.co.com/1JshqMVp/delete.png" alt="" />
      </div>
    </div>
  );
};

export default SelectedCard;
