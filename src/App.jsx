import { useState } from "react";
import { languages } from "./languages.js";
import { getFarewellText, getRandomWord } from "./utils.js";
import Confetti from "react-confetti";
import Header from "./components/Header";
import Status from "./components/Status";
import LanguageChips from "./components/LanguageChips";
import WordReveal from "./components/WordReveal";
import Keyboard from "./components/Keyboard";
import AnimatedBackground from "./components/AnimatedBackground";
import "./App.css";

function AssemblyEndgame() {
  const [currentWord, setCurrentWord] = useState(() => getRandomWord());
  const [guessedLetters, setGuessedLetters] = useState([]);

  const numGuessesLeft = languages.length - 1;
  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter),
  ).length;
  const isWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  const isLost = wrongGuessCount >= numGuessesLeft;
  const isGameOver = isWon || isLost;
  const lastGuessLetter = guessedLetters[guessedLetters.length - 1];
  const isWrongGuess =
    lastGuessLetter && !currentWord.includes(lastGuessLetter);

  function addGuessedLetter(letter) {
    setGuessedLetters((prevLetters) =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter],
    );
  }

  function startNewGame() {
    setCurrentWord(getRandomWord());
    setGuessedLetters([]);
  }

  const farewellText = isWrongGuess
    ? getFarewellText(languages[wrongGuessCount - 1].name)
    : "";

  return (
    <main>
      <AnimatedBackground />
      {isWon && <Confetti recycle={false} numberOfPieces={1000} />}

      <Header />

      <Status
        isWon={isWon}
        isLost={isLost}
        isGameOver={isGameOver}
        isWrongGuess={isWrongGuess}
        farewellText={farewellText}
      />

      <LanguageChips languages={languages} wrongGuessCount={wrongGuessCount} />

      <WordReveal
        currentWord={currentWord}
        guessedLetters={guessedLetters}
        isLost={isLost}
      />

      <section className="sr-only" aria-live="polite" role="status">
        <p>
          {currentWord.includes(lastGuessLetter)
            ? `Correct! The letter ${lastGuessLetter} is in the word.`
            : `Sorry, the letter ${lastGuessLetter} is not in the word.`}
          You have {numGuessesLeft} attempts left.
        </p>
        <p>
          Current word:{" "}
          {currentWord
            .split("")
            .map((letter) =>
              guessedLetters.includes(letter) ? letter + "." : "blank.",
            )
            .join(" ")}
        </p>
      </section>

      <Keyboard
        guessedLetters={guessedLetters}
        currentWord={currentWord}
        isGameOver={isGameOver}
        onKeyClick={addGuessedLetter}
      />

      {isGameOver && (
        <button className="new-game" onClick={startNewGame}>
          New Game
        </button>
      )}
    </main>
  );
}

export default AssemblyEndgame;
