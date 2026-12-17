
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
  Scale,
  Building2,
} from "lucide-react";

const specifications = [
  { label: "Product", value: "VHP Raw Cane Sugar" },
  { label: "Grade", value: "ICUMSA 600–1200" },
  { label: "Origin", value: "Brazil" },
  { label: "Sugar Type", value: "Raw Cane Sugar" },
  { label: "Colour", value: "As per agreed ICUMSA specification" },
  { label: "Polarisation", value: "As per agreed product specification" },
  { label: "Moisture", value: "As per agreed product specification" },
  { label: "Ash Content", value: "As per agreed product specification" },
  { label: "Granulation", value: "As per buyer requirement and agreed specification" },
  { label: "Quantity", value: "As per buyer requirement and availability" },
  { label: "Packaging", value: "As agreed, including bulk and bagged formats" },
  { label: "Inspection", value: "As agreed between buyer and seller" },
];

const applications = [
  {
    title: "Sugar Refining Industry",
    description:
      "Brazilian VHP raw sugar is used by sugar refineries as a feedstock for further processing and the production of refined sugar.",
    icon: Factory,
  },
  {
    title: "Industrial Food Production",
    description:
      "Raw cane sugar can be used by industrial buyers and food manufacturers in applications where its processing and quality characteristics meet production requirements.",
    icon: Package,
  },
  {
    title: "International Commodity Trade",
    description:
      "VHP raw sugar is traded internationally and serves importers, commodity distributors and bulk agricultural commodity buyers.",
    icon: Globe,
  },
  {
    title: "Wholesale & Distribution",
    description:
      "Suitable for commercial buyers and distributors handling bulk sugar requirements across domestic and international markets.",
    icon: Building2,
  },
];

const tradeSteps = [
  {
    number: "01",
    title: "Buyer Requirement",
    description:
      "The buyer shares the required quantity, packaging, destination port and preferred delivery term for Brazilian VHP raw cane sugar.",
  },
  {
    number: "02",
    title: "Offer & Specification",
    description:
      "Product availability, Brazilian origin, ICUMSA specification, polarisation, packaging, pricing and commercial terms are discussed.",
  },
  {
    number: "03",
    title: "Order Confirmation",
    description:
      "The parties agree on the contract, product specifications, payment structure, inspection scope and shipment schedule.",
  },
  {
    number: "04",
    title: "Inspection & Verification",
    description:
      "The agreed sampling, physical inspection and quality testing are coordinated before shipment.",
  },
  {
    number: "05",
    title: "Shipment & Documents",
    description:
      "Packing, loading, shipment arrangements and applicable commercial and transport documents are handled according to the agreed delivery terms.",
  },
];

const faqs = [
  {
    question: "What is Brazilian VHP raw sugar?",
    answer:
      "VHP stands for Very High Polarisation. Brazilian VHP is a type of raw cane sugar produced for international commodity trade and commonly supplied to sugar refineries for further processing.",
  },
  {
    question: "What does ICUMSA 600–1200 mean?",
    answer:
      "ICUMSA is the International Commission for Uniform Methods of Sugar Analysis. The stated range refers to the agreed colour specification for the raw sugar. Buyers should confirm the exact ICUMSA value and applicable testing method in the product specification and purchase contract.",
  },
  {
    question: "What is the origin of the sugar?",
    answer:
      "The VHP raw cane sugar offered on this page is of Brazilian origin.",
  },
  {
    question: "Which specifications should buyers check?",
    answer:
      "Important parameters include ICUMSA colour, polarisation, moisture, ash content, granulation and other agreed quality requirements. These should be clearly stated in the purchase contract.",
  },
  {
    question: "What is VHP sugar commonly used for?",
    answer:
      "VHP raw sugar is primarily used as a feedstock by sugar refineries for further processing. It is also traded internationally as an agricultural commodity.",
  },
  {
    question: "What packaging options are available?",
    answer:
      "Packaging and shipment formats depend on the supplier's offer and the buyer's requirements. Bulk shipment and other agreed packaging arrangements can be discussed and confirmed before order acceptance.",
  },
  {
    question: "Can buyers arrange independent inspection?",
    answer:
      "Independent inspection can be arranged if agreed by the buyer and seller. The inspection agency, sampling procedure, testing parameters and inspection location should be established before shipment.",
  },
  {
    question: "What export documents may be provided?",
    answer:
      "Depending on the transaction and destination market, documents may include a commercial invoice, packing list, certificate of origin, certificate of analysis and transport or shipping documents. Other applicable certificates and requirements should be confirmed before shipment.",
  },
  {
    question: "Can you supply bulk quantities?",
    answer:
      "Bulk supply requirements can be discussed based on the required quantity, specifications, availability and shipment schedule.",
  },
  {
    question: "What information is needed for a quotation?",
    answer:
      "Please share the required quantity, packaging or shipment format, destination port and preferred delivery term. Any specific quality or inspection requirements should also be included. The product is Brazilian VHP raw cane sugar with the ICUMSA specification agreed before order confirmation.",
  },
];

export default function BrownSugarPage() {
  return (
    <>
      <Header />

      <main className="bg-white">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/sugar/hero.jpg"
              alt="Brazilian VHP raw cane sugar"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/70" />
          </div>

          <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-center px-6 py-24 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                BRAZILIAN VHP RAW SUGAR
              </p>

              <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-7xl">
                Brown
                <br />
                Raw Sugar
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
                Agrosyne Global Commodity supplies Brazilian VHP
                raw cane sugar to international importers,
                sugar refineries, commodity distributors and
                industrial buyers. Supply arrangements, quality
                specifications, shipment formats and commercial
                terms are discussed according to buyer
                requirements.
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
                  href="/sectors/agriculture/sugar"
                  className="inline-flex items-center rounded-xl border border-white/50 px-8 py-4 text-base font-semibold text-white transition hover:bg-white hover:text-slate-900"
                >
                  Back to Sugar
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">VHP</p>
                    <p className="text-sm text-slate-300">Raw Sugar</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Brazilian</p>
                    <p className="text-sm text-slate-300">Origin</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Globe className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">International</p>
                    <p className="text-sm text-slate-300">Export Supply</p>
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
                  src="/images/sugar/supply.jpg"
                  alt="Brazilian VHP raw cane sugar crystals"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 left-8 rounded-3xl bg-[#183766] px-8 py-8 text-white shadow-2xl">
                <p className="text-xs uppercase tracking-[0.35em] text-[#c89b57]">
                  SUGAR PRODUCTS
                </p>
                <h3 className="mt-3 text-4xl font-bold">
                  Brown
                  <br />
                  Raw Sugar
                </h3>
                <p className="mt-3 text-slate-200">
                  VHP • Brazilian Origin
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                ABOUT BROWN SUGAR
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Brazilian VHP
                <br />
                Raw Cane Sugar
                <br />
                For Global Markets
              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">
                VHP (Very High Polarisation) raw sugar is an
                internationally traded cane sugar product.
                Produced from sugarcane, it is commonly supplied
                to sugar refineries as a raw material for further
                processing and refining.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Agrosyne focuses on Brazilian VHP raw cane sugar
                with an ICUMSA specification in the 600–1200
                range, subject to the specific supplier offer
                and agreed purchase contract. The product is
                traded by international buyers across the
                agricultural commodity market.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Supply enquiries are handled based on quantity,
                quality specifications, shipment format and
                destination requirements. Commercial offers
                are prepared against available Brazilian supply
                and mutually agreed terms.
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
        <section className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                PRODUCT INFORMATION
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                VHP Raw Sugar
                <br />
                Specifications
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                The following outlines commonly discussed
                commercial parameters for Brazilian VHP raw
                cane sugar. Final quality specifications must
                be confirmed against the supplier's offer and
                the agreed purchase contract.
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
              Note: ICUMSA colour, polarisation, moisture, ash
              content, granulation, packaging and other quality
              parameters are subject to the specific product
              offer and contract. Testing and inspection
              requirements should be agreed before purchase.
            </p>
          </div>
        </section>

        {/* APPLICATIONS */}
        <section className="bg-slate-50 py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                COMMERCIAL APPLICATIONS
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Markets We
                <br />
                Supply
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Our Brazilian VHP raw sugar supply enquiries
                serve businesses across sugar refining,
                industrial food production, wholesale
                distribution and international commodity
                markets.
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
                Markets
              </h2>

              <p className="mt-8 text-lg leading-8 text-slate-600">
                Brazilian VHP raw sugar can be supplied in
                shipment and packaging formats depending on
                the buyer's requirements, destination market
                and order size. Packaging and loading details
                are finalised before order confirmation.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <Package className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Packaging Options
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Bulk shipment and other packaging
                      arrangements can be discussed according
                      to the supplier's available options and
                      the buyer's order requirements.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Scale className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Quantity & Weight
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Net weight, gross weight, shipment
                      quantity and applicable loading
                      procedures are confirmed through the
                      agreed packing and weighing process.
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
                src="/images/sugar/brown.jpg"
                alt="Brazilian VHP raw sugar prepared for export"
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
                src="/images/about-whyagrosyne.jpg"
                alt="Brazilian VHP raw sugar quality and export supply"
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
                Quality Before
                <br />
                Shipment
              </h2>

              <p className="mt-8 text-lg leading-8 text-slate-600">
                Quality and inspection requirements should be
                established before order confirmation. The buyer
                and seller should agree on the VHP raw sugar
                quality parameters, sampling procedure,
                inspection location and applicable documentation.
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <ClipboardCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Physical Inspection
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Visual assessment of sugar appearance,
                    colour, granulation, packaging and general
                    product condition as agreed.
                  </p>
                </div>

                <div>
                  <BadgeCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Quality Testing
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Verification of ICUMSA colour, polarisation,
                    moisture, ash content and other agreed
                    quality parameters through testing.
                  </p>
                </div>

                <div>
                  <FileCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Document Review
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Review of product specifications, Brazilian
                    origin details, packing information and
                    applicable export documentation.
                  </p>
                </div>

                <div>
                  <ShieldCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Independent Agency
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    An independent inspection agency may be
                    appointed under the agreed inspection
                    procedure and contractual requirements.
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
                Each Brazilian VHP raw sugar transaction is
                structured around the agreed quality
                specifications, shipment format, commercial
                terms and delivery responsibilities.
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
        <section className="bg-slate-50 py-12">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                FREQUENTLY ASKED QUESTIONS
              </p>

              <h2 className="mt-5 text-5xl font-bold text-slate-900">
                Brown Sugar
                <br />
                FAQs
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Important information about Brazilian VHP raw
                cane sugar, specifications, shipment,
                inspection and export supply.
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
              BRAZILIAN VHP RAW SUGAR
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              Looking to Source
              <br />
              Brazilian Raw Sugar?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Share your required quantity, shipment format,
              destination port and preferred delivery term
              for Brazilian VHP raw cane sugar. Our team will
              review your requirement and discuss the relevant
              supply arrangements.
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
