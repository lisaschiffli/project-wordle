import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import { NUM_OF_GUESSES_ALLOWED } from '../../constants.js';
import GuessInput from '../GuessInput';
import GuessResults from '../GuessResults';
import WonBanner from '../WonBanner';
import LostBanner from '../LostBanner';
import UsedLetters from '../UsedLetters';
import { checkGuess } from '../../game-helpers.js';

function Game() {
  const [guesses, setGuesses] = React.useState([]);
  const [gameStatus, setGameStatus] = React.useState(() => {
    const answer = sample(WORDS);
    console.info({ answer }); // To make debugging easier, we'll log the solution in the console.
    return {
      status: 'running',
      answer: answer,
      num_guesses: 0,
    };
  });

  function restartGame() {
    const newAnswer = sample(WORDS);
    console.info({ newAnswer }); // To make debugging easier, we'll log the solution in the console.
    setGuesses([]);
    setGameStatus({
      status: 'running',
      answer: newAnswer,
      num_guesses: 0,
    });
  }

  function handleSubmitGuess(guess) {
    const result = checkGuess(guess, gameStatus.answer);
    const num_guesses = gameStatus.num_guesses + 1;
    let status = 'running';
    if (result.every((letter) => letter.status === 'correct')) {
      status = 'won';
    } else if (num_guesses === NUM_OF_GUESSES_ALLOWED) {
      status = 'lost';
    }
    setGuesses([...guesses, result]);
    setGameStatus({
      status: status,
      answer: gameStatus.answer,
      num_guesses: num_guesses,
    });
  }

  return (
    <>
      <GuessResults guesses={guesses} />
      <UsedLetters guesses={guesses} />
      <GuessInput
        gameStatus={gameStatus}
        handleSubmitGuess={handleSubmitGuess}
      />
      {gameStatus.status === 'won' && (
        <WonBanner
          num_guesses={gameStatus.num_guesses}
          restartGame={restartGame}
        />
      )}
      {gameStatus.status === 'lost' && (
        <LostBanner
          answer={gameStatus.answer}
          restartGame={restartGame}
        />
      )}
    </>
  );
}

export default Game;
