import React from 'react';
import RestartButton from '../RestartButton';
import Banner from '../Banner';

function LostBanner({ answer, restartGame }) {
  return (
    <Banner status='sad'>
      <>
        <p>
          Sorry, the correct answer is <strong>{answer}</strong>.
        </p>
        <RestartButton restartGame={restartGame} />
      </>
    </Banner>
  );
}

export default LostBanner;
