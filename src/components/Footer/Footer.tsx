import "./Footer.css";
import { Contact } from "../Contact/Contact";

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <h2 className="footer__title">Get in Touch</h2>
      <div className="footer__body">
        <p className="footer__text">
          Have a project in mind, an open position, or just want to chat about
          development strategies? Drop a line here or contact me via my email
          below.
        </p>
        <Contact />
      </div>
    </footer>
  );
}
