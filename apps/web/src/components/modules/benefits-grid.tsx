import { Text } from '@repo/ui/text';
import type { SanityBenefitGrid } from '@/types/sanity-payloads';
import SanityImage from '../atoms/SanityImage';

export default function BenefitsGrid({ title, items }: SanityBenefitGrid) {
  return (
    <section className="bg-off-white py-24">
      <div className="container">
        <Text color="rock" style="h2">
          {title}
        </Text>
        <div className="grid lg:grid-cols-3 gap-x-10 gap-y-10 lg:gap-y-24 max-w-5xl mx-auto lg:py-24 pt-16">
          {items.map((item) => (
            <div className="space-y-4" key={item._key}>
              <SanityImage height={100} image={item.image} width={100} />
              <Text color="rock" style="h5">
                {item.title}
              </Text>
              <Text color="rock" style="bodySmall">
                {item.description}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
