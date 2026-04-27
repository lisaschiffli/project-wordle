import React from 'react';
import { range } from '../../utils';

function Guess({ word }) {
  if (word === '')
    return (
      <p className='guess'>
        {range(5).map((i) => (
          <span key={i} className='cell'>
            {''}
          </span>
        ))}
      </p>
    );
  return (
    <p className='guess'>
      {word.map((item, index) => (
        <span key={index} className={`cell ${item.status}`}>
          {item.letter}
        </span>
      ))}
    </p>
  );
  // <p className='guess'>
  //   {range(5).map((i) => (
  //     <span key={i} className='cell'>
  //       {word[i] || ''}
  //     </span>
  //   ))}
  // </p>
}

export default Guess;
