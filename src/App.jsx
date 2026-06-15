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
    <div
      className="relative min-h-screen overflow-hidden text-paper"
      style={{ fontFamily: '"Roboto Condensed", sans-serif' }}
    >
      <AnimatedBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="flex items-center justify-between px-6 py-5 sm:px-10">
          <Logo height={36} white />
          <span className="font-display text-xs uppercase tracking-[0.3em] text-mute sm:text-sm">
            RUN &amp; BEAT &middot; 2026
          </span>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center px-5 pb-10">
          <div className="mt-2 mb-5 max-w-xl text-center">
            <p className="mb-2 font-display text-xs uppercase tracking-[0.3em] text-yellow-300 sm:text-sm">
              Course &middot; Musique &middot; Récompenses
            </p>

            <h1 className="font-display text-4xl italic uppercase leading-[0.95] tracking-wide sm:text-6xl">
              CLICK, ORDER, <span className="italic">GLOW!</span>
            </h1>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-paper/70 sm:text-base">
              Inscris-toi avec{" "}
              <Logo height={18} white className="mx-1 inline-flex align-middle" />{" "}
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
                <FontAwesomeIcon icon={icon} className="text-sm text-yellow-300" />
                <span className="font-display text-xs uppercase tracking-wide text-paper/90 sm:text-sm">
                  {label}
                </span>
              </button>
            ))}
          </div>

          <RegisterForm />
        </main>

        <footer className="px-6 pb-5 text-center text-xs text-mute">
          &copy; 2026 hoojan &middot; RUN &amp; BEAT — Tous droits réservés
        </footer>
      </div>
    </div>
  );
}