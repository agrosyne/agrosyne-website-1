
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  FileCheck,
  Factory,
  Globe,
  Package,
  Recycle,
  ShieldCheck,
  Ship,
  Boxes,
  Layers,
} from "lucide-react";

const products = [
  {
    title: "Copper Cathode",
    subtitle: "REFINED COPPER",
    description:
      "Refined copper cathodes for industrial manufacturers, copper processors and businesses requiring refined copper as a production input. Supply enquiries are evaluated according to grade, quantity, origin and delivery requirements.",
    features: [
      "Refined Copper",
      "Industrial Applications",
      "Bulk Supply Enquiries",
      "International Trade",
    ],
    image: "/images/metal/copper-cathode.jpeg",
    href: "/sectors/metals-scrap/copper/copper-cathode",
  },
  {
    title: "Copper Scrap",
    subtitle: "RECYCLABLE COPPER MATERIALS",
    description:
      "Copper scrap for recycling facilities, metal processors, foundries and secondary copper producers. Enquiries can cover different grades and material forms, subject to specifications, inspection and availability.",
    features: [
      "Millberry Copper",
      "Recycling Materials",
      "Industrial Processing",
      "Bulk Supply Enquiries",
    ],
    image: "/images/metal/copper.jpg",
    href: "/sectors/metals-scrap/copper/copper-scrap",
  },
];

const industries = [
  {
    title: "Electrical & Cable Manufacturers",
    description:
      "Copper is widely used in electrical wiring, cables, conductors and components. We cater to copper sourcing enquiries from manufacturers and processors.",
    icon: Factory,
  },
  {
    title: "Copper Fabricators",
    description:
      "Supporting businesses involved in copper fabrication, semi-finished products and the manufacturing of industrial copper components.",
    icon: Layers,
  },
  {
    title: "Metal Recycling Companies",
    description:
      "Copper scrap sourcing enquiries for recycling businesses, scrap processors and companies involved in recovering and processing secondary copper.",
    icon: Recycle,
  },
  {
    title: "Foundries & Smelters",
    description:
      "Copper-bearing materials for industrial melting, refining and metal recovery operations, subject to agreed material specifications.",
    icon: Factory,
  },
  {
    title: "Industrial Manufacturers",
    description:
      "Copper materials for manufacturers across engineering, electrical equipment, machinery and other industrial applications.",
    icon: Package,
  },
  {
    title: "International Commodity Buyers",
    description:
      "Copper sourcing and supply enquiries from importers, distributors and international commodity buyers requiring structured trade arrangements.",
    icon: Globe,
  },
];

const advantages = [
  {
    title: "Defined Product Requirements",
    description:
      "We review the required copper product, grade, quantity, origin and destination before discussing a supply arrangement.",
    icon: ClipboardCheck,
  },
  {
    title: "Supplier Coordination",
    description:
      "We coordinate with relevant suppliers to evaluate product availability, specifications and commercial requirements.",
    icon: BadgeCheck,
  },
  {
    title: "Inspection Coordination",
    description:
      "Independent inspection can be discussed and arranged according to the agreed inspection scope and transaction terms.",
    icon: ShieldCheck,
  },
  {
    title: "Trade Documentation",
    description:
      "Commercial and shipping documentation is coordinated in line with the agreed transaction structure and applicable requirements.",
    icon: FileCheck,
  },
  {
    title: "Logistics Coordination",
    description:
      "Shipment planning and logistics arrangements are discussed according to the agreed delivery point and Incoterm.",
    icon: Ship,
  },
  {
    title: "Spot & Contract Enquiries",
    description:
      "We consider both spot requirements and recurring supply enquiries, subject to supplier availability and mutually agreed terms.",
    icon: Boxes,
  },
];

const faqs = [
  {
    question: "Which copper products does Agrosyne deal in?",
    answer:
      "Our copper portfolio currently focuses on two categories: copper cathodes and copper scrap. Each product has a separate page covering its relevant details.",
  },
  {
    question: "Do you handle both refined copper and copper scrap?",
    answer:
      "Yes. We handle enquiries for refined copper cathodes as well as recyclable copper scrap, depending on the buyer's requirements and available supply.",
  },
  {
    question: "Can I enquire about bulk quantities?",
    answer:
      "Yes. You can share your required quantity, product, specifications and destination. The supply arrangement will be evaluated against the requirement and availability.",
  },
  {
    question: "Can buyers arrange independent inspection?",
    answer:
      "Independent inspection can be arranged where agreed by the parties. The inspection agency, location, scope and timing should be clearly defined in the commercial agreement.",
  },
  {
    question: "Which delivery terms can be discussed?",
    answer:
      "Delivery terms depend on the product, origin, destination and transaction structure. Applicable Incoterms can be discussed and agreed before the order is confirmed.",
  },
  {
    question: "Do you support international shipments?",
    answer:
      "We coordinate international trade and shipment arrangements according to the agreed transaction structure, delivery terms and applicable export and import requirements.",
  },
  {
    question: "What information should I share for a quotation?",
    answer:
      "Please share the copper product, required grade or specification, quantity, destination port and preferred delivery term. Any inspection or documentation requirements can also be included.",
  },
];

export default function CopperPage() {
  return (
    <>
      <Header />

      <main className="bg-white">

        {/* HERO */}

        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/metal/copper-hero.jpeg"
              alt="Copper metal commodity trade"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/70" />
          </div>

          <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-center px-6 py-24 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                COPPER COMMODITY SUPPLY
              </p>

              <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-7xl">
                Global Copper
                <br />
                Supply & Trade
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
                Agrosyne Global Commodity deals in refined copper cathodes
                and recyclable copper scrap for industrial manufacturers,
                metal processors, recyclers and international commodity
                buyers. Our approach focuses on defined product
                specifications, supplier coordination and structured
                international trade execution.
              </p>

              <div className="mt-8 flex flex-wrap gap-5">
                <Link
                  href="#copper-products"
                  className="inline-flex items-center rounded-xl bg-[#c89b57] px-8 py-4 text-base font-semibold text-white transition hover:bg-[#b78946]"
                >
                  Explore Copper Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-xl border border-white/50 px-8 py-4 text-base font-semibold text-white transition hover:bg-white hover:text-slate-900"
                >
                  Contact Us
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Defined</p>
                    <p className="text-sm text-slate-300">Specifications</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Ship className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Global</p>
                    <p className="text-sm text-slate-300">Trade Support</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Globe className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Industrial</p>
                    <p className="text-sm text-slate-300">Supply Focus</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COPPER OVERVIEW */}

        <section className="bg-white py-10">
          <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div className="relative">
              <div className="relative h-[700px] overflow-hidden rounded-3xl">
                <Image
                  src="/images/metal/copper-supply.jpeg"
                  alt="Copper industrial supply and materials"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 left-8 rounded-3xl bg-[#183766] px-8 py-8 text-white shadow-2xl">
                <p className="text-xs uppercase tracking-[0.35em] text-[#c89b57]">
                  COPPER COMMODITIES
                </p>
                <h3 className="mt-3 text-4xl font-bold">
                  Refined Copper
                  <br />
                  & Copper Scrap
                </h3>
                <p className="mt-3 text-slate-200">
                  Industrial Use • Processing • Recycling
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                ABOUT OUR COPPER BUSINESS
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Copper Supply
                <br />
                For Industrial
                <br />
                Requirements
              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">
                Copper is an important industrial metal used across
                electrical systems, power infrastructure, construction,
                engineering and manufacturing. Its role in electrical
                conductivity and industrial production makes reliable
                sourcing an important part of many supply chains.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Agrosyne's copper portfolio covers two distinct material
                categories: refined copper cathodes and copper scrap.
                These products serve different procurement and processing
                requirements, so each enquiry is considered according to
                its own specifications, quantity, origin and destination.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                We coordinate with suppliers and buyers to discuss
                availability, inspection arrangements, commercial terms
                and international delivery requirements before a
                transaction is finalised.
              </p>
            </div>
          </div>
        </section>

        {/* PRODUCT PORTFOLIO */}

        <section id="copper-products" className="bg-slate-50 py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                OUR COPPER PORTFOLIO
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Copper Products
                <br />
                We Supply
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Explore our two copper product categories. Each product
                page provides more information about the material,
                relevant requirements and enquiry process.
              </p>
            </div>

            <div className="mt-16 grid gap-10 lg:grid-cols-2">
              {products.map((item) => (
                <div
                  key={item.title}
                  className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-[320px] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-10">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#c89b57]">
                      {item.subtitle}
                    </p>

                    <h3 className="mt-4 text-4xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                      {item.description}
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      {item.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <BadgeCheck className="h-5 w-5 shrink-0 text-[#c89b57]" />
                          <span className="text-slate-700">{feature}</span>
                        </div>
                      ))}
                    </div>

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

        {/* INDUSTRIES */}

        <section className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                INDUSTRIES WE SERVE
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Supporting Copper
                <br />
                Buyers Across Industries
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Our copper supply activities are relevant to businesses
                involved in manufacturing, fabrication, processing,
                recycling and international commodity trade.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {industries.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#c89b57]/40 hover:shadow-2xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c89b57]/10 transition-all duration-300 group-hover:bg-[#c89b57]">
                      <Icon className="h-8 w-8 text-[#c89b57] transition-colors duration-300 group-hover:text-white" />
                    </div>

                    <h3 className="mt-8 text-2xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-5 text-base leading-8 text-slate-600">
                      {item.description}
                    </p>

                    <div className="my-8 h-px bg-slate-200" />

                    <Link
                      href="/contact"
                      className="inline-flex items-center text-base font-semibold text-[#c89b57] transition-all duration-300 group-hover:translate-x-1"
                    >
                      Discuss Your Requirement
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* QUALITY & INSPECTION */}

        <section className="bg-slate-50 py-8">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div className="relative">
              <div className="relative h-[800px] overflow-hidden rounded-3xl">
                <Image
                  src="/images/metal/cathode-inspection.jpeg"
                  alt="Copper material quality and inspection"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 left-8 rounded-3xl bg-[#183766] px-8 py-8 text-white shadow-2xl">
                <p className="text-xs uppercase tracking-[0.35em] text-[#c89b57]">
                  QUALITY & INSPECTION
                </p>
                <h3 className="mt-3 text-4xl font-bold">
                  Material
                  <br />
                  Verification
                </h3>
                <p className="mt-3 text-slate-200">
                  Specifications • Inspection • Documentation
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                QUALITY ASSURANCE
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Clear Specifications.
                <br />
                Defined Inspection.
              </h2>

              <p className="mt-8 text-lg leading-8 text-slate-600">
                Copper transactions require clarity on material
                specifications, grade, quantity, condition and inspection
                requirements. These details should be agreed before the
                order is confirmed to ensure that buyers and suppliers
                work against the same requirements.
              </p>

              <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                <div className="flex items-start gap-4">
                  <ClipboardCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Product Specifications
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Product grade and material requirements defined
                      before commercial confirmation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <ShieldCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Independent Inspection
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Inspection arrangements can be agreed with the
                      buyer and supplier for the relevant transaction.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FileCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Documentation
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Relevant commercial and shipping documents
                      coordinated as per agreed terms.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Package className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Delivery Requirements
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Delivery point, packaging and shipment conditions
                      clarified before execution.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="mt-10 inline-flex items-center rounded-xl bg-[#c89b57] px-8 py-4 text-base font-semibold text-white transition hover:bg-[#b78946]"
              >
                Discuss Inspection Requirements
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* WHY AGROSYNE */}

        <section className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                WHY AGROSYNE
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                A Structured Approach
                <br />
                to Copper Trade
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                From understanding the buyer's requirement to coordinating
                supply and shipment arrangements, we focus on clear
                communication and defined commercial terms throughout
                the transaction.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {advantages.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#c89b57]/40 hover:shadow-xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c89b57]/10 transition-all duration-300 group-hover:bg-[#c89b57]">
                      <Icon className="h-8 w-8 text-[#c89b57] transition-colors duration-300 group-hover:text-white" />
                    </div>

                    <h3 className="mt-8 text-2xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-5 leading-8 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section className="bg-slate-50 py-8">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                FREQUENTLY ASKED QUESTIONS
              </p>

              <h2 className="mt-5 text-5xl font-bold text-slate-900">
                Copper Trade
                <br />
                FAQs
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Answers to common questions about our copper products,
                inspection arrangements and international supply process.
              </p>
            </div>

            <div className="mt-14 space-y-5">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  open={index === 0}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between px-8 py-6 text-left">
                    <h3 className="pr-6 text-lg font-semibold text-slate-900">
                      {faq.question}
                    </h3>

                    <span className="text-2xl font-light text-[#c89b57] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <div className="border-t border-slate-100 px-8 py-6">
                    <p className="leading-8 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}

        <section className="bg-slate-950 py-8">
          <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
              COPPER SUPPLY ENQUIRIES
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              Have a Copper
              <br />
              Procurement Requirement?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Share your required product, grade, quantity and destination
              port. Our team will review the requirement and discuss the
              relevant supply and delivery arrangements.
            </p>

            <div className="mt-9">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-xl bg-[#c89b57] px-8 py-4 text-base font-semibold text-white transition hover:bg-[#b78946]"
              >
                Send Your Enquiry
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
