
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
  Zap,
  Boxes,
  Scale,
} from "lucide-react";

const specifications = [
  {
    label: "Product",
    value: "Copper Scrap",
  },
  {
    label: "Primary Material",
    value: "Millberry / Bare Bright Copper Wire Scrap",
  },
  {
    label: "Material Form",
    value: "Clean, uncoated and unalloyed copper wire, subject to grade",
  },
  {
    label: "Other Categories",
    value: "Other copper scrap grades, subject to availability",
  },
  {
    label: "Origin",
    value: "As specified in the commercial offer",
  },
  {
    label: "Quantity",
    value: "As per buyer requirement and available supply",
  },
  {
    label: "Packaging",
    value: "Loose, bundled or packed as agreed",
  },
  {
    label: "Inspection",
    value: "Physical inspection and independent verification, as agreed",
  },
];

const scrapCategories = [
  {
    title: "Millberry Copper Scrap",
    description:
      "Bare bright copper wire scrap, generally consisting of clean, uncoated, unalloyed and uninsulated copper wire. Appearance, cleanliness, oxidation and permissible contamination should be confirmed against the agreed grade.",
    icon: Zap,
  },
  {
    title: "Berry Copper Scrap",
    description:
      "A commercial category of copper wire scrap that may include material with different surface conditions or characteristics from bare bright wire. The exact grade description and acceptance criteria should be agreed before purchase.",
    icon: Boxes,
  },
  {
    title: "Copper Tubes & Pipes",
    description:
      "Recyclable copper tubing and pipe material generated from industrial, commercial and other applications. The presence of fittings, coatings, insulation or other attachments should be assessed.",
    icon: Package,
  },
  {
    title: "Other Copper Scrap",
    description:
      "Additional copper scrap forms may include copper chops, mixed copper and other recyclable copper materials, depending on availability and the buyer's specification.",
    icon: Factory,
  },
];

const applications = [
  {
    title: "Copper Smelting & Refining",
    description:
      "Copper scrap can be processed through suitable recycling and refining operations to recover copper for further industrial use.",
    icon: Factory,
  },
  {
    title: "Wire & Cable Manufacturing",
    description:
      "Recovered copper can be used as feedstock for producing copper wire, rods and other electrical conductor products, subject to processing requirements.",
    icon: Zap,
  },
  {
    title: "Metal Recycling",
    description:
      "Copper scrap forms an important recyclable raw material for metal recovery facilities and secondary copper processors.",
    icon: Boxes,
  },
  {
    title: "Industrial Manufacturing",
    description:
      "Processed and recovered copper can supply manufacturers of electrical components, industrial equipment and various copper products.",
    icon: Package,
  },
];

const tradeSteps = [
  {
    number: "01",
    title: "Buyer Requirement",
    description:
      "The buyer shares the required copper scrap grade, quantity, destination port, preferred delivery term and any specific quality requirements.",
  },
  {
    number: "02",
    title: "Offer & Specification",
    description:
      "The material description, available quantity, origin, photographs, inspection requirements, pricing and commercial terms are discussed.",
  },
  {
    number: "03",
    title: "Order Confirmation",
    description:
      "The parties agree on the contract, payment structure, material acceptance criteria, inspection procedure and delivery responsibilities.",
  },
  {
    number: "04",
    title: "Inspection & Verification",
    description:
      "The material is inspected according to the agreed procedure. This may include physical checks, sorting, weighing, sampling and independent inspection.",
  },
  {
    number: "05",
    title: "Loading & Shipment",
    description:
      "Once the agreed inspection and contractual requirements are completed, loading and shipment arrangements proceed under the agreed delivery terms.",
  },
];

const faqs = [
  {
    question: "What is Millberry copper scrap?",
    answer:
      "Millberry, commonly referred to as bare bright copper wire scrap, generally consists of clean, uncoated, unalloyed and uninsulated copper wire. The precise acceptance criteria, including wire condition, oxidation and contamination limits, should be confirmed in the purchase contract.",
  },
  {
    question: "Is Millberry the same as copper cathode?",
    answer:
      "No. Copper cathodes are refined copper products, whereas Millberry is a category of recyclable copper scrap. Scrap requires suitable processing and recovery operations before it can become refined copper.",
  },
  {
    question: "What is the purity of Millberry copper scrap?",
    answer:
      "The actual copper content depends on the material condition, grade definition and presence of contamination or other materials. A fixed purity should not be assumed from the trade name alone. Buyers should define the required quality parameters and verification method before purchase.",
  },
  {
    question: "What other copper scrap grades are available?",
    answer:
      "Depending on supply, copper scrap categories may include Berry, copper tubes and pipes, copper chops and mixed copper scrap. These are different material categories and should not be treated as interchangeable. Availability and specifications are confirmed against each offer.",
  },
  {
    question: "Can buyers arrange SGS inspection?",
    answer:
      "An independent inspection agency such as SGS can be appointed if agreed by the buyer and seller. The inspection location, scope, sampling method, weighing procedure and acceptance criteria should be established before the inspection takes place.",
  },
  {
    question: "What is checked during copper scrap inspection?",
    answer:
      "Inspection may cover material identity, visual condition, sorting, attachments, insulation, coatings, oxidation, foreign materials, moisture, quantity and weight. Sampling or laboratory testing can also be arranged where required and agreed by the parties.",
  },
  {
    question: "How is copper scrap packed for shipment?",
    answer:
      "Depending on the material form and handling requirements, copper scrap may be shipped loose, in bundles, bags or other suitable packing. The packing method, container loading plan, net weight and gross weight should be confirmed before shipment.",
  },
  {
    question: "Which delivery terms are available?",
    answer:
      "Delivery terms depend on the supplier, origin, destination and logistics arrangement. Terms such as FCA, FOB or CIF may be considered where appropriate. The applicable Incoterm and named place or port must be clearly stated in the contract.",
  },
  {
    question: "What information is needed for a quotation?",
    answer:
      "Please share the required copper scrap grade, quantity, destination port, preferred delivery term and any specific quality or inspection requirements. Photographs or a detailed material specification can also help clarify the requirement.",
  },
];

export default function CopperScrapPage() {
  return (
    <>
      <Header />

      <main className="bg-white">
        {/* HERO */}

        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/metal/copper.jpg"
              alt="Copper scrap and recyclable copper material"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/70" />
          </div>

          <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-center px-6 py-24 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                RECYCLABLE COPPER MATERIALS
              </p>

              <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-7xl">
                Millberry
                <br />
                Copper Scrap
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
                Agrosyne Global Commodity handles copper scrap supply
                enquiries for recyclers, metal processors, manufacturers
                and international commodity buyers. Our enquiries cover
                Millberry copper wire scrap and other copper scrap
                categories, based on defined material specifications
                and agreed trade arrangements.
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
                  href="/sectors/metals-scrap/copper"
                  className="inline-flex items-center rounded-xl border border-white/50 px-8 py-4 text-base font-semibold text-white transition hover:bg-white hover:text-slate-900"
                >
                  Back to Copper
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Millberry</p>
                    <p className="text-sm text-slate-300">Scrap Enquiries</p>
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
                  src="/images/metal/copper-supply2.jpeg"
                  alt="Copper material for recycling and industrial processing"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 left-8 rounded-3xl bg-[#183766] px-8 py-8 text-white shadow-2xl">
                <p className="text-xs uppercase tracking-[0.35em] text-[#c89b57]">
                  RECYCLABLE COPPER
                </p>
                <h3 className="mt-3 text-4xl font-bold">
                  Copper
                  <br />
                  Scrap
                </h3>
                <p className="mt-3 text-slate-200">
                  Material • Grade • Inspection
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                ABOUT COPPER SCRAP
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Recyclable Copper
                <br />
                For Industrial
                <br />
                Processing
              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">
                Copper scrap is a recyclable raw material recovered
                from manufacturing processes, electrical products,
                industrial equipment and other copper-containing
                materials. It is processed through suitable recycling
                operations to recover copper for further use.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Millberry, also known as bare bright copper wire scrap,
                is a commonly traded category. It generally refers to
                clean, uncoated and uninsulated copper wire. Its
                acceptance depends on the actual material condition
                and the grade requirements agreed between buyer
                and seller.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Agrosyne handles copper scrap enquiries based on
                material category, quantity, origin, destination,
                inspection requirements and delivery terms. Each
                commercial offer is considered against the specific
                material available and the buyer's requirements.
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
                Copper Scrap
                <br />
                Specifications
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                The following outlines commonly discussed commercial
                parameters. Actual material characteristics and
                acceptance criteria must be confirmed against the
                supplier's offer and the agreed purchase contract.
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
              Note: Copper content, material condition, contamination
              limits, moisture, weight, packaging, origin and other
              technical parameters depend on the specific grade and
              supply. The agreed specification and inspection procedure
              should determine material acceptance.
            </p>
          </div>
        </section>

        {/* SCRAP CATEGORIES */}

        <section className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                COPPER SCRAP CATEGORIES
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Different Forms
                <br />
                Of Copper Scrap
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Copper scrap is traded in different material forms
                and commercial grades. The grade description, condition
                and acceptance criteria should always be confirmed
                before a transaction.
              </p>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {scrapCategories.map((item) => {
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

        {/* APPLICATIONS */}

        <section className="bg-slate-50 py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                INDUSTRIAL APPLICATIONS
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Where Recovered
                <br />
                Copper Is Used
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Copper scrap is an important recyclable input for
                secondary copper processors, metal recyclers and
                manufacturers using recovered copper in their
                production processes.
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

        <section className="bg-white py-10">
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
                Copper scrap packaging depends on the material form,
                handling requirements, loading method and destination.
                Loose or bundled material may be used where suitable
                and permitted under the applicable transport and
                shipping requirements.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <Package className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Packing Configuration
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Loose loading, bundles, bags or other suitable
                      packing arrangements are determined by the
                      material and agreed handling procedure.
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
                      should be established through the agreed
                      weighing and documentation procedure.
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
                      Loading, freight, customs responsibilities,
                      insurance and delivery obligations depend on
                      the agreed Incoterm and named delivery point.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[700px] overflow-hidden rounded-3xl">
              <Image
                src="/images/metal/copper-crane.jpeg"
                alt="Copper material prepared for industrial transportation"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* INSPECTION & DOCUMENTATION */}

        <section className="bg-slate-50 py-10">
          <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
            <div className="relative h-[700px] overflow-hidden rounded-3xl">
              <Image
                src="/images/metal/Copper-inspection.jpeg"
                alt="Copper material quality inspection"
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
                Copper scrap should be inspected against the grade
                description and acceptance criteria agreed in the
                contract. The buyer and seller should establish the
                inspection location, scope, sampling procedure and
                verification method before the transaction proceeds.
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <ClipboardCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Physical Inspection
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Visual condition, material identity, sorting,
                    insulation, coatings, attachments and visible
                    foreign materials.
                  </p>
                </div>

                <div>
                  <BadgeCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Quality Verification
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Sampling, testing and assessment of copper content
                    or other agreed quality parameters, where required.
                  </p>
                </div>

                <div>
                  <FileCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Document Review
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Review of origin details, packing information,
                    weight records and relevant commercial documents.
                  </p>
                </div>

                <div>
                  <ShieldCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Independent Agency
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    An independent inspection agency may be appointed
                    for physical inspection, sampling or testing
                    under the agreed inspection terms.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TRADE PROCESS */}

        <section className="bg-white py-10">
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
                Each copper scrap transaction is structured around
                the agreed material grade, commercial terms, inspection
                requirements and delivery responsibilities.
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

        <section className="bg-slate-50 py-12">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                FREQUENTLY ASKED QUESTIONS
              </p>

              <h2 className="mt-5 text-5xl font-bold text-slate-900">
                Copper Scrap
                <br />
                FAQs
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Important information about copper scrap grades,
                material characteristics, inspection and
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
              COPPER SCRAP ENQUIRIES
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              Looking to Source
              <br />
              Copper Scrap?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Share your required grade, quantity, destination port
              and preferred delivery terms. Our team will review
              your requirement and discuss the relevant supply
              arrangements.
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
