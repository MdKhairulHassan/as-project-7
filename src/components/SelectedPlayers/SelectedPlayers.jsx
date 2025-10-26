import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';

const SelectedPlayers = ({ purchasedPlayers, removePlayer }) => {
  // console.log(purchasedPlayers);
  return (
    <>
      <div className="max-w-11/12 mx-auto">
        {purchasedPlayers.map(player => (
          <SelectedCard
            key={player.id}
            removePlayer={removePlayer}
            player={player}
          ></SelectedCard>
        ))}
      </div>
    </>
  );
};

export default SelectedPlayers;
