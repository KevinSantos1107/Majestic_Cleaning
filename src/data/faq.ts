export type FaqItem = { q: string; a: string; pending?: boolean };

export const faqs: FaqItem[] = [
  {
    q: "What cleaning services do you offer?",
    a: "We offer carpet cleaning, upholstery cleaning, regular house cleaning, deep cleaning, move-in/move-out cleaning, post-construction cleaning, and commercial cleaning.",
  },
  {
    q: "Do you offer free estimates?",
    a: "Yes. Text us or complete our online request form for a free, no-obligation estimate.",
  },
  {
    q: "How can I schedule a cleaning service?",
    a: "Contact us by text or submit the quote form. We will review your needs, provide an estimate and confirm availability.",
  },
  {
    q: "Can you remove all stains?",
    a: "We strive for the best possible results, but some stains are permanent. Complete stain removal cannot be guaranteed.",
  },
  {
    q: "How long does carpet and upholstery cleaning take to dry?",
    a: "Drying time depends on the material, ventilation, humidity and cleaning conditions. Airflow can help speed drying.",
  },
  {
    q: "Do you move furniture?",
    a: "No. Please move furniture beforehand if you want the areas underneath or behind it cleaned.",
  },
  {
    q: "Do you provide supplies and equipment?",
    a: "Yes. We provide all necessary cleaning products, supplies and equipment. If you prefer specific products, please supply them in advance, subject to our assessment of suitability and safety.",
  },
  {
    q: "Can my final price differ from the estimate?",
    a: "Yes. The final price may be adjusted after an on-site assessment, with your approval before proceeding.",
  },
  {
    q: "Do you take before-and-after photos?",
    a: "Yes, for documentation and quality control. Promotional use requires customer permission.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Zelle and cash. Payment is due immediately after the service is completed.",
  },
  {
    q: "Do you require an advance deposit?",
    a: "No. No deposit is required to schedule an appointment.",
  },
  {
    q: "What is your cancellation and rescheduling policy?",
    a: "Cancel or reschedule at least 24 hours in advance at no charge. Cancellations and rescheduling with less than 24 hours' notice are subject to a $40 fee. Emergencies are reviewed individually.",
  },
  {
    q: "Do I need to be home during the cleaning?",
    a: "Not necessarily, provided safe and authorized access is arranged in advance. A $40 trip fee applies if our team arrives and cannot access the property.",
  },
  {
    q: "Do I need to provide electricity?",
    a: "Yes, when required for our cleaning equipment. Please provide access to a suitable electrical outlet.",
  },
  {
    q: "Can my pets remain at home?",
    a: "Yes. Please keep pets secured in a safe area during the service.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Atlanta, Georgia, and surrounding communities. Contact us to confirm availability for your ZIP code.",
  },
  {
    q: "Do you offer services outside your standard service area?",
    a: "Yes, subject to availability. Additional travel fees may apply to locations more than 30 driving miles from our service base.",
  },
  {
    q: "What if I have concerns about my cleaning service?",
    a: "Please contact us, preferably within 24 hours of completion, so we can promptly review your concerns and determine an appropriate solution.",
  },
  {
    q: "Do you have a minimum service charge?",
    a: "Yes. The minimum quoted service amount is $150 per appointment, regardless of the number of rooms or areas requested.",
  },
  /* TODO (Promotion — NOT published yet, pending client confirmation):
     If the client decides to launch the New Customer Promotion on the frontend,
     uncomment this FAQ item (and update src/pages/TermsPage.tsx as noted there):
  {
    q: "Do you offer a discount for new customers?",
    a: "Yes! New customers receive 10% off their first cleaning service.",
  },
  */
  {
    q: "Do you offer same-day appointments?",
    a: "Same-day service may be available upon request, depending on our schedule, location and service requirements.",
  },
  {
    q: "What are your additional travel fees?",
    a: "There is no travel fee for locations within 30 driving miles of our service base. For distances over 30 and up to 40 miles, the fee is $25; over 40 and up to 50 miles, $40. Locations over 50 miles require a custom estimate.",
  },
];
