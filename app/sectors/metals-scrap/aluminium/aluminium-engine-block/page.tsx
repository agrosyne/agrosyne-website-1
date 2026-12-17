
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
  Building2,
} from "lucide-react";

const specifications = [
  {
    label: "Product",
    value: "Aluminium Engine Block Scrap",
  },
  {
    label: "Product Type",
    value: "Used or recovered cast aluminium engine blocks",
  },
  {
    label: "Material",
    value: "Aluminium alloy, subject to actual material composition",
  },
  {
    label: "Grade",
    value: "As per buyer requirement and supplier availability",
  },
  {
    label: "Composition",
    value: "As per agreed technical specification and inspection",
  },
  {
    label: "Attachments",
    value: "Steel, iron and other attachments as mutually agreed",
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
    value: "Bulk or containerised loading, as agreed",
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
      "Aluminium engine block scrap is used as a recyclable feedstock by secondary aluminium producers. After sorting, separation and suitable processing, recovered aluminium can be remelted for further industrial use.",
    icon: Factory,
  },
  {
    title: "Foundries & Metal Casting",
    description:
      "Processed engine block scrap can serve as raw material for foundries and metal casting operations, subject to alloy composition, contamination limits and the intended casting application.",
    icon: Boxes,
  },
  {
    title: "Automotive Components",
    description:
      "Recovered aluminium from engine block scrap can be reprocessed into aluminium alloys used in the manufacture of automotive components and other vehicle-related parts.",
    icon: Building2,
  },
  {
    title: "Industrial Recycling",
    description:
      "Recycling facilities process recovered engine blocks through sorting, separation and melting operations to recover aluminium for industrial manufacturing applications.",
    icon: Package,
  },
];

const tradeSteps = [
  {
    number: "01",
    title: "Buyer Requirement",
    description:
      "The buyer shares the required quantity, material specifications, acceptable attachments or contamination limits, destination port and preferred delivery term.",
  },
  {
    number: "02",
    title: "Offer & Specification",
    description:
      "Material availability, condition, composition, origin, pricing, loading location and commercial terms are discussed against the buyer's requirement.",
  },
  {
    number: "03",
    title: "Order Confirmation",
    description:
      "The parties agree on the contract, payment structure, inspection scope, delivery obligations and required documentation before proceeding.",
  },
  {
    number: "04",
    title: "Inspection & Verification",
    description:
      "Physical inspection and any agreed third-party verification are coordinated to assess material condition, attachments, quantity and other contractual specifications.",
  },
  {
    number: "05",
    title: "Shipment & Documents",
    description:
      "Loading, shipment arrangements and applicable commercial and transport documents are handled according to the agreed delivery terms.",
  },
];

const faqs = [
  {
    question: "What is aluminium engine block scrap?",
    answer:
      "Aluminium engine block scrap consists of recovered aluminium engine blocks obtained from used, dismantled or end-of-life automotive engines. It is traded as a recyclable raw material for secondary aluminium production and industrial processing.",
  },
  {
    question: "Are all aluminium engine blocks made from the same alloy?",
    answer:
      "No. Engine blocks may be manufactured using different aluminium alloys depending on the engine design, manufacturer and application. The actual composition should be confirmed through the supplier's technical information and, where required, chemical analysis.",
  },
  {
    question: "Can aluminium engine block scrap contain iron or steel?",
    answer:
      "Yes. Used engine blocks may contain steel liners, bolts, inserts and other non-aluminium attachments. Buyers should clearly define acceptable attachment and contamination limits before confirming an order.",
  },
  {
    question: "What specifications should buyers check?",
    answer:
      "Important parameters include material condition, alloy composition, aluminium content, attached ferrous components, oil or other contamination, moisture, quantity and packaging. Final acceptance criteria should be agreed before the transaction.",
  },
  {
    question: "How is aluminium engine block scrap processed?",
    answer:
      "Processing generally involves sorting, removal of unwanted attachments, separation of ferrous materials and preparation for melting. The exact process depends on the condition of the material and the recycling facility.",
  },
  {
    question: "Can buyers arrange physical inspection?",
    answer:
      "Yes. Physical inspection can be arranged at the agreed material location, subject to the seller's availability and contractual arrangements. An independent inspection agency may also be appointed if agreed by both parties.",
  },
  {
    question: "How is aluminium engine block scrap packed?",
    answer:
      "The material may be supplied in bulk or through suitable container loading arrangements. Packaging, loading method, container weight and securing requirements depend on the material condition, facility and shipment arrangement.",
  },
  {
    question: "Which delivery terms are available?",
    answer:
      "Delivery terms such as FOB, FCA or CIF may be discussed depending on the material location, loading arrangements, destination and responsibilities agreed between buyer and seller.",
  },
  {
    question: "What documents should be checked?",
    answer:
      "Depending on the transaction, relevant documents may include the commercial invoice, packing list, certificate of origin, inspection report and transport or shipping documents. Applicable export documentation should also be confirmed.",
  },
  {
    question: "What information is needed for a quotation?",
    answer:
      "Please share the required quantity, material specifications, acceptable attachment or contamination limits, destination port and preferred delivery term. This helps us review the requirement against available supply.",
  },
];

export default function AluminiumEngineBlockPage() {
  return (
    <>
      <Header />

      <main className="bg-white">
        {/* HERO */}

        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/metal/engine-hero.jpeg"
              alt="Aluminium engine block scrap and aluminium metal supply"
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
                Engine Block Scrap
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
                Agrosyne Global Commodity handles aluminium engine block
                scrap supply enquiries for recyclers, secondary aluminium
                producers, foundries and international commodity buyers.
                We work around defined material conditions, agreed
                specifications, inspection requirements and international
                trade arrangements.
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
                  <BadgeCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Material Based</p>
                    <p className="text-sm text-slate-300">Specifications</p>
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
                  src="/images/metal/enginecontainer.jpeg"
                  alt="Recovered aluminium scrap for industrial supply"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 left-8 rounded-3xl bg-[#183766] px-8 py-8 text-white shadow-2xl">
                <p className="text-xs uppercase tracking-[0.35em] text-[#c89b57]">
                  ALUMINIUM SCRAP PRODUCTS
                </p>
                <h3 className="mt-3 text-4xl font-bold">
                  Engine Block
                  <br />
                  Scrap
                </h3>
                <p className="mt-3 text-slate-200">
                  Cast Aluminium • Recycling • Supply
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                ABOUT ALUMINIUM ENGINE BLOCK SCRAP
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Recovered
                <br />
                Aluminium For
                <br />
                Recycling
              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">
                Aluminium engine block scrap is recovered from used
                and dismantled automotive engines. It is an important
                category of cast aluminium scrap traded for recycling,
                secondary aluminium production and further industrial
                processing.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                The material may vary in alloy composition, physical
                condition and level of attached components. Depending
                on the engine design, engine blocks can contain steel
                liners, inserts, bolts and other non-aluminium parts.
                These factors influence material evaluation and
                commercial acceptance.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Agrosyne handles aluminium engine block scrap enquiries
                based on material condition, composition, quantity,
                origin, destination and delivery requirements. Commercial
                offers are evaluated against available supply and
                mutually agreed specifications.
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
                Aluminium Engine Block
                <br />
                Scrap Specifications
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                The following outlines commonly discussed commercial
                parameters. Final material condition, composition and
                technical specifications must be confirmed against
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
              Note: Aluminium content, alloy composition, attached
              ferrous components, oil or other contamination, moisture,
              material condition and quantity are subject to the
              specific supplier offer and contract. Inspection and
              applicable testing should be agreed before purchase.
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
                Where Aluminium Engine
                <br />
                Block Scrap Is Used
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Recovered engine block material is used as a recyclable
                raw material by industrial processors and aluminium
                recycling facilities. Its suitability depends on
                composition, material condition and processing
                requirements.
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
                Aluminium engine block scrap is generally handled
                according to its physical condition, size, weight
                and loading facility. Bulk handling or containerised
                shipment may be considered depending on the material
                and agreed logistics arrangement.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <Package className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Material Preparation
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Sorting, removal of unwanted attachments and
                      preparation of the material are handled
                      according to the agreed specifications.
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
                      Net weight, gross weight and shipment quantity
                      are established through the agreed weighing
                      and loading procedure.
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
                src="/images/metal/enginecontainer.jpeg"
                alt="Aluminium scrap material for industrial supply"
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
                src="/images/metal/engine-inspection.jpeg"
                alt="Aluminium scrap inspection and quality verification"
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
                sampling procedure and the documents that will
                be used to verify the material.
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <ClipboardCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Physical Inspection
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Assessment of material condition, engine block
                    form, visible attachments, contamination and
                    general lot condition.
                  </p>
                </div>

                <div>
                  <BadgeCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Material Analysis
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Chemical analysis or testing to verify alloy
                    composition and other agreed technical
                    parameters, where required.
                  </p>
                </div>

                <div>
                  <FileCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Document Review
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Review of origin details, commercial information,
                    packing details and applicable export documents.
                  </p>
                </div>

                <div>
                  <ShieldCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Independent Agency
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    An independent inspection agency may be appointed
                    under the agreed inspection terms and scope.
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
                Each aluminium engine block scrap transaction is
                structured around the agreed material specifications,
                commercial terms, inspection requirements and
                delivery responsibilities.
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

                      <div className="mt-5 w-full rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm xl:pointer-events-none xl:absolute xl:left-1/2 xl:top-20 xl:mt-0 xl:w-72 xl:-translate-x-1/2 xl:scale-95 xl:opacity-0 xl:shadow-xl xl:transition-all xl:duration-300 xl:group-hover/step:pointer-events-auto xl:group-hover/step:scale-100 xl:group-hover/step:opacity-100 xl:group-focus-within/step:pointer-events-auto xl:group-focus-within/step:scale-100 xl:group-focus-within/step:opacity-100">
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
                Aluminium Engine Block
                <br />
                Scrap FAQs
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Important information about aluminium engine block
                scrap, material composition, specifications, inspection
                and international supply.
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
              ALUMINIUM ENGINE BLOCK SCRAP ENQUIRIES
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              Looking to Source
              <br />
              Aluminium Engine Block Scrap?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Share your required quantity, material specifications,
              acceptable attachment limits, destination port and
              preferred delivery terms. Our team will review your
              requirement and discuss the relevant supply arrangements.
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
