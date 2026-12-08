import { siInstagram, siWhatsapp } from "simple-icons";

type P = { className?: string; title?: string };

function Marca({ path, className, title }: P & { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <path d={path} />
    </svg>
  );
}

export const IconeWhatsapp = (p: P) => <Marca path={siWhatsapp.path} {...p} />;
export const IconeInstagram = (p: P) => <Marca path={siInstagram.path} {...p} />;
