import React from 'react';

function GuessInput({ handleSubmitGuess }) {
  const [currentGuess, setCurrentGuess] = React.useState('');

  return (
    <div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmitGuess(currentGuess);
          setCurrentGuess('');
        }}
        className='guess-input-wrapper'
      >
        <label htmlFor='guess-input'>Enter guess:</label>
        <input
          id='guess-input'
          type='text'
          value={currentGuess}
          required
          pattern='[A-Za-z]{5}'
          title='Please enter 5 letter words.'
          onChange={(event) => {
            setCurrentGuess(event.target.value.toUpperCase());
          }}
        />
      </form>
    </div>
  );
}

export default GuessInput;
