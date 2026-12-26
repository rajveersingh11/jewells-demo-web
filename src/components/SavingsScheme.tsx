import { useState } from 'react';

interface SavingsSchemeProps {
  onLearnMore: () => void;
}

function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function SavingsScheme({ onLearnMore }: SavingsSchemeProps) {
  const [planType, setPlanType] = useState<'10+1' | '11+1'>('11+1');
  const [monthlyAmount, setMonthlyAmount] = useState<number>(25000);

  const monthsPaid = planType === '10+1' ? 10 : 11;
  const totalDeposit = monthlyAmount * monthsPaid;
  const showroomBonus = monthlyAmount;
  const totalRedeemable = totalDeposit + showroomBonus;

  return (
    <section className="border-b border-[#e8dfd6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Intro */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#c9a24d]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#6b1e23]">
                Hiranya Swarna Sanchay
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-normal text-[#2c0f12] sm:text-4xl lg:text-[42px]">
              Monthly Jewellery{' '}
              <span className="font-poetic text-[#6b1e23]">Savings Plan</span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-[#3a2a2c]/80 sm:text-base">
              Plan ahead for weddings, milestones, and heirloom purchases with our
              transparent <strong className="font-semibold text-[#6b1e23]">10+1</strong>{' '}
              and <strong className="font-semibold text-[#6b1e23]">11+1</strong> monthly
              gold plans available exclusively at our Delhi NCR showroom.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#3a2a2c]/70">
              Contribute a fixed monthly sum for 10 or 11 months, and Hiranya adds{' '}
              <span className="font-medium text-[#2c0f12]">
                100% of one month&apos;s installment
              </span>{' '}
              as a showroom bonus towards 22K gold or certified diamond jewellery.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center rounded-[2px] bg-[#c9a24d] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2c0f12] transition-colors hover:bg-[#e5c77a] cursor-pointer"
              >
                Learn More at Showroom
              </button>
            </div>
          </div>

          {/* Editorial Ledger Estimator (No SaaS Boxes) */}
          <div className="lg:col-span-7 border-t border-[#e8dfd6] pt-8 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8dfd6] pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a64c61]">
                  Interactive Estimator
                </p>
                <h3 className="mt-1 font-serif text-2xl font-normal text-[#2c0f12]">
                  Maturity Value Ledger
                </h3>
              </div>

              {/* Typographic Plan Toggle */}
              <div className="flex items-center gap-4 border-b border-transparent">
                {(['10+1', '11+1'] as const).map((plan) => (
                  <button
                    key={plan}
                    type="button"
                    onClick={() => setPlanType(plan)}
                    className={`pb-1 text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      planType === plan
                        ? 'border-b-2 border-[#c9a24d] font-semibold text-[#6b1e23]'
                        : 'font-medium text-[#3a2a2c]/60 hover:text-[#2c0f12]'
                    }`}
                  >
                    {plan} Plan
                  </button>
                ))}
              </div>
            </div>

            {/* Slider */}
            <div className="mt-8">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="monthly-savings-slider"
                  className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#3a2a2c]/70"
                >
                  Monthly Installment
                </label>
                <span className="tabular-nums-spec font-serif text-3xl font-normal text-[#2c0f12]">
                  {formatINR(monthlyAmount)}
                  <span className="font-sans text-xs text-[#3a2a2c]/60"> / mo</span>
                </span>
              </div>

              <input
                id="monthly-savings-slider"
                type="range"
                min={5000}
                max={100000}
                step={5000}
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                className="hiranya-slider mt-5 w-full"
              />

              <div className="tabular-nums-spec mt-2 flex justify-between text-[11px] text-[#3a2a2c]/55">
                <span>₹5,000</span>
                <span>₹50,000</span>
                <span>₹1,00,000</span>
              </div>
            </div>

            {/* Hairline Ledger Breakdown */}
            <dl className="mt-9 divide-y divide-[#e8dfd6] border-y border-[#e8dfd6]">
              <div className="flex items-baseline justify-between py-4">
                <dt className="text-xs uppercase tracking-[0.16em] text-[#3a2a2c]/75">
                  Your Total Deposit ({monthsPaid} Months)
                </dt>
                <dd className="tabular-nums-spec font-serif text-xl text-[#2c0f12]">
                  {formatINR(totalDeposit)}
                </dd>
              </div>

              <div className="flex items-baseline justify-between py-4">
                <dt className="text-xs uppercase tracking-[0.16em] text-[#6b1e23]">
                  Hiranya Showroom Bonus (Month {monthsPaid + 1})
                </dt>
                <dd className="tabular-nums-spec font-serif text-xl text-[#6b1e23]">
                  +{formatINR(showroomBonus)}
                </dd>
              </div>

              <div className="flex items-baseline justify-between py-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2c0f12]">
                  Total Redeemable Jewellery Value
                </dt>
                <dd className="tabular-nums-spec font-serif text-2xl font-medium text-[#2c0f12] sm:text-3xl">
                  {formatINR(totalRedeemable)}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-[11px] leading-relaxed text-[#3a2a2c]/60">
              *Plan enrollment and KYC are completed in person at our Delhi NCR showroom.
              Gold-rate locking options available at the concierge desk.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
