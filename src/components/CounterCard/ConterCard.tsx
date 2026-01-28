import Button from "../Button";
import "./CounterCard.css";

type Props = {
  playerName: string;
  setPlayerName: React.Dispatch<React.SetStateAction<string>>;
  truco: number;
  setTruco: React.Dispatch<React.SetStateAction<number>>;
  number: number;
  setNumber: React.Dispatch<React.SetStateAction<number>>;
};

export const CounterCard = ({
  playerName,
  setPlayerName,
  truco,
  setTruco,
  number,
  setNumber,
}: Props) => {
  return (
    <div className={"card " + (number === 12 ? "winner" : "") }>
      <input className="player" type="text" value={number === 12 ? `👑${playerName}👑` : playerName} onChange={(event) => {setPlayerName(event.target.value)}} />

      <p className="number">{number}</p>

      <Button
        className={"plus"}
        content="+"
        onClick={() => {
          const result = number + (truco === 0 ? 1 : truco);

          setTruco(0);
          setNumber(result <= 12 ? result : 12);
        }}
      />
    </div>
  );
};
