import classNames from "classnames";
import styles from "./Field.module.scss";

export default function Field({ value, clicked, marked, isBingo, onLeftClick, onRightClick }) {
  const fieldClasses = classNames(styles.field, {
    [styles["field--clicked"]]: clicked,
    [styles["field--marked"]]: marked,
    [styles["field--bingo"]]: isBingo, // Highlight für Bingo-Linie
  });

  const labelClasses = classNames(styles.field__label, {
    [styles["field__label--clicked"]]: clicked,
    [styles["field__label--marked"]]: marked,
  });

  return (
    <div
      className={fieldClasses}
      onClick={onLeftClick}
      onContextMenu={onRightClick}
    >
      <p className={labelClasses}>
        {value}
      </p>
    </div>
  );
}