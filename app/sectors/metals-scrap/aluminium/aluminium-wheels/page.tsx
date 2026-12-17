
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
  Car,
  Cog,
} from "lucide-react";

const specifications = [
  { label: "Product", value: "Aluminium Wheels" },
  { label: "Material", value: "Aluminium alloy" },
  { label: "Product Type", value: "As specified in the commercial offer" },
  { label: "Condition", value: "New or used, subject to availability" },
  { label: "Alloy / Grade", value: "As per buyer requirement and supplier specification" },
  { label: "Wheel Size", value: "As per agreed dimensions and specifications" },
  { label: "Origin", value: "As specified in the commercial offer" },
  { label: "Quantity", value: "As per buyer requirement and availability" },
  { label: "Packaging", value: "As agreed between buyer and seller" },
  { label: "Inspection", value: "As agreed between buyer and seller" },
];

const applications = [
  {
    title: "Automotive Manufacturing",
    description:
      "Aluminium alloy wheels are used in passenger vehicles, commercial vehicles and other automotive applications where wheel strength, weight and dimensional requirements are important.",
    icon: Car,
  },
  {
    title: "Automotive Components",
    description:
      "Aluminium wheels form part of the wider automotive component supply chain, serving vehicle manufacturers, replacement-part suppliers and automotive distributors.",
    icon: Cog,
  },
  {
    title: "Wheel Processing & Recycling",
    description:
      "Aluminium wheels can be processed through suitable recovery and recycling operations, allowing aluminium material to be recovered for further industrial use.",
    icon: Factory,
  },
  {
    title: "Metal Processing",
    description:
      "Aluminium wheel material may be used as feedstock by metal processors and recycling facilities, subject to condition, alloy composition and processing requirements.",
    icon: Boxes,
  },
];

const tradeSteps = [
  {
    number: "01",
    title: "Buyer Requirement",
    description:
      "The buyer shares the required quantity, wheel type, size, condition, destination port, preferred delivery term and any specific technical requirements.",
  },
  {
    number: "02",
    title: "Offer & Specification",
    description:
      "Product availability, material condition, alloy details, origin, pricing, delivery schedule and commercial terms are discussed.",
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
      "Physical inspection, quantity checks and any agreed material verification are coordinated according to the contractual requirements.",
  },
  {
    number: "05",
    title: "Shipment & Documents",
    description:
      "Shipment arrangements and the applicable commercial and transport documents are handled according to the agreed delivery terms.",
  },
];

const faqs = [
  {
    question: "What are aluminium wheels?",
    answer:
      "Aluminium wheels are automotive wheels manufactured using aluminium alloys. They are commonly used in passenger vehicles and other automotive applications because of their combination of relatively low weight, strength and design flexibility.",
  },
  {
    question: "Are aluminium wheels different from steel wheels?",
    answer:
      "Yes. Aluminium alloy wheels are generally lighter than comparable steel wheels and offer greater flexibility in design. Steel wheels are commonly valued for their durability and cost-effectiveness. The suitable option depends on the vehicle and application.",
  },
  {
    question: "Are new and used aluminium wheels available?",
    answer:
      "Availability of new or used aluminium wheels depends on the supplier and the specific requirement. Product condition, quantity and suitability should be confirmed before order confirmation.",
  },
  {
    question: "What specifications should buyers provide?",
    answer:
      "Buyers should specify the required quantity, wheel diameter, width, design or type, alloy requirements, condition and intended application. Photographs or technical specifications can help clarify the requirement.",
  },
  {
    question: "How is the quality of aluminium wheels checked?",
    answer:
      "Inspection may cover physical condition, dimensions, visible damage, cracks, deformation and other agreed quality parameters. Additional testing can be arranged where required by the buyer and seller.",
  },
  {
    question: "Can aluminium wheels be supplied for recycling?",
    answer:
      "Aluminium wheels may be supplied for recycling or metal recovery, subject to their condition, composition, contamination level and the buyer's processing requirements. These details should be clearly agreed before purchase.",
  },
  {
    question: "Can buyers arrange independent inspection?",
    answer:
      "Independent inspection can be arranged if agreed by the buyer and seller. The inspection agency, location, sampling or checking procedure and inspection scope should be defined before the transaction proceeds.",
  },
  {
    question: "What documents should be checked?",
    answer:
      "Depending on the transaction, relevant documents may include the packing list, commercial invoice, certificate of origin, inspection report and transport or shipping documents. Any applicable technical or material documents should also be agreed.",
  },
  {
    question: "What information is needed for a quotation?",
    answer:
      "Please share the required quantity, wheel type, size, condition, destination port and preferred delivery term. Include any specific alloy, quality or inspection requirements so the requirement can be reviewed against available supply.",
  },
];

export default function AluminiumWheelsPage() {
  return (
    <>
      <Header />

      <main className="bg-white">
        {/* HERO */}

        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/metal/wheels-hero.jpeg"
              alt="Aluminium alloy wheels and automotive metal products"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/70" />
          </div>

          <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-center px-6 py-24 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                ALUMINIUM AUTOMOTIVE PRODUCTS
              </p>

              <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-7xl">
                Aluminium
                <br />
                Wheels
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
                Agrosyne Global Commodity handles aluminium wheel
                supply enquiries for automotive businesses, component
                distributors, metal processors and international
                commodity buyers. We work around defined product
                requirements, material condition and agreed
                international trade arrangements.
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
                    <p className="font-semibold text-white">Alloy Based</p>
                    <p className="text-sm text-slate-300">Product Enquiries</p>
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
                  src="/images/metal/wheelcontainer.jpeg"
                  alt="Aluminium automotive metal products"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 left-8 rounded-3xl bg-[#183766] px-8 py-8 text-white shadow-2xl">
                <p className="text-xs uppercase tracking-[0.35em] text-[#c89b57]">
                  AUTOMOTIVE ALUMINIUM
                </p>
                <h3 className="mt-3 text-4xl font-bold">
                  Aluminium
                  <br />
                  Wheels
                </h3>
                <p className="mt-3 text-slate-200">
                  Alloy • Condition • Supply
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                ABOUT ALUMINIUM WHEELS
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Aluminium
                <br />
                For Automotive
                <br />
                Applications
              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">
                Aluminium wheels are automotive components manufactured
                from aluminium alloys. They are widely used across the
                automotive industry and are available in different
                sizes, designs and specifications depending on the
                vehicle and intended application.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Product requirements can vary by wheel diameter,
                width, design, alloy composition and condition.
                New and used products may have different inspection
                and acceptance requirements, which should be
                established before a transaction.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Agrosyne handles aluminium wheel enquiries based
                on product type, quantity, size, condition, origin,
                destination and delivery requirements. Commercial
                offers are evaluated against available supply and
                mutually agreed terms.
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
                Aluminium Wheel
                <br />
                Specifications
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                The following outlines commonly discussed commercial
                parameters. Final specifications must be confirmed
                against the supplier's product details and the
                agreed purchase contract.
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
              Note: Alloy composition, dimensions, wheel size,
              condition, weight, origin and other technical
              parameters are subject to the specific supplier
              offer and contract. Any applicable technical
              standard or testing requirement should be
              independently verified before purchase.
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
                Wheels Are Used
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Aluminium wheels serve automotive manufacturing,
                replacement component distribution and metal
                recovery industries, depending on their condition
                and intended use.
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
                Aluminium wheels require suitable handling and
                packaging to reduce the risk of damage during
                storage and transportation. Packaging
                configuration depends on the product type,
                condition and shipment arrangement.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <Package className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Packaging Configuration
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Wheels may be arranged in suitable stacks,
                      racks or other agreed packaging configurations
                      to support safe handling and transportation.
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
                      Individual wheel weight, total quantity,
                      net weight and gross weight are confirmed
                      through the agreed packing and weighing
                      procedure.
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
                src="/images/metal/wheelcontainer.jpeg"
                alt="Aluminium material prepared for industrial shipment"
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
                src="/images/metal/wheel-inspection.jpeg"
                alt="Industrial material quality inspection"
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
                checking procedure and the documents that will
                be used to verify the material.
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <ClipboardCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Physical Inspection
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Visual condition, wheel dimensions, visible
                    cracks, deformation and other agreed checks.
                  </p>
                </div>

                <div>
                  <BadgeCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Material Verification
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Verification of alloy composition and
                    applicable material parameters through
                    agreed testing, where required.
                  </p>
                </div>

                <div>
                  <FileCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Document Review
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Review of product details, origin information
                    and relevant commercial documents.
                  </p>
                </div>

                <div>
                  <ShieldCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Independent Agency
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    An independent inspection agency may be
                    appointed under the agreed inspection terms.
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
                Each aluminium wheel transaction is structured
                around the agreed product, commercial terms,
                inspection requirements and delivery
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
                Aluminium Wheels
                <br />
                FAQs
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Important information about aluminium wheel
                types, specifications, inspection and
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
              ALUMINIUM WHEEL ENQUIRIES
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              Looking to Source
              <br />
              Aluminium Wheels?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Share your required quantity, wheel type, size,
              condition, destination port and preferred delivery
              terms. Our team will review your requirement and
              discuss the relevant supply arrangements.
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
