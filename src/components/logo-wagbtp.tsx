import logo from "@/assets/logo-wag-construction.png";

/** Logo officiel WAG Construction (image d'origine, sans fond ajouté). */
export function LogoWagBtp({ onDark = false }: { onDark?: boolean }) {
  return (
    <img
      src={logo}
      alt="WAG Construction"
      width={1579}
      height={585}
      className={onDark ? "h-12 w-auto shrink-0 sm:h-14" : "h-10 w-auto shrink-0 sm:h-11 lg:h-12"}
    />
  );
}
