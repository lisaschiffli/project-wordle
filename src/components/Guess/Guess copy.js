import React from 'react';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants';
import { range } from '../../utils';

function Guess({ guesses }) {
  return (
    <div className='guess-results'>
      {range(NUM_OF_GUESSES_ALLOWED).map((wordIndex) => {
        const word = guesses[wordIndex] || '';
        return (
          <p key={wordIndex} className='guess'>
            {range(5).map((ltrIndex) => (
              <span key={`${wordIndex}-${ltrIndex}`} className='cell'>
                {word[ltrIndex] || ''}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export default Guess;
