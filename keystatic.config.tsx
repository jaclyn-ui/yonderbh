import { config, fields, collection, singleton } from '@keystatic/core';

const faqList = (label = 'FAQs') =>
  fields.array(
    fields.object({
      question: fields.text({ label: 'Question', validation: { isRequired: true } }),
      answer: fields.text({ label: 'Answer', multiline: true, validation: { isRequired: true } }),
    }),
    { label, itemLabel: (p) => p.fields.question.value || 'New question' }
  );

const relatedList = (label = 'Related links') =>
  fields.array(
    fields.object({
      label: fields.text({ label: 'Link text' }),
      href: fields.text({ label: 'URL' }),
    }),
    { label, itemLabel: (p) => p.fields.label.value || 'New link' }
  );

const seoFields = {
  seoTitle: fields.text({
    label: 'SEO title',
    description: 'Shown in Google. Aim for under 60 characters.',
    validation: { isRequired: true, length: { max: 70 } },
  }),
  metaDescription: fields.text({
    label: 'Meta description',
    description: 'Shown under the title in Google. Aim for 140–160 characters.',
    multiline: true,
    validation: { isRequired: true, length: { max: 170 } },
  }),
};

export default config({
  storage: { kind: 'local' },
  ui: {
    brand: { name: 'Yonder BH website' },
    navigation: {
      Pages: ['programs', 'staff'],
      'Shared content': ['settings'],
    },
  },
  singletons: {
    settings: singleton({
      label: 'Site settings',
      path: 'src/data/settings',
      format: { data: 'yaml' },
      schema: {
        phone: fields.text({ label: 'Phone (as shown)', defaultValue: '(859) 295-6990' }),
        phoneTel: fields.text({ label: 'Phone for tel: links', defaultValue: '+18592956990' }),
        street: fields.text({ label: 'Street', defaultValue: '330 Hotel Court' }),
        city: fields.text({ label: 'City', defaultValue: 'Berea' }),
        state: fields.text({ label: 'State', defaultValue: 'KY' }),
        zip: fields.text({ label: 'ZIP', defaultValue: '40403' }),
        townsServed: fields.array(fields.text({ label: 'Town' }), {
          label: 'Towns served',
          itemLabel: (p) => p.value,
        }),
        socials: fields.array(
          fields.object({ name: fields.text({ label: 'Name' }), url: fields.url({ label: 'URL' }) }),
          { label: 'Social links', itemLabel: (p) => p.fields.name.value }
        ),
        hideFromSearch: fields.checkbox({
          label: 'Hide the whole site from Google',
          description: 'While ticked, every page tells Google and other search engines not to list it. Untick this on launch day.',
          defaultValue: true,
        }),
      },
    }),
  },
  collections: {
    programs: collection({
      label: 'Treatment, therapy & program pages',
      path: 'src/content/programs/*',
      format: { contentField: 'content' },
      slugField: 'h1',
      schema: {
        h1: fields.slug({ name: { label: 'Page heading (H1)' } }),
        url: fields.text({ label: 'URL path', description: 'e.g. /treatment/alcohol/', validation: { isRequired: true } }),
        cluster: fields.select({
          label: 'Section',
          options: [
            { label: 'Treatment', value: 'treatment' },
            { label: 'Specialized Therapies', value: 'therapies' },
            { label: 'Programs', value: 'programs' },
          ],
          defaultValue: 'treatment',
        }),
        clusterLabel: fields.text({ label: 'Section label (breadcrumb)' }),
        clusterHref: fields.text({ label: 'Section hub URL' }),
        ...seoFields,
        intro: fields.text({ label: 'Hero subtitle / intro', multiline: true }),
        faqs: faqList(),
        related: relatedList(),
        order: fields.number({ label: 'Sort order', defaultValue: 1 }),
        content: fields.mdx({ label: 'Body' }),
      },
    }),
    staff: collection({
      label: 'Staff bios',
      path: 'src/content/staff/*',
      format: { contentField: 'content' },
      slugField: 'name',
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        credentials: fields.text({ label: 'Credentials (e.g. MSW, LCSW-S)' }),
        role: fields.text({ label: 'Role / title' }),
        photo: fields.image({ label: 'Photo', directory: 'public/images/team', publicPath: '/images/team/' }),
        photoAlt: fields.text({ label: 'Photo alt text' }),
        order: fields.number({ label: 'Sort order', defaultValue: 1 }),
        content: fields.mdx({ label: 'Bio' }),
      },
    }),
  },
});
