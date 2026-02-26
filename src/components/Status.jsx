import clsx from "clsx";

function Status({
  isWon,
  isLost,
  isGameOver,
  isWrongGuess,
  farewellText,
}) {
  const gameStatusClass = clsx("game-status", {
    won: isWon,
    lost: isLost,
    farewell: !isGameOver && isWrongGuess,
  });

  function renderContent() {
    if (!isGameOver && isWrongGuess) {
      return <p className="farewell-message">{farewellText}</p>;
    }

    if (isWon) {
      return (
        <>
          <h2>You win!</h2>
          <p>Well done! 🎉</p>
        </>
      );
    }
    if (isLost) {
      return (
        <>
          <h2>Game over!</h2>
          <p>You lose! Better start learning Assembly 😭</p>
        </>
      );
    }
    return null;
  }

  return (
    <section aria-live="polite" role="status" className={gameStatusClass}>
      {renderContent()}
    </section>
  );
}

export default Status;
