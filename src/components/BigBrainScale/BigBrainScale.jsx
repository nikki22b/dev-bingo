import brain1 from "../../assets/brain1.png";
import brain2 from "../../assets/brain2.png";
import brain3 from "../../assets/brain3.png";
import brain4 from "../../assets/brain4.png";
import brain5 from "../../assets/brain5.png";
import brain6 from "../../assets/brain6.png";
import brain7 from "../../assets/brain7.png";
import brain8 from "../../assets/brain8.png";
import brain9 from "../../assets/brain9.png";
import brain10 from "../../assets/brain10.png";
import brain11 from "../../assets/brain11.png";
import styles from "./BigBrainScale.module.scss";

const brainImages = [
  brain1, brain2, brain3, brain4, brain5, brain6, brain7, brain8, brain9, brain10, brain11
];

export default function BigBrainScale({ level }) {
  return (
    <div className={styles.bigBrainContainer}>
      <div className={styles.bigBrainScale}>
        {brainImages.map((_, i) => {
          // progress innerhalb des Segments (0-100%)
          const progress = Math.min(Math.max(level - i, 0), 1) * 100;

          return (
            <div key={i} className={styles.segment}>
              <div
                className={styles.progressBar}
                style={{ height: `${progress}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className={styles.bigBrainImages}>
        {brainImages.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Brain level ${i + 1}`}
            className={i < level ? styles.visible : styles.hidden}
          />
        ))}
      </div>
    </div>
  );
}
