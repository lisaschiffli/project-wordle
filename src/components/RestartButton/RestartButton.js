import React from 'react';

function RestartButton({ restartGame }) {
  return (
    <button className='restartButton' onClick={restartGame}>
      Play Again?
    </button>
  );
}

export default RestartButton;
