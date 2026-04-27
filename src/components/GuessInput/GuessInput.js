import React from 'react';

function GuessInput({ gameStatus, handleSubmitGuess }) {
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
        <fieldset disabled={gameStatus.status !== 'running'}>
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
        </fieldset>
      </form>
    </div>
  );
}

export default GuessInput;
