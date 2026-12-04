import {defineArrayMember, defineField, defineType} from 'sanity'

export const story = defineType({
  name: 'story',
  title: 'Story',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'category',
      type: 'string',
      description: 'Shown above the story, e.g. "Bakery" or "Education".',
      options: {
        list: ['Bakery', 'Café', 'Education', 'Services', 'Job training', 'Supporters', 'Community'],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'readMinutes',
      title: 'Reading time (minutes)',
      type: 'number',
      initialValue: 3,
      validation: (rule) => rule.min(1).max(30).integer(),
    }),
    defineField({
      name: 'coverImage',
      type: 'image',
      description: 'Optional. Without a photo, the app shows a colored card instead.',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Image description (for screen readers)',
          type: 'string',
          validation: (rule) =>
            rule.custom((alt, ctx) => {
              const parent = ctx.parent as {asset?: unknown} | undefined
              return parent?.asset && !alt ? 'Describe the photo for people using screen readers.' : true
            }),
        }),
      ],
    }),
    defineField({
      name: 'color',
      title: 'Card color (used when there is no photo)',
      type: 'string',
      initialValue: 'terra',
      options: {
        list: [
          {title: 'Terracotta', value: 'terra'},
          {title: 'Sage', value: 'sage'},
          {title: 'Gold', value: 'gold'},
          {title: 'Plum', value: 'plum'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
    }),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [],
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'featured',
      title: 'Feature on the Home screen',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isSample',
      title: 'Sample / placeholder content',
      type: 'boolean',
      description: 'Keep this on until the story is real, approved content. The app labels it "Sample story".',
      initialValue: true,
    }),
    defineField({
      name: 'consentConfirmed',
      title: 'Written consent is on file',
      type: 'boolean',
      description:
        'Required before publishing a story about a participant, supporter or staff member. ' +
        'Keep the consent form in your usual records system. Do not upload it or add personal details here.',
      initialValue: false,
      validation: (rule) =>
        rule.custom((value, ctx) => {
          const doc = ctx.document as {isSample?: boolean} | undefined
          if (doc?.isSample) return true
          return value === true ? true : 'Confirm written consent is on file before publishing a real story.'
        }),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Story date',
      type: 'date',
      description: 'Used to sort stories, newest first.',
      initialValue: () => new Date().toISOString().slice(0, 10),
    }),
  ],
  orderings: [
    {title: 'Newest first', name: 'publishedDesc', by: [{field: 'publishedAt', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title', category: 'category', media: 'coverImage', isSample: 'isSample', featured: 'featured'},
    prepare: ({title, category, media, isSample, featured}) => ({
      title,
      subtitle: [category, featured ? '★ Featured' : null, isSample ? 'Sample' : null].filter(Boolean).join(' · '),
      media,
    }),
  },
})
