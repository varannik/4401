import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Row,
  Section,
  Tailwind,
  Img,
} from '@react-email/components';

interface EnquiryEmailProps {
  heading?: string;
  details: {
    label: string;
    value: string;
  }[];
}

export const EnquiryEmailTemplate = ({
  heading = 'Website enquiry',
  details = [
    {
      label: 'Name',
      value: 'John Doe',
    },
    {
      label: 'Email',
      value: 'test@email.com',
    },
  ],
}: EnquiryEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>{heading}</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans">
          <Container className="border border-solid border-[#eaeaea] rounded my-[40px] mx-auto p-[20px] w-[465px]">
            <Section className="mt-[32px] w-[100px]">
              <Img
                src="https://cdn.sanity.io/images/yc65e1ii/production/c6896857a277087da3b7a91222c7356483fd5825-106x28.png"
                width="80"
                alt="4401 Logo"
                className="my-0 mx-auto"
              />
            </Section>
            <Heading className="text-black text-[24px] font-normal text-center p-0 my-[30px] mx-0">
              {heading}
            </Heading>
            <Hr className="border-[#eaeaea] w-[100%] mx-0" />
            <Section>
              {details.map(({ label, value }) => (
                <Row className="my-[20px] mx-0" key={label}>
                  <Column className="w-[100px] text-[#666666]">{label}</Column>
                  <Column className="text-black" align="right">
                    {value}
                  </Column>
                </Row>
              ))}
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default EnquiryEmailTemplate;
