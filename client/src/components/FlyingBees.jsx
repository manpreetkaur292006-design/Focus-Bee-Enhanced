import Logo from "./Logo";

// Decorative bees drifting across the hero. Hidden for users who prefer reduced motion.
export default function FlyingBees() {
  return (
    <div className="flying-bees" aria-hidden="true">
      <Logo size={34} className="fly fly-1" flap />
      <Logo size={26} className="fly fly-2" flap />
      <Logo size={30} className="fly fly-3" flap />
    </div>
  );
}
