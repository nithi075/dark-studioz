import Seo from "../../components/Seo/Seo.jsx";
import { site, seo } from "../../data.js";
import "./Privacy.css";

export default function Privacy() {
  return (
    <>
      <Seo {...seo.privacy} path="/privacy" />
      <section className="page-head">
        <p className="eyebrow">Privacy</p>
        <h1>Privacy Policy</h1>
        <p>Last updated: December 2026</p>
      </section>
      <section className="section legal">
        <h2>Information we collect</h2>
        <p>When you send an enquiry through this website we receive the details you type into the form: your name, email address, phone number (optional), event type, event date, event location and message. We use this information only to reply to your enquiry and plan your coverage.</p>
        <p>Details you submit through the welcome popup (name, WhatsApp number, event type) and testimonials you write are stored in our database and are visible only to us. Testimonials are shown on the website only after we approve them.</p>

        <h2>How the contact form works</h2>
        <p>The email form is processed by a third-party form service (Formspree), which delivers your message to us. If you choose WhatsApp instead, a message is prepared and opened in WhatsApp; it is then handled by WhatsApp under its own terms and privacy policy.</p>

        <h2>Third-party services</h2>
        <p>This website loads fonts from Google Fonts. Videos from YouTube or Vimeo are loaded only after you press play. Links to Instagram and WhatsApp open those services, which have their own privacy policies.</p>

        <h2>Cookies and browser storage</h2>
        <p>The site stores one small value in your browser session to remember that the welcome screen has been shown. We do not run advertising trackers on this website.</p>

        <h2>Your choices</h2>
        <p>You can ask us to update or delete the enquiry details you sent us by emailing us at the address below.</p>

        <h2>Contact</h2>
        <p>Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </>
  );
}
