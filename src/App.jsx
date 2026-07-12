import { useState, useEffect } from "react";
import GiftBox from "./components/GiftBox";
import MagicReveal from "./components/MagicReveal";
import Hero from "./components/Hero";

function App() {
  const [step, setStep] = useState("gift");

  useEffect(() => {
    if (step === "magic") {
      const timer = setTimeout(() => {
        setStep("hero");
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <>
      {step === "gift" && (
        <GiftBox onOpen={() => setStep("magic")} />
      )}

      {step === "magic" && <MagicReveal />}

      {step === "hero" && <Hero />}
    </>
  );
}

export default App;