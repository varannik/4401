/* eslint-disable @typescript-eslint/no-unsafe-member-access -- bad types  */
import React from 'react';
import type { PortableTextProps } from '@portabletext/react';
import { PortableText } from '@portabletext/react';
import { Text } from '@repo/ui/text';
import type { SanityCTA, SanityImageWithAlt } from '@/types/sanity-payloads';
import CallToActionSet from '../organisms/call-to-action-set';
import PortableTextDivider from './PortableTextDivider';
import SanityImage from './SanityImage';

const components: PortableTextProps['components'] = {
  block: {
    h1: (props) => (
      <Text className="mb-4" style="h1" tag="h1">
        {props.children}
      </Text>
    ),
    h2: (props) => (
      <Text className="mb-4" style="h2" tag="h2">
        {props.children}
      </Text>
    ),
    h3: (props) => (
      <Text className="mb-4" style="h3" tag="h3">
        {props.children}
      </Text>
    ),
    h4: (props) => (
      <Text className="mb-4" style="h4" tag="h4">
        {props.children}
      </Text>
    ),
    h5: (props) => (
      <Text className="mb-4" style="h5" tag="h5">
        {props.children}
      </Text>
    ),
    normal: (props) => (
      <Text className="mb-4" style="bodyCopy" tag="p">
        {props.children}
      </Text>
    ),
    ul: (props) => <ul>{props.children}</ul>,
    li: (props) => (
      <Text className="mb-4" style="bodyCopy" tag="li">
        {props.children}
      </Text>
    ),
  },
  list: {
    bullet: (props) => <ul className="list-disc pl-4">{props.children}</ul>,
    number: (props) => <ul className="list-decimal pl-4">{props.children}</ul>,
  },
  listItem: {
    bullet: ({ children }) => (
      <Text className="mb-4" style="bodyCopy" tag="li">
        {children}
      </Text>
    ),
    number: ({ children }) => (
      <Text className="mb-4" style="bodyCopy" tag="li">
        {children}
      </Text>
    ),
  },
  types: {
    ctaSet: (props) => {
      return (
        <div className="pt-6">
          <CallToActionSet items={props.value.items as SanityCTA[]} />
        </div>
      );
    },
    divider: (props) => {
      return <PortableTextDivider size={props.value.size} />;
    },
    inlineImage: (props) => {
      return (
        <SanityImage
          className="w-full py-6"
          height={650}
          image={props.value.image as SanityImageWithAlt}
          width={900}
        />
      );
    },
  },
};

const componentsSmall: PortableTextProps['components'] = {
  types: {
    ...components.types,
  },
  list: {
    bullet: (props) => <ul className="list-disc pl-4">{props.children}</ul>,
    number: (props) => <ul className="list-decimal pl-4">{props.children}</ul>,
  },
  listItem: {
    bullet: ({ children }) => (
      <Text className="mb-4" style="bodyCopy" tag="li">
        {children}
      </Text>
    ),
    number: ({ children }) => (
      <Text className="mb-4" style="bodyCopy" tag="li">
        {children}
      </Text>
    ),
  },
  block: {
    h1: (props) => (
      <Text className="mb-4" style="h1" tag="h1">
        {props.children}
      </Text>
    ),
    h2: (props) => (
      <Text className="mb-4" style="h2" tag="h2">
        {props.children}
      </Text>
    ),
    h3: (props) => (
      <Text className="mb-4" style="h3" tag="h3">
        {props.children}
      </Text>
    ),
    h4: (props) => (
      <Text className="mb-4" style="h4" tag="h4">
        {props.children}
      </Text>
    ),
    h5: (props) => (
      <Text className="mb-4" style="h5" tag="h5">
        {props.children}
      </Text>
    ),
    normal: (props) => (
      <Text className="mb-4" style="bodySmall" tag="p">
        {props.children}
      </Text>
    ),
    ul: (props) => <ul>{props.children}</ul>,
    li: (props) => (
      <Text className="mb-4" style="bodyCopy" tag="li">
        {props.children}
      </Text>
    ),
  },
};

const componentsBlog: PortableTextProps['components'] = {
  types: {
    ...components.types,
  },
  list: {
    bullet: (props) => (
      <div className="px-4 lg:px-16">
        <ul className="list-disc pl-4">{props.children}</ul>
      </div>
    ),
    number: (props) => (
      <div className="px-4 lg:px-16">
        <ul className="list-decimal pl-4">{props.children}</ul>
      </div>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <Text className="mb-4" style="bodySmall" tag="li">
        {children}
      </Text>
    ),
    number: ({ children }) => (
      <Text className="mb-4" style="bodySmall" tag="li">
        {children}
      </Text>
    ),
  },
  block: {
    h1: (props) => (
      <Text className="mb-4 px-4 lg:px-16" style="h1" tag="h1">
        {props.children}
      </Text>
    ),
    h2: (props) => (
      <Text className="mb-4 px-4 lg:px-16" style="h2" tag="h2">
        {props.children}
      </Text>
    ),
    h3: (props) => (
      <Text className="mb-4 px-4 lg:px-16" style="h3" tag="h3">
        {props.children}
      </Text>
    ),
    h4: (props) => (
      <Text className="mb-4 px-4 lg:px-16" style="h4" tag="h4">
        {props.children}
      </Text>
    ),
    h5: (props) => (
      <Text className="mb-4 px-4 lg:px-16" style="h5" tag="h5">
        {props.children}
      </Text>
    ),
    normal: (props) => (
      <Text className="mb-4 px-4 lg:px-16" style="bodySmall" tag="p">
        {props.children}
      </Text>
    ),

    listItem: (props) => (
      <Text className="mb-4" style="bodyCopy" tag="li">
        {props.children}
      </Text>
    ),
  },
};

const componentsForVariant = {
  default: components,
  small: componentsSmall,
  blog: componentsBlog,
};

function SanityPortableText({
  value,
  className,
  variant = 'default',
}: PortableTextProps & { className?: string; variant?: 'default' | 'small' | 'blog' }) {
  const componentsForSize = componentsForVariant[variant];

  return (
    <div className={className}>
      <PortableText components={componentsForSize} value={value} />
    </div>
  );
}

export default SanityPortableText;
