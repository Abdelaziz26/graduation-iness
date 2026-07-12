import { Fireworks } from "@fireworks-js/react";

export default function FireworksEffect() {
  return (
    <Fireworks
      options={{
        rocketsPoint: {
          min: 20,
          max: 80,
        },
        intensity: 6,
        explosion: 8,
        opacity: 0.8,
        autoresize: true,
      }}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
      }}
    />
  );
}