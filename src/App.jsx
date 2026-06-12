import AnimatedBackground from "./components/AnimatedBackground";
import RegisterForm from "./components/RegisterForm";
import Logo from "./components/Logo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGift,
  faDollarSign,
  faTrophy,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";

const features = [
  { icon: faGift, label: "Goodies" },
  { icon: faDollarSign, label: "Cashback" },
  { icon: faTrophy, label: "Challenges" },
  { icon: faPlus, label: "Hoojan+" },
];

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden text-paper">
      <AnimatedBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="flex items-center justify-between px-6 sm:px-10 py-5">
          <Logo height={36} white />
          <span className="font-display text-xs sm:text-sm tracking-[0.3em] text-mute uppercase">
            RUN &amp; BEAT &middot; 2026
          </span>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center px-5 pb-10">
          <div className="text-center max-w-xl mt-2 mb-5">
            <p className="font-display text-coral tracking-[0.3em] text-xs sm:text-sm mb-2 uppercase">
              Course &middot; Musique &middot; Récompenses
            </p>

            <h1 className="font-display italic text-4xl sm:text-6xl leading-[0.95] tracking-wide uppercase">
              CLICK, ORDER, <span className="italic">GLOW!</span>
            </h1>

            <p className="mt-3 text-paper/70 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
              Inscris-toi avec{" "}
              <Logo height={18} white className="inline-flex align-middle mx-1" />{" "}
              et tente de remporter des récompenses exclusives (cashback &amp; plus).
            </p>
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
            {features.map(({ icon, label }) => (
              <button
                key={label}
                type="button"
                className="flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-3 backdrop-blur-sm transition hover:bg-white/12"
              >
                <FontAwesomeIcon icon={icon} className="text-sm text-green-400" />
                <span className="font-display text-xs sm:text-sm tracking-wide text-paper/90 uppercase">
                  {label}
                </span>
              </button>
            ))}
          </div>

          <RegisterForm />
        </main>

        <footer className="text-center text-xs text-mute pb-5 px-6">
          &copy; 2026 hoojan &middot; RUN &amp; BEAT — Tous droits réservés
        </footer>
      </div>
    </div>
  );
}