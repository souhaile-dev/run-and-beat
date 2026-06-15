import { useState } from "react";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  where,
  getDocs,
  limit,
} from "firebase/firestore";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { db } from "../firebase";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const nameRegex = /^[A-Za-zÀ-ÿ\u0600-\u06FF\s']+$/;

const initialForm = {
  nom: "",
  prenom: "",
  sexe: "",
  telephone: "",
  email: "",
  accepted: false,
};

export default function RegisterForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const sanitizeName = (value) =>
    value
      .replace(/[^A-Za-zÀ-ÿ\u0600-\u06FF\s']/g, "")
      .replace(/\s{2,}/g, " ")
      .trimStart();

  const sanitizePhone = (value) =>
    value.replace(/[^\d+\s]/g, "").replace(/\s{2,}/g, " ").trimStart();

  const validatePhone = (value) => {
    try {
      const phoneNumber = parsePhoneNumberFromString(value, "MA");
      return phoneNumber ? phoneNumber.isValid() : false;
    } catch {
      return false;
    }
  };

  const getNormalizedPhone = (value) => {
    try {
      const phoneNumber = parsePhoneNumberFromString(value, "MA");
      return phoneNumber ? phoneNumber.number : value.trim();
    } catch {
      return value.trim();
    }
  };

  const checkExistingParticipant = async (email, telephone) => {
    const participantsRef = collection(db, "participants");

    const emailQuery = query(
      participantsRef,
      where("email", "==", email),
      limit(1)
    );

    const phoneQuery = query(
      participantsRef,
      where("telephone", "==", telephone),
      limit(1)
    );

    const [emailSnap, phoneSnap] = await Promise.all([
      getDocs(emailQuery),
      getDocs(phoneQuery),
    ]);

    return !emailSnap.empty || !phoneSnap.empty;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setForm((f) => ({ ...f, [name]: checked }));
      return;
    }

    let nextValue = value;

    if (name === "nom" || name === "prenom") {
      nextValue = sanitizeName(value);
    }

    if (name === "telephone") {
      nextValue = sanitizePhone(value);
    }

    setForm((f) => ({ ...f, [name]: nextValue }));
  };

  const validate = () => {
    const next = {};
    const nom = form.nom.trim();
    const prenom = form.prenom.trim();
    const telephone = form.telephone.trim();
    const email = form.email.trim().toLowerCase();

    if (!nom) {
      next.nom = "Veuillez entrer votre nom.";
    } else if (nom.length < 2) {
      next.nom = "Le nom est trop court.";
    } else if (!nameRegex.test(nom)) {
      next.nom = "Le nom ne doit contenir que des lettres.";
    }

    if (!prenom) {
      next.prenom = "Veuillez entrer votre prénom.";
    } else if (prenom.length < 2) {
      next.prenom = "Le prénom est trop court.";
    } else if (!nameRegex.test(prenom)) {
      next.prenom = "Le prénom ne doit contenir que des lettres.";
    }

    if (!form.sexe) {
      next.sexe = "Veuillez sélectionner votre sexe.";
    }

    if (!telephone) {
      next.telephone = "Veuillez entrer votre numéro.";
    } else if (!validatePhone(telephone)) {
      next.telephone = "Veuillez entrer un numéro marocain valide.";
    }

    if (!email) {
      next.email = "Veuillez entrer votre adresse email.";
    } else if (!emailRegex.test(email)) {
      next.email = "Adresse email invalide.";
    }

    if (!form.accepted) {
      next.accepted = "Vous devez accepter les conditions.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!validate()) {
      setStatus({
        type: "error",
        message: "Merci de corriger les champs en jaune.",
      });
      return;
    }

    setLoading(true);

    try {
      const normalizedEmail = form.email.trim().toLowerCase();
      const normalizedPhone = getNormalizedPhone(form.telephone);

      const alreadyExists = await checkExistingParticipant(
        normalizedEmail,
        normalizedPhone
      );

      if (alreadyExists) {
        setStatus({
          type: "error",
          message: "Vous êtes déjà inscrit(e) avec cet email ou ce numéro.",
        });
        setLoading(false);
        return;
      }

      await addDoc(collection(db, "participants"), {
        nom: form.nom.trim(),
        prenom: form.prenom.trim(),
        sexe: form.sexe,
        telephone: normalizedPhone,
        email: normalizedEmail,
        accepted: true,
        event: "RUN & BEAT",
        createdAt: serverTimestamp(),
      });

      setForm(initialForm);
      setErrors({});
      setStatus({
        type: "success",
        message: "✨ Votre inscription a bien été enregistrée",
      });
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "Une erreur est survenue. Réessayez.",
      });
    } finally {
      setLoading(false);
    }
  };

  const baseInput =
    "w-full rounded-xl border-2 bg-white px-4 py-3 text-ink font-medium placeholder:text-mute/70 outline-none transition focus:border-yellow-400 focus:ring-4 focus:ring-yellow-300/20";

  const errorText = "text-yellow-700 text-xs mt-1 font-medium";

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="relative overflow-hidden rounded-[28px] bg-paper shadow-[0_30px_70px_rgba(0,0,0,0.45)]">
        <div className="absolute -top-3 left-8 z-10 h-6 w-6 rounded-full border-4 border-yellow-300 bg-ink" />
        <div className="absolute -top-3 right-8 z-10 h-6 w-6 rounded-full border-4 border-yellow-300 bg-ink" />

        <div className="flex items-center justify-between border-b-2 border-dashed border-ink/15 px-7 pt-9 pb-5 sm:px-8">
          <div>
            <p className="font-display text-3xl leading-none tracking-wide text-ink">
              Inscription
            </p>
            <p className="mt-1 text-xs font-semibold tracking-wide text-mute">
              HOOJAN - Stand Run & Beat
            </p>
          </div>
          <div className="select-none font-display text-5xl leading-none text-yellow-500">
            #
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-7 py-6 sm:px-8" noValidate>
          <div>
            <label
              htmlFor="nom"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mute"
            >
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
              className={`${baseInput} ${errors.nom ? "border-yellow-400" : "border-ink/10"}`}
            />
            {errors.nom && <p className={errorText}>{errors.nom}</p>}
          </div>

          <div>
            <label
              htmlFor="prenom"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mute"
            >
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
              className={`${baseInput} ${errors.prenom ? "border-yellow-400" : "border-ink/10"}`}
            />
            {errors.prenom && <p className={errorText}>{errors.prenom}</p>}
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mute">
              Sexe
            </span>
            <div className="grid grid-cols-2 gap-3">
              {["Homme", "Femme"].map((option) => {
                const checked = form.sexe === option;

                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer select-none items-center justify-center gap-2 rounded-xl border-2 py-3 font-semibold transition ${
                      checked
                        ? "border-yellow-400 bg-yellow-300/10 text-yellow-700"
                        : "border-ink/10 bg-white text-mute hover:border-ink/20"
                    }`}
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
            {errors.sexe && <p className={errorText}>{errors.sexe}</p>}
          </div>

          <div>
            <label
              htmlFor="telephone"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mute"
            >
              Téléphone
            </label>
            <input
              id="telephone"
              name="telephone"
              type="tel"
              autoComplete="tel"
              placeholder="06 12 34 56 78"
              value={form.telephone}
              onChange={handleChange}
              className={`${baseInput} ${errors.telephone ? "border-yellow-400" : "border-ink/10"}`}
            />
            {errors.telephone && <p className={errorText}>{errors.telephone}</p>}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-mute"
            >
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
              className={`${baseInput} ${errors.email ? "border-yellow-400" : "border-ink/10"}`}
            />
            {errors.email && <p className={errorText}>{errors.email}</p>}
          </div>

          <div>
            <label className="flex items-start gap-3 text-sm text-ink">
              <input
                type="checkbox"
                name="accepted"
                checked={form.accepted}
                onChange={handleChange}
                className="mt-1 h-4 w-4 accent-yellow-400"
              />
              <span>
                J’accepte les conditions d’inscription et l’utilisation de mes données
                dans le cadre de l’événement RUN &amp; BEAT.
              </span>
            </label>
            {errors.accepted && <p className={errorText}>{errors.accepted}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center gap-3 rounded-xl bg-yellow-300 py-3.5 font-display text-2xl tracking-wide text-ink shadow-[0_10px_30px_rgba(250,204,21,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(250,204,21,0.45)] active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {loading ? (
              <>
                <span className="h-5 w-5 animate-spin rounded-full border-[3px] border-ink/30 border-t-ink" />
                ENVOI...
              </>
            ) : (
              "JE M'INSCRIS"
            )}
          </button>

          {status && (
            <p
              className={`rounded-xl py-2.5 text-center text-sm font-semibold ${
                status.type === "success"
                  ? "bg-yellow-300/20 text-yellow-800"
                  : "bg-yellow-200/30 text-yellow-800"
              }`}
            >
              {status.message}
            </p>
          )}
        </form>

        <div className="flex items-center gap-3 border-t-2 border-dashed border-ink/15 px-7 py-4 sm:px-8">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-ink/5 text-xl">
            🏁
          </div>
          <p className="text-xs leading-relaxed text-mute">
            <span className="font-semibold text-ink">RUN &amp; BEAT</span> — ton inscription
            vaut une chance de gagner des récompenses (cashback &amp; plus) le jour de
            l'événement.
          </p>
        </div>
      </div>
    </div>
  );
}