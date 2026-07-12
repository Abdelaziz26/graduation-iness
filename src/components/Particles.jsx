export default function Particles() {
  return (
    <>
      {[...Array(40)].map((_, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${6 + Math.random() * 5}s`,
          }}
        />
      ))}
    </>
  );
}