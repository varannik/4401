import { Resend } from 'resend';
import EmailTemplate from '@repo/email-templates/emails/enquiry';
import { type NextRequest } from 'next/server';

function camelToTitle(camelCase: string) {
  // Break the string into words where each new uppercase letter starts a new word
  // eslint-disable-next-line prefer-named-capture-group -- Nope
  const result = camelCase.replace(/([A-Z])/g, ' $1');

  // Trim the initial space and convert the first letter of each word to uppercase
  return result.replace(/(?:^|\s)\S/g, (a: string) => a.toUpperCase()).trim();
}

type EnquiryDepartment = 'careers' | 'commercial' | 'media' | 'other';

const emailToDepartment: Record<EnquiryDepartment, string> = {
  careers: 'greenjobs@4401.earth',
  commercial: 'commercial@4401.earth',
  media: 'media@4401.earth',
  other: 'hello@4401.earth',
};

export async function POST(req: NextRequest) {
  // Created per request so the build doesn't require the key
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // eslint-disable-next-line no-console -- surface misconfiguration in server logs
    console.error('RESEND_API_KEY is not set; enquiry email not sent');
    return Response.json({ error: 'Email service is not configured' }, { status: 500 });
  }
  const resend = new Resend(apiKey);

  const body = (await req.json()) as Record<string, string>;

  const { email } = body;

  const details = Object.entries(body).map(([label, value]) => ({
    label: camelToTitle(label),
    value,
  }));

  const departmentEmail = emailToDepartment[body.department as EnquiryDepartment];

  try {
    const { data, error } = await resend.emails.send({
      from: '4401 <noreply@4401.earth>',
      to: [departmentEmail],
      subject: `New enquiry from ${email}`,
      react: EmailTemplate({
        heading: `New enquiry from ${email}`,
        details,
      }),
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
}
