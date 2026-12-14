import React, { useEffect, useState } from "react";
import "./styles.css";

function App() {
  const [playerMark, setPlayerMark] = useState("X");
  const [mode, setMode] = useState("");
  const [board, setBoard] = useState(["", "", "", "", "", "", "", "", ""]);
  const [turn, setTurn] = useState("X");
  const [firstTurn, setFirstTurn] = useState("X");
  const [showRestart, setShowRestart] = useState(false);
  const [result, setResult] = useState("");
  const [winningCells, setWinningCells] = useState([]);
  const [xScore, setXScore] = useState(0);
  const [oScore, setOScore] = useState(0);
  const [ties, setTies] = useState(0);

  let cpuMark = "O";
  if (playerMark === "O") cpuMark = "X";

  function play(index) {
    if (board[index] !== "" || result !== "") return;

    const newBoard = board.slice();
    newBoard[index] = turn;
    setBoard(newBoard);

    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const a = lines[i][0];
      const b = lines[i][1];
      const c = lines[i][2];

      if (
        newBoard[a] !== "" &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      ) {
        setResult(turn);
        setWinningCells(lines[i]);
        if (turn === "X") setXScore(xScore + 1);
        else setOScore(oScore + 1);
        return;
      }
    }

    let emptyCount = 0;
    for (let i = 0; i < newBoard.length; i++) {
      if (newBoard[i] === "") emptyCount++;
    }

    if (emptyCount === 0) {
      setResult("tie");
      setTies(ties + 1);
    } else if (turn === "X") {
      setTurn("O");
    } else {
      setTurn("X");
    }
  }

  useEffect(() => {
    if (mode !== "cpu" || turn !== cpuMark || result !== "" || showRestart)
      return;

    const timer = setTimeout(() => {
      const emptyCells = [];
      for (let i = 0; i < board.length; i++) {
        if (board[i] === "") emptyCells.push(i);
      }
      if (emptyCells.length > 0) {
        const randomIndex = Math.floor(Math.random() * emptyCells.length);
        play(emptyCells[randomIndex]);
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [board, turn, mode, result, cpuMark, showRestart]);

  function resetBoard(startingMark) {
    setBoard(["", "", "", "", "", "", "", "", ""]);
    setTurn(startingMark);
    setResult("");
    setWinningCells([]);
  }

  function startGame(selectedMode) {
    resetBoard("X");
    setFirstTurn("X");
    setXScore(0);
    setOScore(0);
    setTies(0);
    setMode(selectedMode);
  }

  function nextRound() {
    let nextFirstTurn = "X";
    if (firstTurn === "X") nextFirstTurn = "O";
    setFirstTurn(nextFirstTurn);
    resetBoard(nextFirstTurn);
  }

  function restartGame() {
    resetBoard("X");
    setFirstTurn("X");
    setXScore(0);
    setOScore(0);
    setTies(0);
    setShowRestart(false);
  }

  function quitGame() {
    resetBoard("X");
    setShowRestart(false);
    setMode("");
  }

  function scoreLabel(mark) {
    if (mode === "cpu") {
      if (mark === playerMark) return "SƏN";
      return "CPU";
    }
    if (mark === playerMark) return "OYUNÇU 1";
    return "OYUNÇU 2";
  }

  return (
    <div className="app">
      {mode === "" ? (
        <section className="menu" aria-label="Oyun menyusu">
          <div className="logo" aria-label="Tic tac toe">
            <span>X</span>
            <span>O</span>
          </div>
          <div className="pick-card">
            <h1>OYUNÇU 1-İN İŞARƏSİNİ SEÇ</h1>
            <div className="mark-picker" aria-label="İşarəni seç">
              {["X", "O"].map((mark) => (
                <button
                  key={mark}
                  className={playerMark === mark ? "selected" : ""}
                  onClick={() => setPlayerMark(mark)}
                  aria-pressed={playerMark === mark}
                >
                  {mark}
                </button>
              ))}
            </div>
            <p>UNUTMA: İLK OLARAQ X BAŞLAYIR</p>
          </div>
          <div className="menu-actions">
            <button className="action yellow" onClick={() => startGame("cpu")}>
              YENİ OYUN (CPU İLƏ)
            </button>
            <button className="action teal" onClick={() => startGame("player")}>
              YENİ OYUN (2 OYUNÇU)
            </button>
          </div>
        </section>
      ) : (
        <section className="game" aria-label="Tic tac toe oyunu">
          <div className="game-header">
            <div className="logo small" aria-label="Tic tac toe">
              <span>X</span>
              <span>O</span>
            </div>
            <div className="turn">
              <span>{turn}</span> NÖVBƏ
            </div>
            <button
              className="reset"
              onClick={() => setShowRestart(true)}
              aria-label="Oyunu yenidən başlat"
              title="Oyunu yenidən başlat"
            >
              ↻
            </button>
          </div>
          <div className="board" aria-label="Oyun lövhəsi">
            {board.map((cell, index) => (
              <button
                key={index}
                className={
                  "cell " +
                  (cell === "X" ? "x" : cell === "O" ? "o" : "") +
                  (winningCells.includes(index) ? " winning" : "")
                }
                onClick={() => play(index)}
                disabled={
                  cell !== "" ||
                  result !== "" ||
                  (mode === "cpu" && turn === cpuMark)
                }
                aria-label={index + 1 + "-ci xana: " + (cell || "boş")}
              >
                {cell}
              </button>
            ))}
          </div>
          <div className="scoreboard">
            <div className="score score-x">
              <span>X ({scoreLabel("X")})</span>
              <strong>{xScore}</strong>
            </div>
            <div className="score score-ties">
              <span>HEÇ-HEÇƏ</span>
              <strong>{ties}</strong>
            </div>
            <div className="score score-o">
              <span>O ({scoreLabel("O")})</span>
              <strong>{oScore}</strong>
            </div>
          </div>
          <button className="back-link" onClick={quitGame}>
            ← Əsas menyuya qayıt
          </button>
        </section>
      )}
      {showRestart && (
        <div
          className="overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="restart-title"
        >
          <div className="result-panel">
            <h2 id="restart-title">OYUN YENİDƏN BAŞLASIN?</h2>
            <div className="result-actions">
              <button
                className="action silver"
                onClick={() => setShowRestart(false)}
              >
                XEYR, DAVAM ET
              </button>
              <button className="action yellow" onClick={restartGame}>
                BƏLİ, YENİDƏN BAŞLAT
              </button>
            </div>
          </div>
        </div>
      )}
      {result !== "" && (
        <div
          className="overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="result-title"
        >
          <div className="result-panel">
            <p>
              {result === "tie"
                ? "YAXŞI OYUN!"
                : mode === "cpu"
                ? result === playerMark
                  ? "TƏBRİKLƏR, QAZANDIN!"
                  : "BU DƏFƏ CPU QAZANDI"
                : "RAUNDUN QALİBİ"}
            </p>
            <h2
              id="result-title"
              className={
                result === "X" ? "text-x" : result === "O" ? "text-o" : ""
              }
            >
              {result === "tie" ? (
                "HEÇ-HEÇƏ"
              ) : (
                <>
                  <span>{result}</span> QALİB GƏLDİ
                </>
              )}
            </h2>
            <div className="result-actions">
              <button className="action silver" onClick={quitGame}>
                ÇIXIŞ
              </button>
              <button className="action yellow" onClick={nextRound}>
                NÖVBƏTİ RAUND
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
