import { useState, type FormEvent } from "react";

export function Contact() {
  const [email, setEmail] = useState("");
  const [newsletter, setNewsletter] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState("");

  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    if (!email.includes("@")) return;
    setNewsletter(email.trim());
    setEmail("");
  };

  const write = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(name.trim());
    setName("");
    setMessage("");
  };

  return (
    <section className="section" id="contact">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Une question sur une pièce ?</h2>
          <p className="section-lead">
            Newsletter et message restent sur cette page. Rien n'est envoyé : c'est une confirmation de démonstration.
          </p>
          <p className="contact-note">Showroom de démonstration · réponse fictive · aucun accueil physique</p>
        </div>
        <div className="contact-forms">
          <form className="panel" onSubmit={subscribe}>
            <h3>Newsletter</h3>
            <label>
              E-mail
              <input
                type="email"
                required
                value={email}
                placeholder="vous@exemple.fr"
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <button className="btn btn-primary" type="submit">
              S'inscrire
            </button>
            {newsletter && (
              <p className="confirm" data-testid="newsletter-success">
                Inscription démo confirmée pour {newsletter}. Aucun e-mail n'a été envoyé.
              </p>
            )}
          </form>
          <form className="panel" onSubmit={write}>
            <h3>Message</h3>
            <label>
              Nom
              <input value={name} required onChange={(event) => setName(event.target.value)} />
            </label>
            <label>
              Message
              <textarea required rows={4} value={message} onChange={(event) => setMessage(event.target.value)} />
            </label>
            <button className="btn btn-ghost" type="submit">
              Envoyer la démo
            </button>
            {sent && (
              <p className="confirm" data-testid="message-success">
                Message démo confirmé, {sent}. Il reste dans cette session, rien n'a été transmis.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
