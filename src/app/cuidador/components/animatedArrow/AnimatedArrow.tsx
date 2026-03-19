import styles from "./styles.module.css";

interface Props {
  onClick: () => void;
}

export const AnimatedArrow = ({ onClick }: Props) => {
  return (
    <div className="w-full h-10 md:h-24 flex justify-center absolute bottom-16 sm:static">
      <div
        style={{
          transform: "rotate(0deg)",
        }}
        onClick={onClick}
        className="-translate-y-1/2 -translate-x-1/2 cursor-pointer bottom-20 z-50 w-24 flex flex-col justify-center items-center"
      >
        <span className={styles.arrowspan}></span>
        <span className={styles.arrowspan}></span>
      </div>
    </div>
  );
};
