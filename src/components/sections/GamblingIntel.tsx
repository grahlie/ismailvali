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
            Founded by Ismail Vali and members of the Yield Sec team, Gambling Intel brings together expertise in market monitoring, audience and activity analysis, commercial strategy, policy, and optimization. Because understanding the total market drives better results, we work with all legal stakeholders, including licensed operators, affiliates, technology and payment providers, suppliers, governments, and trade associations, so gambling delivers its intended value to local commerce, communities, and consumers.
            </p>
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
