import type { Certification } from "../data/profile";
import cyberwarfareLabs from "../media/issuers/cyberwarfare-labs.png";
import euCyberAcademy from "../media/issuers/eu-cyber-academy.png";
import google from "../media/issuers/google.png";
import tryHackMe from "../media/issuers/tryhackme.svg";
import udemy from "../media/issuers/udemy.svg";

const logos = {
  "cyberwarfare-labs": cyberwarfareLabs,
  "eu-cyber-academy": euCyberAcademy,
  google,
  tryhackme: tryHackMe,
  udemy,
};

export function IssuerLogo({ brand }: { brand: Certification["brand"] }) {
  return (
    <span className="issuer-logo" data-brand={brand} aria-hidden="true">
      <img src={logos[brand]} width="32" height="32" alt="" />
    </span>
  );
}
