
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
  ShieldCheck,
  Ship,
  Boxes,
  Scale,
  Recycle,
} from "lucide-react";

const specifications = [
  {
    label: "Product",
    value: "Used Beverage Cans (UBC)",
  },
  {
    label: "Material",
    value: "Post-consumer aluminium beverage cans",
  },
  {
    label: "Material Type",
    value: "Recyclable aluminium scrap",
  },
  {
    label: "Condition",
    value: "Used, sorted and prepared for recycling",
  },
  {
    label: "Form",
    value: "Loose or compressed bales, as agreed",
  },
  {
    label: "Aluminium Content",
    value: "Subject to material composition and inspection",
  },
  {
    label: "Contamination",
    value: "As per agreed buyer specifications",
  },
  {
    label: "Moisture",
    value: "As per agreed quality parameters",
  },
  {
    label: "Origin",
    value: "As specified in the commercial offer",
  },
  {
    label: "Quantity",
    value: "As per buyer requirement and availability",
  },
  {
    label: "Packaging",
    value: "Compressed bales or loose material, as agreed",
  },
  {
    label: "Inspection",
    value: "As agreed between buyer and seller",
  },
];

const applications = [
  {
    title: "Secondary Aluminium Production",
    description:
      "Used beverage cans are processed and remelted to recover aluminium, providing recyclable feedstock for secondary aluminium production.",
    icon: Factory,
  },
  {
    title: "Aluminium Rolling Mills",
    description:
      "Recovered aluminium from UBC can be processed into suitable feedstock for manufacturing aluminium sheets, coils and other rolled products.",
    icon: Boxes,
  },
  {
    title: "Packaging Industry",
    description:
      "Recycled aluminium can be used in the production of new beverage cans and other aluminium packaging products, subject to processing and quality requirements.",
    icon: Package,
  },
  {
    title: "Metal Recycling Facilities",
    description:
      "UBC is a recyclable material handled by scrap processors and recycling facilities for sorting, preparation and recovery of aluminium.",
    icon: Recycle,
  },
];

const tradeSteps = [
  {
    number: "01",
    title: "Buyer Requirement",
    description:
      "The buyer shares the required quantity, UBC quality expectations, preferred bale condition, destination port and delivery term.",
  },
  {
    number: "02",
    title: "Offer & Specification",
    description:
      "Material availability, origin, contamination limits, moisture parameters, packaging, pricing and commercial terms are discussed.",
  },
  {
    number: "03",
    title: "Order Confirmation",
    description:
      "The parties agree on the contract, payment structure, inspection scope, delivery obligations and required documentation.",
  },
  {
    number: "04",
    title: "Inspection & Verification",
    description:
      "Physical inspection and any agreed third-party verification are coordinated according to the contractual quality parameters.",
  },
  {
    number: "05",
    title: "Shipment & Documents",
    description:
      "Shipment arrangements and applicable commercial and transport documents are handled according to the agreed delivery terms.",
  },
];

const faqs = [
  {
    question: "What does UBC stand for?",
    answer:
      "UBC stands for Used Beverage Cans. It generally refers to post-consumer aluminium beverage cans collected for recycling and recovery of aluminium.",
  },
  {
    question: "What is aluminium UBC scrap?",
    answer:
      "Aluminium UBC scrap consists of used aluminium beverage cans collected after consumption. The material is sorted and prepared for recycling, usually through remelting and further processing.",
  },
  {
    question: "How is aluminium UBC supplied?",
    answer:
      "UBC may be supplied loose or in compressed bales, depending on the supplier's processing facilities and buyer requirements. The packaging format should be confirmed before order placement.",
  },
  {
    question: "What specifications should buyers check before purchasing UBC?",
    answer:
      "Important parameters include aluminium content, contamination, moisture, foreign material, bale condition and consistency. Buyers should define acceptable limits for each parameter before confirming the transaction.",
  },
  {
    question: "Why is contamination important in UBC scrap?",
    answer:
      "Non-aluminium materials such as steel, plastic, glass, paper and other foreign substances can affect the usable material quantity and recycling process. Contamination limits should therefore be clearly agreed.",
  },
  {
    question: "Does aluminium UBC need to be compressed into bales?",
    answer:
      "Not necessarily. UBC can be supplied loose or in compressed bales. Baled material is commonly preferred for handling, storage and transportation, but the final arrangement depends on the buyer and supplier.",
  },
  {
    question: "Can buyers arrange independent inspection?",
    answer:
      "Independent inspection can be arranged if agreed by the buyer and seller. The inspection agency, location, sampling procedure and quality parameters should be defined before the transaction proceeds.",
  },
  {
    question: "What documents should be checked?",
    answer:
      "Depending on the transaction, relevant documents may include the commercial invoice, packing list, certificate of origin, inspection report and transport or shipping documents. Applicable export and import documentation should also be confirmed.",
  },
  {
    question: "What information is needed for a UBC quotation?",
    answer:
      "Please share the required quantity, preferred material condition, quality parameters, destination port and preferred delivery term. Any specific contamination or moisture limits should also be mentioned.",
  },
];

export default function AluminiumUBCPage() {
  return (
    <>
      <Header />

      <main className="bg-white">
        {/* HERO */}

        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/metal/ubc.jpg"
              alt="Aluminium UBC scrap and recyclable aluminium material"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/70" />
          </div>

          <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-center px-6 py-24 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                NON-FERROUS METAL PRODUCTS
              </p>

              <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-7xl">
                Aluminium
                <br />
                UBC Scrap
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
                Agrosyne Global Commodity handles aluminium UBC
                supply enquiries for recycling facilities, secondary
                aluminium producers, metal processors and international
                commodity buyers. We work around defined material
                specifications, quality parameters, verified quantities
                and agreed international trade arrangements.
              </p>

              <div className="mt-8 flex flex-wrap gap-5">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-xl bg-[#c89b57] px-8 py-4 text-base font-semibold text-white transition hover:bg-[#b78946]"
                >
                  Request a Quotation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>

                <Link
                  href="/sectors/metals-scrap/aluminium"
                  className="inline-flex items-center rounded-xl border border-white/50 px-8 py-4 text-base font-semibold text-white transition hover:bg-white hover:text-slate-900"
                >
                  Back to Aluminium
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <Recycle className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Recyclable</p>
                    <p className="text-sm text-slate-300">Aluminium Scrap</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Inspection</p>
                    <p className="text-sm text-slate-300">As Agreed</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Globe className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">International</p>
                    <p className="text-sm text-slate-300">Trade Supply</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT OVERVIEW */}

        <section className="bg-white py-10">
          <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div className="relative">
              <div className="relative h-[750px] overflow-hidden rounded-3xl">
                <Image
                  src="/images/metal/supply.jpg"
                  alt="Aluminium recycling and industrial metal supply"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 left-8 rounded-3xl bg-[#183766] px-8 py-8 text-white shadow-2xl">
                <p className="text-xs uppercase tracking-[0.35em] text-[#c89b57]">
                  ALUMINIUM PRODUCTS
                </p>
                <h3 className="mt-3 text-4xl font-bold">
                  Aluminium
                  <br />
                  UBC Scrap
                </h3>
                <p className="mt-3 text-slate-200">
                  Recycling • Recovery • Supply
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                ABOUT ALUMINIUM UBC
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Recyclable
                <br />
                Aluminium For
                <br />
                Industrial Use
              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">
                Used Beverage Cans, commonly known as UBC, are
                post-consumer aluminium cans collected for recycling.
                They are an important source of recyclable aluminium
                for secondary metal producers and recycling facilities.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                UBC scrap is generally supplied loose or in compressed
                bales, depending on the collection and processing
                arrangements. Material quality can vary based on
                sorting, handling, contamination and moisture levels.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Agrosyne handles aluminium UBC enquiries based on
                material condition, quality parameters, quantity,
                origin, destination and delivery requirements.
                Commercial offers are evaluated against available
                supply and mutually agreed terms.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center rounded-xl bg-[#c89b57] px-8 py-4 text-base font-semibold text-white transition hover:bg-[#b78946]"
              >
                Discuss Your Requirement
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* SPECIFICATIONS */}

        <section className="bg-slate-50 py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                PRODUCT INFORMATION
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Aluminium UBC
                <br />
                Specifications
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                The following outlines commonly discussed commercial
                and quality parameters. Final specifications and
                acceptable tolerances must be confirmed against
                the supplier's offer and the agreed purchase contract.
              </p>
            </div>

            <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              {specifications.map((item, index) => (
                <div
                  key={item.label}
                  className={`grid gap-2 px-8 py-6 sm:grid-cols-2 ${
                    index !== specifications.length - 1
                      ? "border-b border-slate-200"
                      : ""
                  }`}
                >
                  <p className="font-semibold text-slate-900">
                    {item.label}
                  </p>
                  <p className="leading-7 text-slate-600 sm:text-right">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <p className="mx-auto mt-6 max-w-5xl text-sm leading-7 text-slate-500">
              Note: Aluminium content, contamination, moisture,
              foreign material, bale dimensions, weight, origin and
              other quality parameters are subject to the specific
              supplier offer and contract. Actual material quality
              should be verified through the agreed inspection procedure.
            </p>
          </div>
        </section>

        {/* APPLICATIONS */}

        <section className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                INDUSTRIAL APPLICATIONS
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Where Aluminium
                <br />
                UBC Is Used
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Recovered aluminium from used beverage cans can
                be processed and recycled into raw material for
                various aluminium manufacturing and industrial
                applications.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {applications.map((item) => {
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

        {/* PACKAGING & LOGISTICS */}

        <section className="bg-slate-50 py-10">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                PACKAGING & SHIPMENT
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Prepared For
                <br />
                International
                <br />
                Transportation
              </h2>

              <p className="mt-8 text-lg leading-8 text-slate-600">
                Aluminium UBC is commonly supplied in compressed
                bales or loose form. The packaging arrangement
                depends on the supplier's processing capabilities,
                material condition and buyer requirements.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <Package className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Bale Configuration
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Compressed UBC bales are prepared for
                      handling and transportation. Bale dimensions,
                      density, strapping and packing configuration
                      should be confirmed before shipment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Scale className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Weight & Quantity
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Net weight, gross weight, bale weight and
                      total shipment quantity are confirmed through
                      the agreed weighing and documentation procedure.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Ship className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Shipment Arrangements
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Loading, freight, insurance and delivery
                      responsibilities depend on the agreed
                      Incoterm and named delivery point.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[700px] overflow-hidden rounded-3xl">
              <Image
                src="/images/metal/ubccontainer.jpeg"
                alt="Aluminium material prepared for industrial supply"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* INSPECTION & DOCUMENTATION */}

        <section className="bg-white py-10">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div className="relative h-[700px] overflow-hidden rounded-3xl">
              <Image
                src="/images/metal/ubc-inspection.jpeg"
                alt="Industrial scrap material quality inspection"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                INSPECTION & VERIFICATION
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Verify The
                <br />
                Material Before
                <br />
                Shipment
              </h2>

              <p className="mt-8 text-lg leading-8 text-slate-600">
                Inspection requirements should be established
                before order confirmation. The buyer and seller
                should agree on the inspection location, scope,
                sampling procedure and quality parameters that
                will be used to verify the material.
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <ClipboardCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Physical Inspection
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Visual condition, bale consistency, packaging,
                    foreign material and general material condition
                    checks as agreed.
                  </p>
                </div>

                <div>
                  <BadgeCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Quality Assessment
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Assessment of contamination, moisture,
                    material composition and other agreed
                    quality parameters.
                  </p>
                </div>

                <div>
                  <FileCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Document Review
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Review of packing details, origin information,
                    inspection reports and relevant commercial
                    documents.
                  </p>
                </div>

                <div>
                  <ShieldCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Independent Agency
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    An independent inspection agency may be
                    appointed under the agreed inspection terms
                    and scope.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRADE PROCESS */}

        <section className="bg-slate-50 py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                HOW THE TRADE PROCESS WORKS
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                From Enquiry
                <br />
                To Shipment
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Each aluminium UBC transaction is structured
                around the agreed material quality, commercial
                terms, inspection requirements and delivery
                responsibilities.
              </p>
            </div>

            <div className="relative mt-10">
              <div className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-[#c89b57]/40 xl:block" />

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5 xl:pb-8">
                {tradeSteps.map((step) => (
                  <div
                    key={step.number}
                    className="relative text-center xl:hover:z-20"
                  >
                    <div className="group/step relative z-10 flex flex-col items-center">
                      <div className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-[#c89b57] bg-white text-xl font-bold text-[#c89b57] shadow-sm transition-all duration-300 hover:bg-[#c89b57] hover:text-white focus-within:bg-[#c89b57] focus-within:text-white">
                        <span tabIndex={0} className="outline-none">
                          {step.number}
                        </span>
                      </div>

                      <div className="mt-5 w-full rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm xl:absolute xl:left-1/2 xl:top-20 xl:mt-0 xl:w-72 xl:-translate-x-1/2 xl:scale-95 xl:opacity-0 xl:pointer-events-none xl:shadow-xl xl:transition-all xl:duration-300 xl:group-hover/step:scale-100 xl:group-hover/step:opacity-100 xl:group-hover/step:pointer-events-auto xl:group-focus-within/step:scale-100 xl:group-focus-within/step:opacity-100 xl:group-focus-within/step:pointer-events-auto">
                        <h3 className="text-lg font-bold text-slate-900">
                          {step.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section className="bg-white py-12">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                FREQUENTLY ASKED QUESTIONS
              </p>

              <h2 className="mt-5 text-5xl font-bold text-slate-900">
                Aluminium UBC
                <br />
                FAQs
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Important information about used beverage cans,
                material quality, packaging, inspection and
                international supply.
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
              ALUMINIUM UBC ENQUIRIES
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              Looking to Source
              <br />
              Aluminium UBC Scrap?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Share your required quantity, material condition,
              quality parameters, destination port and preferred
              delivery terms. Our team will review your requirement
              and discuss the relevant supply arrangements.
            </p>

            <div className="mt-9">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-xl bg-[#c89b57] px-8 py-4 text-base font-semibold text-white transition hover:bg-[#b78946]"
              >
                Submit Your Requirement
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
