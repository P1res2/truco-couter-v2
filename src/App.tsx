import { useState } from "react";
import "./App.css";
import CounterCard from "./components/CounterCard";
import Button from "./components/Button";
import { Modal, ModalDialog, Typography } from "@mui/joy";

function App() {
  const [numberOne, setNumberOne] = useState(0);
  const [playerOneName, setPlayerOneName] = useState("Jogador 1");
  const [numberTwo, setNumberTwo] = useState(0);
  const [playerTwoName, setPlayerTwoName] = useState("Jogador 2");
  const [truco, setTruco] = useState(0);

  const [open, setOpen] = useState(false);

  function reset(): void {
    setNumberOne(0);
    setNumberTwo(0);
    setTruco(0);
  }

  return (
    <div className="container">
      <Modal open={open} onClose={() => setOpen(false)}>
        <ModalDialog
          sx={{ backgroundColor: "#242424", borderRadius: "16px" }}
          color="warning"
          size="sm"
          variant="plain"
        >
          <Typography sx={{ color: "#ffffff" }}>
            Quer resetar o placar?
          </Typography>
          <div className="confirm-reset">
            <Button
              className="cancel"
              content={"Cancelar"}
              onClick={() => {
                setOpen(false);
              }}
            />

            <Button
              className="yes"
              content={"Resetar"}
              onClick={() => {
                reset();
                setOpen(false);
              }}
            />
          </div>
        </ModalDialog>
      </Modal>

      <CounterCard
        truco={truco}
        setTruco={setTruco}
        playerName={playerOneName}
        setPlayerName={setPlayerOneName}
        number={numberOne}
        setNumber={setNumberOne}
      />

      <div className="buttons">
        <Button
          className="reset"
          content={"Reset"}
          onClick={() => {
            setOpen(true);
          }}
        />

        <Button
          className="truco"
          content={truco === 0 ? "TRUCO!" : String(truco)}
          onClick={() => {
            // if (truco === 12) setTruco(0); caso chegue no 12, ele reinicia a contagem do truco
            if (truco < 12) setTruco(truco + 3);
          }}
        />
      </div>

      <CounterCard
        truco={truco}
        setTruco={setTruco}
        playerName={playerTwoName}
        setPlayerName={setPlayerTwoName}
        number={numberTwo}
        setNumber={setNumberTwo}
      />
    </div>
  );
}

export default App;
