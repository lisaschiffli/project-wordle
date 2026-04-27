import React from 'react';
import RestartButton from '../RestartButton';
import Banner from '../Banner';

function WonBanner({ num_guesses, restartGame }) {
  return (
    <Banner status='happy'>
      <>
        <p>
          <strong>Congratulations!</strong> Got it in
          <strong>
            {num_guesses === 1
              ? ' 1 guess'
              : ` ${num_guesses} guesses`}
          </strong>
          .
        </p>
        <RestartButton restartGame={restartGame} />
      </>
    </Banner>
  );
}

export default WonBanner;
