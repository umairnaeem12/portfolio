import { profile } from "../content/site";

const linkClass =
  "inline-block py-1 font-semibold text-ink decoration-violet decoration-[3px] underline-offset-4 hover:underline";

const Footer = () => (
  <footer className="mx-auto flex max-w-site flex-col gap-3 px-6 py-9 text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
    <p>
      © {new Date().getFullYear()} {profile.name}
    </p>
    <ul className="flex flex-wrap gap-x-7 gap-y-2">
      <li>
        <a href={`mailto:${profile.email}`} className={linkClass}>
          {profile.email}
        </a>
      </li>
      <li>
        <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
          GitHub
        </a>
      </li>
      {profile.linkedin && (
        <li>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
            LinkedIn
          </a>
        </li>
      )}
    </ul>
  </footer>
);

export default Footer;
