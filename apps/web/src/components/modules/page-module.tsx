import React from 'react';
import dynamic from 'next/dynamic';
import { type SanityPageModule } from '@/types/sanity-payloads';

const PageBanner = dynamic(() => import('@/components/modules/page-banner'));
const CardGrid = dynamic(() => import('@/components/modules/card-grid'));
const CTABanner = dynamic(() => import('@/components/modules/cta-banner'));
const LogoGrid = dynamic(() => import('@/components/modules/logo-grid'));
const ImageTextGroup = dynamic(
  () => import('@/components/modules/image-text-modules/image-text-group')
);
const ImageTextItem = dynamic(
  () => import('@/components/modules/image-text-modules/image-text-item')
);
const TimelineSlider = dynamic(() => import('@/components/modules/timeline-slider'));
const BioGrid = dynamic(() => import('@/components/modules/bio-grid'));
const ContactForm = dynamic(() => import('@/components/modules/contact-form'));
const OfficeLocations = dynamic(() => import('@/components/modules/office-locations'));
const IntroGrid = dynamic(() => import('@/components/modules/intro-grid'));
const AnimationBlock = dynamic(() => import('@/components/modules/animation-block'));
const FormsIOEmbed = dynamic(() => import('@/components/modules/formsIOEmbed'));
const TextBlock = dynamic(() => import('@/components/modules/text-block'));
const TextGrid = dynamic(() => import('@/components/modules/text-grid'));
const BenefitsGrid = dynamic(() => import('@/components/modules/benefits-grid'));
const ImageCarousel = dynamic(() => import('@/components/modules/image-carousel'));

type PossibleModules = SanityPageModule['_type'] | 'default';

const moduleForType: Record<PossibleModules, any> = {
  pageBanner: PageBanner,
  ctaBanner: CTABanner,
  imageTextGroup: ImageTextGroup,
  imageTextItem: ImageTextItem,
  cardGrid: CardGrid,
  logoGrid: LogoGrid,
  timelineSlider: TimelineSlider,
  bioGrid: BioGrid,
  contactForm: ContactForm,
  officeLocations: OfficeLocations,
  introGrid: IntroGrid,
  animationBlock: AnimationBlock,
  formIOEmbed: FormsIOEmbed,
  textBlock: TextBlock,
  textGrid: TextGrid,
  benefitsGrid: BenefitsGrid,
  imageCarousel: ImageCarousel,
  default: () => <div>Missing Module</div>,
};

function PageModule({ _type, ...props }: SanityPageModule) {
  const Component = moduleForType[_type] || moduleForType.default;

  return <Component {...props} />;
}

export default PageModule;
