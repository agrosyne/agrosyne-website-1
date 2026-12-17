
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
  Droplets,
  Boxes,
} from "lucide-react";

const specifications = [
  {
    label: "Product",
    value: "Refined Sunflower Oil",
  },
  {
    label: "Oil Type",
    value: "Refined Edible Vegetable Oil",
  },
  {
    label: "Processing",
    value: "Refined, Bleached and Deodorised (RBD)",
  },
  {
    label: "Appearance",
    value: "Clear, light-coloured oil",
  },
  {
    label: "Odour & Taste",
    value: "Neutral characteristic odour and taste",
  },
  {
    label: "Free Fatty Acid (FFA)",
    value: "As per agreed product specification",
  },
  {
    label: "Moisture & Impurities",
    value: "As per agreed product specification",
  },
  {
    label: "Origin",
    value: "As per supplier offer and contract",
  },
  {
    label: "Quantity",
    value: "As per buyer requirement and availability",
  },
  {
    label: "Packaging",
    value: "Bulk, flexitank, drums or other agreed formats",
  },
  {
    label: "Inspection",
    value: "As agreed between buyer and seller",
  },
];

const applications = [
  {
    title: "Food Manufacturing",
    description:
      "Used by food manufacturers in the production of packaged foods, processed food products, sauces, snacks and other edible products.",
    icon: Factory,
  },
  {
    title: "Wholesale & Distribution",
    description:
      "Supplied to edible oil importers, wholesale distributors, food trading companies and regional distribution businesses.",
    icon: Globe,
  },
  {
    title: "Retail & Private Label",
    description:
      "Suitable for retail brands and private-label businesses requiring customised packaging, labelling and product specifications.",
    icon: Package,
  },
  {
    title: "Hotels & Food Service",
    description:
      "Used by hotels, restaurants, catering companies and commercial kitchens for regular food preparation and cooking requirements.",
    icon: Building2,
  },
];

const tradeSteps = [
  {
    number: "01",
    title: "Buyer Requirement",
    description:
      "The buyer shares the required quantity, quality parameters, packaging format, destination port and preferred delivery term.",
  },
  {
    number: "02",
    title: "Offer & Specification",
    description:
      "Product availability, origin, technical specifications, packaging, pricing and commercial terms are discussed.",
  },
  {
    number: "03",
    title: "Order Confirmation",
    description:
      "The parties agree on the contract, product specifications, payment structure, inspection requirements and shipment schedule.",
  },
  {
    number: "04",
    title: "Inspection & Verification",
    description:
      "The agreed quality checks, sampling, physical inspection and any independent laboratory testing are coordinated.",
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
    question: "What is refined sunflower oil?",
    answer:
      "Refined sunflower oil is edible vegetable oil obtained from sunflower seeds and processed through refining to remove unwanted impurities, odours and other components. It is widely used in cooking, food preparation and food manufacturing.",
  },
  {
    question: "What is RBD sunflower oil?",
    answer:
      "RBD stands for Refined, Bleached and Deodorised. These are refining processes used to improve the oil's appearance, stability and odour profile. The final quality parameters depend on the product specification.",
  },
  {
    question: "What quality specifications should buyers check?",
    answer:
      "Important parameters may include free fatty acid (FFA), moisture and volatile matter, insoluble impurities, colour, odour, peroxide value and other relevant quality parameters. Final acceptance limits should be stated in the purchase contract.",
  },
  {
    question: "What packaging options are available?",
    answer:
      "Packaging can be discussed according to the buyer's requirements and available supply. Options may include bulk shipment, flexitanks, drums and other suitable formats. Packaging type, capacity and minimum order requirements must be confirmed before order acceptance.",
  },
  {
    question: "Can sunflower oil be supplied in retail packaging?",
    answer:
      "Retail-ready packaging can be discussed for buyers requiring specific bottle sizes, labelling or private-label arrangements. Packaging design, minimum order quantity and production timelines are subject to confirmation.",
  },
  {
    question: "Can buyers request crude sunflower oil?",
    answer:
      "Yes. Crude sunflower oil can be discussed on request, subject to availability and the buyer's required specifications.",
  },
  {
    question: "Can buyers arrange independent inspection?",
    answer:
      "Independent inspection and laboratory testing can be arranged if agreed by the buyer and seller. The inspection agency, sampling procedure, testing parameters and inspection location should be established before shipment.",
  },
  {
    question: "What documents are provided for export?",
    answer:
      "Depending on the transaction and destination market, documents may include a commercial invoice, packing list, certificate of origin, certificate of analysis, health or other applicable certificates, and transport or shipping documents. Specific requirements should be confirmed before shipment.",
  },
  {
    question: "What information is needed for a quotation?",
    answer:
      "Please share the required quantity, quality specifications, packaging format, destination port and preferred delivery term. Any specific documentation or inspection requirements should also be mentioned.",
  },
];

export default function SunflowerOilPage() {
  return (
    <>
      <Header />

      <main className="bg-white">
        {/* HERO */}

        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/oil/hero.jpg"
              alt="Refined sunflower edible oil"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/70" />
          </div>

          <div className="relative mx-auto flex min-h-[720px] max-w-7xl items-center px-6 py-24 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                EDIBLE OIL SUPPLY
              </p>

              <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-7xl">
                Refined
                <br />
                Sunflower Oil
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
                Agrosyne Global Commodity supplies refined sunflower
                oil to international importers, distributors,
                wholesalers, food manufacturers and private-label
                businesses. We handle enquiries based on required
                quality parameters, packaging formats, quantities
                and destination markets.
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
                  href="/sectors/agriculture/edible-oil"
                  className="inline-flex items-center rounded-xl border border-white/50 px-8 py-4 text-base font-semibold text-white transition hover:bg-white hover:text-slate-900"
                >
                  Back to Edible Oils
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <Droplets className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Refined</p>
                    <p className="text-sm text-slate-300">Edible Oil</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <p className="font-semibold text-white">Quality</p>
                    <p className="text-sm text-slate-300">As Agreed</p>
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
                  src="/images/oil/sunflower.jpg"
                  alt="Refined sunflower oil"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 left-8 rounded-3xl bg-[#183766] px-8 py-8 text-white shadow-2xl">
                <p className="text-xs uppercase tracking-[0.35em] text-[#c89b57]">
                  EDIBLE OIL PRODUCTS
                </p>
                <h3 className="mt-3 text-4xl font-bold">
                  Refined
                  <br />
                  Sunflower Oil
                </h3>
                <p className="mt-3 text-slate-200">
                  RBD Edible Vegetable Oil
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                ABOUT SUNFLOWER OIL
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Refined For
                <br />
                Everyday
                <br />
                Food Applications
              </h2>

              <p className="mt-8 text-lg leading-9 text-slate-600">
                Refined sunflower oil is a widely used edible
                vegetable oil produced from sunflower seeds.
                Its neutral taste, light appearance and versatility
                make it suitable for cooking, food preparation
                and various food manufacturing applications.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Refining involves processes such as degumming,
                neutralisation, bleaching and deodorisation,
                depending on the production method. The final
                product is supplied against defined quality
                parameters and applicable food safety requirements.
              </p>

              <p className="mt-6 text-lg leading-9 text-slate-600">
                Agrosyne handles refined sunflower oil enquiries
                based on product specifications, quantity,
                packaging, origin preference and destination.
                Commercial offers are prepared against available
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

        {/* PRODUCT FEATURES */}

        <section className="bg-slate-50 py-10">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c89b57]">
                PRODUCT CHARACTERISTICS
              </p>

              <h2 className="mt-5 text-5xl font-bold leading-tight text-slate-900">
                Refined Sunflower Oil
                <br />
                For Multiple Markets
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Refined sunflower oil is used across household,
                commercial food service and industrial food
                production. Product selection and quality
                parameters are finalised according to buyer
                requirements.
              </p>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Refined Quality",
                  description:
                    "Processed to achieve the agreed appearance, odour, taste and quality parameters for edible oil applications.",
                },
                {
                  title: "Versatile Applications",
                  description:
                    "Suitable for cooking, frying, food preparation and a range of commercial food manufacturing uses.",
                },
                {
                  title: "Flexible Supply",
                  description:
                    "Product quantity, packaging format and shipment arrangements can be discussed according to buyer requirements.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#c89b57]/40 hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c89b57]/10 transition-all duration-300 group-hover:bg-[#c89b57]">
                    <Droplets className="h-8 w-8 text-[#c89b57] transition-colors duration-300 group-hover:text-white" />
                  </div>

                  <h3 className="mt-8 text-2xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CRUDE SUNFLOWER OIL STRIP */}

            <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#c89b57]/30 bg-white px-7 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c89b57]">
                  ADDITIONAL PRODUCT
                </p>
                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  Crude Sunflower Oil
                </h3>
                <p className="mt-2 leading-7 text-slate-600">
                  Crude sunflower oil can also be discussed on request,
                  subject to availability and agreed specifications.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center self-start rounded-xl border border-[#c89b57] px-6 py-3 font-semibold text-[#183766] transition hover:bg-[#c89b57] hover:text-white sm:self-center"
              >
                Enquire
                <ArrowRight className="ml-2 h-5 w-5" />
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
                Sunflower Oil
                <br />
                Specifications
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                The following outlines commonly discussed commercial
                parameters for refined sunflower oil. Final quality
                specifications must be confirmed against the
                supplier's offer and agreed purchase contract.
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
              Note: FFA, moisture, impurities, colour, peroxide value,
              shelf life and other quality parameters are subject to
              the specific product offer and contract. Applicable
              food safety and destination-market requirements should
              be confirmed before purchase.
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
                Our refined sunflower oil supply enquiries serve
                businesses across wholesale distribution, retail,
                food service and food manufacturing markets.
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
                Refined sunflower oil can be supplied in different
                packaging formats depending on the buyer's market,
                distribution channel and order requirements.
                Packaging and shipment arrangements are finalised
                before order confirmation.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <Package className="h-8 w-8 shrink-0 text-[#c89b57]" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      Packaging Options
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      Depending on availability, options may include
                      bulk shipment, flexitanks, drums and retail
                      packaging in agreed sizes.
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
                      Net quantity, packaging capacity, loading
                      weight and total shipment quantity are
                      confirmed through the agreed loading
                      and weighing procedure.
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
                      Container loading, freight, insurance and
                      delivery responsibilities depend on the
                      agreed Incoterm and named delivery point.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[700px] overflow-hidden rounded-3xl">
              <Image
                src="/images/agriculture/sunflower.jpeg"
                alt="Refined sunflower oil for international supply"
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
                src="/images/agriculture/sunflower-inspection.jpeg"
                alt="Sunflower oil quality inspection"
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
                and seller should agree on the quality parameters,
                sampling procedure, inspection location and
                applicable documentation.
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <ClipboardCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Physical Inspection
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Visual assessment of oil appearance, packaging,
                    sealing and general product condition as agreed.
                  </p>
                </div>

                <div>
                  <BadgeCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Laboratory Testing
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Testing of FFA, moisture, impurities, peroxide
                    value and other agreed quality parameters.
                  </p>
                </div>

                <div>
                  <FileCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Document Review
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    Review of product specifications, origin
                    details, certificate of analysis and applicable
                    export documentation.
                  </p>
                </div>

                <div>
                  <ShieldCheck className="h-8 w-8 text-[#c89b57]" />
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    Independent Agency
                  </h3>
                  <p className="mt-2 leading-7 text-slate-600">
                    An independent inspection or testing agency
                    may be appointed under the agreed inspection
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
                Each sunflower oil transaction is structured around
                the agreed product specifications, quantity,
                packaging, commercial terms and delivery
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
                Sunflower Oil
                <br />
                FAQs
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Important information about refined sunflower oil,
                specifications, packaging, inspection and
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
              SUNFLOWER OIL ENQUIRIES
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              Looking to Source
              <br />
              Refined Sunflower Oil?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Share your required quantity, quality specifications,
              packaging requirements and destination port. Our team
              will review your requirement and discuss the relevant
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
