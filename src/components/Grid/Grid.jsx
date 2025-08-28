import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import Field from "../Field/Field";
import BigBrainScale from "../BigBrainScale/BigBrainScale";
import useWindowSize from "../../customHooks/useWindowSize";
import styles from "./Grid.module.scss";

const DEFAULT_WORDS = [
  "Versteht Regex nur mithilfe von KI",
  "Hat heute keinen Pull Request gelesen",
  "Hat \"kurz etwas im Code geändert\" und dann stundenlang Debugging gemacht",
  "Hat git push --force genutzt",
  "Hat einen Bug durch \"magischen Neustart\" gelöst",
  "Hat console.log im Code gelassen und gepusht",
  "Weiß nicht, was der eigene Code von letzter Woche tut",
  "Hat heute schon gesagt \"Bei mir funktioniert es\"",
  "Hat versehentlich im main entwickelt",
  "Hat Lorem Ipsum nie ersetzt",
  "Hat alle offenen Tabs geschlossen – aus Versehen",
  "Hat in VS Code ein Plugin installiert und nie verwendet",
  "Arbeitet immer im „dark mode“ weil es cooler aussieht",
  "Hat \"spaghetti code\" gesehen und gehofft, es ist kein Eigenbau",
  "Hat eine Funktion „schnell mal umgebaut“, die dann 100 andere kaputt gemacht hat",
  "Hat eine Pull-Request-Beschreibung mit \"small fix\" versehen – 48 Files geändert",
  "Hat \"vergessen\", Tests zu schreiben",
  "Hat --no-verify benutzt, obwohl man es besser weiß",
  "Hat ein Ticket kommentarlos auf „Done“ gesetzt",
  "Hat einen StackOverflow/AI Code-Snippet kopiert – ohne zu wissen, was er tut",
  "Hat eine Teams-Nachricht mit \"Kurze Frage…\" gestartet – wurde dann sehr lang",
  "Hat einen „fix“-Commit gepusht, ohne zu erklären, was gefixt wurde",
  "Hat ein Feature „nach Gefühl“ implementiert, ohne das Ticket richtig zu lesen",
  "Hat einen super smarten One-Liner geschrieben, den niemand versteht und der aussieht wie aus einem Hackerfilm",
  "Hat einen workaround implementiert der ersetzt werden sollte ... morgen"
];

export default function Grid() {
  const [grid, setGrid] = useState([]);
  const [clicked, setClicked] = useState(Array(25).fill(false));
  const [marked, setMarked] = useState(Array(25).fill(false)); 
  const [bingo, setBingo] = useState(false);
  const [hydrated, setHydrated] = useState(false); 
  const [bingoLine, setBingoLine] = useState([]); 
  const { width, height } = useWindowSize();

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

  const checkBingo = (clickedArr, markedArr) => {
    const combined = clickedArr.map((c, i) => c || markedArr[i]); // grün oder rot zählt
    const lines = [
      [0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24], // rows
      [0,5,10,15,20],[1,6,11,16,21],[2,7,12,17,22],[3,8,13,18,23],[4,9,14,19,24], // cols
      [0,6,12,18,24],[4,8,12,16,20] // diagonals
    ];

    for (let line of lines) {
      if (line.every(i => combined[i])) return line; // return indices der Bingo-Linie
    }
    return []; // keine Bingo-Linie
  };

  // Laden
    useEffect(() => {
    try {
      const savedGrid = localStorage.getItem("bingoGrid");
      const savedClicked = localStorage.getItem("bingoClicked");
      const savedMarked = localStorage.getItem("bingoMarked");
      if (savedGrid && savedClicked && savedMarked) {
        const g = JSON.parse(savedGrid);
        const c = JSON.parse(savedClicked);
        const m = JSON.parse(savedMarked);
        if (g.length === 25 && c.length === 25 && m.length === 25) {
          setGrid(g);
          setClicked(c);
          setMarked(m);
          setBingo(checkBingo(c));
        }
      }
    } catch (_) {
      // ignore
    } finally {
      setHydrated(true);
    }
  }, []);

  // Speichern (erst nach Hydration + nur wenn Grid voll ist)
  useEffect(() => {
    if (!hydrated) return;
    if (grid.length === 25) {
      localStorage.setItem("bingoGrid", JSON.stringify(grid));
      localStorage.setItem("bingoClicked", JSON.stringify(clicked));
      localStorage.setItem("bingoMarked", JSON.stringify(marked));
    }
  }, [grid, clicked, marked, hydrated]);

  const createGrid = () => {
    const newGrid = shuffleArray(DEFAULT_WORDS).slice(0, 25);
    setGrid(newGrid);
    setClicked(Array(25).fill(false));
    setMarked(Array(25).fill(false));
    setBingo(false);
  };

  const handleLeftClick = (index) => {
  const newClicked = [...clicked];
  const newMarked = [...marked];

  if (newClicked[index]) newClicked[index] = false;
  else {
    newClicked[index] = true;
    newMarked[index] = false; // Grün überschreibt Rot
  }

  setClicked(newClicked);
  setMarked(newMarked);

  const line = checkBingo(newClicked, newMarked);
  setBingoLine(line);
  setBingo(line.length > 0);
};

const handleRightClick = (index, e) => {
  e.preventDefault();
  const newMarked = [...marked];
  const newClicked = [...clicked];

  if (newMarked[index]) newMarked[index] = false;
  else {
    newMarked[index] = true;
    newClicked[index] = false; // Rot überschreibt Grün
  }

  setMarked(newMarked);
  setClicked(newClicked);

  const line = checkBingo(newClicked, newMarked);
  setBingoLine(line);
  setBingo(line.length > 0);
};


  // Reset baut direkt ein neues Feld (kein leeres State, kein clear())
  const resetGame = () => {
    createGrid();
  };

  // Bevor Hydration fertig ist, nichts „falsches“ anzeigen
  if (!hydrated) return null;

  return (
    <div>
      {bingo && (
        <>
        <Confetti
          width={width}
          height={height}
          numberOfPieces={200}  // Menge der Konfetti-Stücke
          gravity={0.3}         // Fallgeschwindigkeit
        />
        <div className={styles.bingoOverlay}>
          BINGO!
        </div>
        </>
      )}

      {grid.length !== 25 ? (
        <button className={styles["grid__button"]} onClick={createGrid}>
          Neues Bingo-Feld
        </button>
      ) : (
        <>
          <div className={styles.wrapper}>
            <div className={styles.grid}>
            {grid.map((value, i) => (
              <Field
                key={i}
                value={value}
                clicked={clicked[i]}
                marked={marked[i]}
                isBingo={bingoLine.includes(i)} // <--- hier
                onLeftClick={() => handleLeftClick(i)}
                onRightClick={(e) => handleRightClick(i, e)}
              />
            ))}
          </div>
          <BigBrainScale level={Math.min(marked.filter(Boolean).length, 11)} />
          </div>
          <div className={styles["grid__controls"]}>
            <button className={styles["grid__button"]} onClick={resetGame}>Reset</button>
            {bingo && <p className={styles["grid__bingo"]}>BINGO! 🎉</p>}
            <p className={styles["grid__counter"]}>
              Rote Felder: {marked.filter(Boolean).length}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
