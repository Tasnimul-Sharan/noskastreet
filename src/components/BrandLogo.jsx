import Image from "next/image";

const logoWidths = {
  nav: "w-36 sm:w-44",
  footer: "w-44 sm:w-56",
  hero: "w-52 sm:w-64 md:w-72",
  mark: "w-72 sm:w-[28rem] lg:w-[36rem]",
};

export function BrandLogo({
  className = "",
  priority = false,
  size = "nav",
  variant = "dark",
}) {
  const isLightInk = variant === "light";

  return (
    <span
      className={`brand-logo-surface relative inline-flex shrink-0 items-center justify-center ${logoWidths[size] || logoWidths.nav} ${className}`}
    >
      <Image
        src={
          isLightInk
            ? "/noska-street/noska-street-logo-light.png"
            : "/noska-street/noska-street-logo-dark.png"
        }
        alt="Noska Street"
        width={1445}
        height={353}
        priority={priority}
        sizes={
          size === "mark"
            ? "(min-width: 1024px) 36rem, 18rem"
            : "(min-width: 640px) 18rem, 13rem"
        }
        className="block h-auto w-full object-contain"
      />
    </span>
  );
}
