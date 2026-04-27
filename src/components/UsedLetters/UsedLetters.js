import React from 'react';

function UsedLetters({ guesses }) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  return (
    <div className='usedLettersWrapper'>
      <div className='lettersRow'>
        {alphabet.slice(0, 13).map((char) => {
          const foundItem = guesses
            .flat()
            .findLast((item) => item.letter === char);
          const letterStatus = foundItem ? foundItem.status : '';
          return (
            <p
              className={`cell letterCell ${letterStatus}`}
              key={char}
            >
              {char}
            </p>
          );
        })}
      </div>
      <div className='lettersRow'>
        {alphabet.slice(13).map((char) => {
          const foundItem = guesses
            .flat()
            .findLast((item) => item.letter === char);
          const letterStatus = foundItem ? foundItem.status : '';
          return (
            <p
              className={`cell letterCell ${letterStatus}`}
              key={char}
            >
              {char}
            </p>
          );
        })}
      </div>
    </div>
  );
}

export default UsedLetters;
