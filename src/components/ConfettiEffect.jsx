import Confetti from "react-confetti";

export default function ConfettiEffect() {
  return (
    <Confetti
      recycle={true}
      numberOfPieces={250}
      gravity={0.15}
    />
  );
}