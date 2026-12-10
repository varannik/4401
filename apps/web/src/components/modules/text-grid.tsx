import { Text } from '@repo/ui/text';
import type { SanityTextGrid } from '@/types/sanity-payloads';

export default function TextGrid({ title, items }: SanityTextGrid) {
  return (
    <section className="bg-earth py-24">
      <div className="container">
        <Text color="white" style="h2">
          {title}
        </Text>
        <div className="grid lg:grid-cols-2 gap-x-32 gap-y-10 lg:gap-y-24 max-w-5xl mx-auto lg:py-24 py-16">
          {items.map((item) => (
            <div className="space-y-4" key={item._key}>
              <Text color="white" style="h5">
                {item.title}
              </Text>
              <Text color="white" style="bodySmall">
                {item.description}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
