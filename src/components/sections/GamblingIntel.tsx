"use client";

import { Button } from "@/components/ui/button";
import { FadeInSection } from "@/components/ui/fade-in-section";

export function GamblingIntelSection() {
  return (
    <FadeInSection>
      <section className="py-24">
        <div className="w-full px-6">
          <h2 className="section-title mb-8">Gambling Intel</h2>
          <div className="max-w-6xl mx-auto space-y-16">
            <p className="h3 leading-snug">
            Founded by Ismail Vali, founder and former CEO of Yield Sec, Gambling Intel delivers intelligence, advocacy and optimization for the total online gambling marketplace – regulated, unregulated and unacknowledged.
            Bringing together expertise in marketplace monitoring, audience and activity analysis, commercial strategy and policy, Gambling Intel works with all legal marketplace stakeholders, including licensed operators, affiliates, technology platforms, payment providers, suppliers and the wider industry supply chain, as well as governments and trade associations.
            Our mission is to help legal stakeholders achieve their marketplace objectives and optimize marketplace outcomes so that gambling delivers its intended benefits to local commerce, community and consumers.
            </p>
            <div className="flex justify-start">
              <img src="/companies/gamblingintel.svg" alt="Gambling Intel" className="h-12 w-auto" />
            </div>
            <div className="flex justify-start">
              <Button size="lg" className="button-text max-w-full whitespace-normal h-auto py-2" asChild>
                <a href="https://gamblingintel.com/" target="_blank" rel="noopener noreferrer">
                  Visit GamblingIntel.com
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </FadeInSection>
  );
}
