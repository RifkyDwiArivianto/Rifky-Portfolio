import type { SiteInfo } from "@/types";
import { ContactActions } from "./ContactActions";
import { ContactLinks } from "./ContactLinks";

export function ContactSection({ site }: { site: SiteInfo }) {
  return (
    <section id="kontak" className="contact">
      <p className="eyebrow">Kontak</p>
      <div className="contact-grid">
        <div className="contact-left">
          <div>
            <h2>
              Mari <em>ngobrol</em>.
            </h2>
            <p className="desc">
              {site.contactNote}
            </p>
          </div>
          <ContactLinks email={site.email} linkedin={site.linkedin} github={site.github} />
        </div>
        <ContactActions email={site.email} whatsapp={site.whatsapp} linkedin={site.linkedin} />
      </div>
    </section>
  );
}
