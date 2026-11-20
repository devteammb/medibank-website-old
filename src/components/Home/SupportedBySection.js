import Image from "next/image";

const supporters = [
  {
    name: "Google for Startups",
    logo: "/images/supporters/google-for-startups.svg",
    className: "max-w-[240px]",
  },
  {
    name: "DPIIT",
    logo: "/images/supporters/dpiit.png",
    className: "max-w-[210px] rounded-lg",
  },
  {
    name: "AWS",
    logo: "/images/supporters/aws.svg",
    className: "max-w-[100px]",
  },
  {
    name: "NVIDIA",
    logo: "/images/supporters/nvidia.svg",
    className: "max-w-[180px]",
  },
];

export default function SupportedBySection() {
  return (
    <section
      aria-labelledby="supported-by-heading"
      className="relative z-10 border-t border-[#141E7A]/10 bg-white px-4 py-12 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-6xl text-center">
        <h2
          id="supported-by-heading"
          className="bg-[linear-gradient(180deg,#9F028D_0%,#0E1896_105%)] bg-clip-text text-2xl font-medium text-transparent md:text-4xl"
        >
          Supported by
        </h2>

        <ul className="mt-8 grid grid-cols-2 items-center gap-4 md:mt-12 md:grid-cols-4 md:gap-8">
          {supporters.map(({ name, logo, className }) => (
            <li
              key={name}
              className="flex h-28 min-w-0 items-center justify-center rounded-2xl border border-[#141E7A]/10 bg-white px-4 md:h-32 md:px-6"
            >
              <Image
                src={logo}
                alt={name}
                width={260}
                height={100}
                className={`h-auto max-h-20 w-full object-contain ${className}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
