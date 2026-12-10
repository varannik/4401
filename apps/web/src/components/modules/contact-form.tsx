'use client';

import React from 'react';
import { Text } from '@repo/ui/text';
import { Button } from '@repo/ui/button';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { FormInput, FormTextArea } from '@/components/organisms/form-inputs';
import type { SanityContactForm } from '@/types/sanity-payloads';
import FormSelect, { SelectItem } from '../organisms/form-select';

const contactFormSchema = Yup.object().shape({
  firstName: Yup.string().nullable().required('First name is required'),
  lastName: Yup.string().nullable().required('Last name is required'),
  email: Yup.string().nullable().email('Invalid email').required('Email is required'),
  company: Yup.string(),
});

function ContactForm({ title }: SanityContactForm) {
  return (
    <section className="bg-calcite py-48 relative z-5 [clip-path:polygon(0%_0%,calc(50%-75px)_0%,50%_75px,calc(50%+75px)_0%,100%_0%,100%_100%,0%_100%)]">
      <div className="container">
        <div className="max-w-md mx-auto text-center">
          <Text color="rock" style="bodyCopy">
            {title}
          </Text>
        </div>
        <Formik
          initialValues={{
            firstName: null,
            lastName: null,
            email: null,
            company: null,
            department: null,
            message: null,
          }}
          onSubmit={async (values, { setStatus }) => {
            await fetch('/api/submit-enquiry', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(values),
            });
            setStatus('SUCCESS');
          }}
          validationSchema={contactFormSchema}
        >
          {({ isSubmitting, status }) => {
            if (status === 'SUCCESS') {
              return (
                <div className="max-w-md mx-auto text-center mt-10">
                  <Text color="rock" style="bodySmall">
                    Thank you for your enquiry. We will be in touch shortly.
                  </Text>
                </div>
              );
            }

            return (
              <Form>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-16 max-w-6xl mx-auto">
                  <FormInput name="firstName" placeholder="First name" />
                  <FormInput name="lastName" placeholder="Last name" />
                  <FormInput name="email" placeholder="Email*" type="email" />
                  <FormInput name="company" placeholder="Company" />
                  <FormSelect className="lg:col-span-2" name="department" placeholder="Select...">
                    <SelectItem value="careers">Careers</SelectItem>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="media">Media</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </FormSelect>
                  <FormTextArea className="lg:col-span-2" name="message" placeholder="Message" />
                  <div className="lg:col-span-2 flex justify-center pt-10">
                    <Button
                      className="min-w-[200px] justify-center"
                      isLoading={isSubmitting}
                      style="formSubmit"
                      type="submit"
                    >
                      Submit
                    </Button>
                  </div>
                </div>
              </Form>
            );
          }}
        </Formik>
      </div>
    </section>
  );
}

export default ContactForm;
