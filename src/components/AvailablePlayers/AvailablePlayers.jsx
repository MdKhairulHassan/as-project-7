import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';

const AvailablePlayers = ({
  playersPromise,
  setAvailableBalance,
  availableBalance,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  const playerData = use(playersPromise);
  // console.log(playerData);
  return (
    <>
      <div className="max-w-11/12 mx-auto grid max-sm:grid-cols-1 grid-cols-3 gap-7 my-20">
        {playerData.map(player => (
          <PlayerCard
            key={player.id}
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
            availableBalance={availableBalance}
            player={player}
            setAvailableBalance={setAvailableBalance}
          ></PlayerCard>
        ))}
      </div>
    </>
  );
};

export default AvailablePlayers;
