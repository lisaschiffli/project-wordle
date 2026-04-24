import React from 'react';

function GuessInput() {
  const [guess, setGuess] = React.useState('');

  function handleSubmit(event) {
    event.preventDefault();
    console.info({ guess });
    setGuess('');
  }

  return (
    <div>
      <form
        onSubmit={(event) => {
          handleSubmit(guess);
        }}
        className='guess-input-wrapper'
      >
        <label htmlFor='guess-input'>Enter guess:</label>
        <input
          id='guess-input'
          type='text'
          value={guess}
          required
          pattern='[A-Za-z]{5}'
          title='Please enter 5 letter words.'
          onChange={(event) => {
            setGuess(event.target.value.toUpperCase());
          }}
        />
      </form>
    </div>
  );
}

export default GuessInput;
