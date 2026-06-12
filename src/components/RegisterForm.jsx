import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

const phoneRegex = /^[+]?[\d\s().-]{7,20}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm = {
  nom: "",
  prenom: "",
  sexe: "",
  telephone: "",
  email: "",
};

export default function RegisterForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message }
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!form.nom.trim()) next.nom = "Veuillez entrer votre nom.";
    if (!form.prenom.trim()) next.prenom = "Veuillez entrer votre prénom.";
    if (!form.sexe) next.sexe = "Veuillez sélectionner votre sexe.";
    if (!phoneRegex.test(form.telephone.trim()))
      next.telephone = "Numéro de téléphone invalide.";
    if (!emailRegex.test(form.email.trim()))
      next.email = "Adresse email invalide.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) {
      setStatus({ type: "error", message: "Merci de corriger les champs en rouge." });
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "participants"), {
        ...form,
        event: "RUN & BEAT",
        createdAt: serverTimestamp(),
      });
      setForm(initialForm);
      setErrors({});
      setStatus({
        type: "success",
        message: "🔥 Votre inscription a bien été enregistrée",
      });
    } catch (err) {
      console.error(err);
      setStatus({ type: "error", message: "Une erreur est survenue. Réessayez." });
    } finally {
      setLoading(false);
    }
  };

  const baseInput =
    "w-full rounded-xl border-2 bg-white px-4 py-3 text-ink font-medium placeholder:text-mute/70 outline-none transition focus:border-coral focus:ring-4 focus:ring-coral/15";

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* bib card */}
      <div className="relative bg-paper rounded-[28px] shadow-[0_30px_70px_rgba(0,0,0,0.45)] overflow-hidden">
        {/* pins */}
        <div className="absolute -top-3 left-8 w-6 h-6 rounded-full bg-ink border-4 border-volt z-10" />
        <div className="absolute -top-3 right-8 w-6 h-6 rounded-full bg-ink border-4 border-volt z-10" />

        {/* header strip */}
        <div className="px-7 sm:px-8 pt-9 pb-5 border-b-2 border-dashed border-ink/15 flex items-center justify-between">
          <div>
            <p className="font-display text-3xl leading-none tracking-wide text-ink">
              Inscription
            </p>
            <p className="text-xs font-semibold text-mute mt-1 tracking-wide">
            HOOJAN - Stand Run & Beat
            </p>
          </div>
          <div className="font-display text-5xl text-coral leading-none select-none">
            #
          </div>
        </div>

        {/* form */}
        <form onSubmit={handleSubmit} className="px-7 sm:px-8 py-6 space-y-4" noValidate>
          <div>
            <label htmlFor="nom" className="block text-xs font-semibold text-mute mb-1.5 tracking-wide uppercase">
              Nom
            </label>
            <input
              id="nom"
              name="nom"
              type="text"
              autoComplete="family-name"
              placeholder="Votre nom"
              value={form.nom}
              onChange={handleChange}
              className={`${baseInput} ${errors.nom ? "border-coral" : "border-ink/10"}`}
            />
            {errors.nom && <p className="text-coral text-xs mt-1 font-medium">{errors.nom}</p>}
          </div>

          <div>
            <label htmlFor="prenom" className="block text-xs font-semibold text-mute mb-1.5 tracking-wide uppercase">
              Prénom
            </label>
            <input
              id="prenom"
              name="prenom"
              type="text"
              autoComplete="given-name"
              placeholder="Votre prénom"
              value={form.prenom}
              onChange={handleChange}
              className={`${baseInput} ${errors.prenom ? "border-coral" : "border-ink/10"}`}
            />
            {errors.prenom && <p className="text-coral text-xs mt-1 font-medium">{errors.prenom}</p>}
          </div>

          <div>
            <span className="block text-xs font-semibold text-mute mb-1.5 tracking-wide uppercase">
              Sexe
            </span>
            <div className="grid grid-cols-2 gap-3">
              {["Homme", "Femme"].map((option) => {
                const checked = form.sexe === option;
                return (
                  <label
                    key={option}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 py-3 font-semibold cursor-pointer transition select-none
                      ${checked
                        ? "border-coral bg-volt/10 text-coral"
                        : "border-ink/10 bg-white text-mute hover:border-ink/20"}`}
                  >
                    <input
                      type="radio"
                      name="sexe"
                      value={option}
                      checked={checked}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    {option === "Homme" ? "🙋‍♂️" : "🙋‍♀️"} {option}
                  </label>
                );
              })}
            </div>
            {errors.sexe && <p className="text-coral text-xs mt-1 font-medium">{errors.sexe}</p>}
          </div>

          <div>
            <label htmlFor="telephone" className="block text-xs font-semibold text-mute mb-1.5 tracking-wide uppercase">
              Téléphone
            </label>
            <input
              id="telephone"
              name="telephone"
              type="tel"
              autoComplete="tel"
              placeholder="+212 6 00 00 00 00"
              value={form.telephone}
              onChange={handleChange}
              className={`${baseInput} ${errors.telephone ? "border-coral" : "border-ink/10"}`}
            />
            {errors.telephone && <p className="text-coral text-xs mt-1 font-medium">{errors.telephone}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-mute mb-1.5 tracking-wide uppercase">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="vous@exemple.com"
              value={form.email}
              onChange={handleChange}
              className={`${baseInput} ${errors.email ? "border-coral" : "border-ink/10"}`}
            />
            {errors.email && <p className="text-coral text-xs mt-1 font-medium">{errors.email}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full font-display text-2xl tracking-wide rounded-xl py-3.5 mt-2 bg-volt text-ink shadow-[0_10px_30px_rgba(215,255,63,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(215,255,63,0.45)] active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0 flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <span className="h-5 w-5 rounded-full border-[3px] border-ink/30 border-t-ink animate-spin" />
                ENVOI...
              </>
            ) : (
              "JE M'INSCRIS"
            )}
          </button>

          {status && (
            <p
              className={`text-center text-sm font-semibold rounded-xl py-2.5 ${
                status.type === "success"
                  ? "bg-volt/20 text-ink"
                  : "bg-coral/15 text-coral"
              }`}
            >
              {status.message}
            </p>
          )}
        </form>

        {/* stub */}
        <div className="border-t-2 border-dashed border-ink/15 px-7 sm:px-8 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-ink/5 flex items-center justify-center text-xl flex-shrink-0">
            🏁
          </div>
          <p className="text-xs text-mute leading-relaxed">
            <span className="text-ink font-semibold">RUN &amp; BEAT</span> — ton inscription
            vaut une chance de gagner des récompenses (cashback &amp; plus) le jour de
            l'événement.
          </p>
        </div>
      </div>
    </div>
  );
}
