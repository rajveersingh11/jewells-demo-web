const PILLARS = [
  {
    numeral: 'I',
    title: '100% BIS Hallmarked & HUID',
    description:
      'Every gold creation is laser-etched with a unique 6-digit HUID code verifiable on the BIS Care app.',
  },
  {
    numeral: 'II',
    title: 'Certified Natural Diamonds',
    description:
      'Conflict-free, ethically sourced natural diamonds accompanied by IGI or SGL laboratory dossiers.',
  },
  {
    numeral: 'III',
    title: 'Transparent Exchange Value',
    description:
      '100% prevailing gold rate exchange on Hiranya hallmarked jewellery with zero hidden deductions.',
  },
  {
    numeral: 'IV',
    title: 'Private Bridal Styling',
    description:
      'Dedicated bridal stylists to curate trousseau layers matched to your lehenga, neckline, and ceremony.',
  },
];

export function TrustPillars() {
  return (
    <section className="border-y border-[#e8dfd6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 divide-y divide-[#e8dfd6] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col items-start py-6 sm:px-6 lg:py-2 first:lg:pl-0 last:lg:pr-0"
            >
              <span className="font-poetic text-3xl font-normal text-[#c9a24d]">
                {pillar.numeral}.
              </span>
              <h3 className="mt-3 font-serif text-lg font-normal text-[#2c0f12]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#3a2a2c]/75">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
