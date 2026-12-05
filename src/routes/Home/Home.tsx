import Button from "@/components/Button/Button";
import { startMatch } from "@/features/game-logic/mainLogic";
import { useAppSelector } from "@/features/hooks";

import styles from "./Home.module.scss";

function Home() {
  const rules = useAppSelector((state) => state.rules);

  const handleStart = () => {
    startMatch(rules);
  };

  return (
    <>
      <Button primary onClick={handleStart}>
        Start
      </Button>
    </>
  );
}

export default Home;
