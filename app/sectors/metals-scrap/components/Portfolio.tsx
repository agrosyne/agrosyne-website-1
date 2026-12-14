
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const portfolio = [
  {
    title: "Copper",
    image: "/images/metal/copper.jpg",
    description:
      "Explore our copper product range for industrial manufacturers, metal processors and recycling businesses.",
    href: "/sectors/metals-scrap/copper",
  },
  {
    title: "Aluminium",
    image: "/images/metal/aluminium.jpg",
    description:
      "Explore our aluminium product range for manufacturers, foundries and recycling facilities across global markets.",
    href: "/sectors/metals-scrap/aluminium",
  },
];

export default function Portfolio() {
  return (
    <section className="bg-slate-50 py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
            OUR METALS & SCRAP PORTFOLIO
          </p>

          <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
            Explore Our
            <br />
            Metals & Scrap Products
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            Explore our copper and aluminium product categories,
            serving manufacturers, foundries, recyclers, processors
            and international buyers.
          </p>
        </div>

        {/* Category Cards */}

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {portfolio.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >

              {/* Image */}

              <div className="relative h-[320px] overflow-hidden">
                <Image
                  src={item.image}
                  alt={`${item.title} products supplied by Agrosyne`}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              {/* Content */}

              <div className="p-10">
                <h3 className="text-4xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-6 text-lg leading-8 text-slate-600">
                  {item.description}
                </p>

                {/* Explore Button */}

                <Link
                  href={item.href}
                  className="mt-10 inline-flex items-center rounded-xl bg-[#c89b57] px-7 py-4 text-base font-semibold text-white transition hover:bg-[#b78946]"
                >
                  Explore {item.title}
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
