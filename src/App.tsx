import { useEffect } from "react";
import { Route, Routes } from "react-router";
import { useAppSelector } from "@/features/hooks";
import Home from "@/routes/Home/Home";
import GameStart from "@/routes/GameStart/GameStart";

function App() {
  const matchStarted = useAppSelector((state) => state.match.started);

  const confirmQuit = (e: BeforeUnloadEvent) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (matchStarted) {
      window.addEventListener("beforeunload", confirmQuit);
    } else {
      window.removeEventListener("beforeunload", confirmQuit);
    }
  }, [matchStarted]);

  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="/start" element={<GameStart />} />
    </Routes>
  );
}

export default App;
