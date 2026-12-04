import {defineField, defineType} from 'sanity'

export const announcement = defineType({
  name: 'announcement',
  title: 'Home banner',
  type: 'document',
  description: 'A short message at the top of the Home screen. If several are active, the newest start date wins.',
  fields: [
    defineField({name: 'headline', type: 'string', validation: (rule) => rule.required().max(60)}),
    defineField({name: 'message', type: 'text', rows: 2, validation: (rule) => rule.max(200)}),
    defineField({
      name: 'linkLabel',
      title: 'Button text (optional)',
      type: 'string',
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: 'linkTo',
      title: 'Button goes to',
      type: 'string',
      options: {
        list: [
          {title: 'Give', value: 'give'},
          {title: 'Stories', value: 'stories'},
          {title: 'Events', value: 'events'},
          {title: 'Shop', value: 'shop'},
          {title: 'Daily Thought', value: 'thought'},
          {title: 'A web link', value: 'url'},
        ],
      },
    }),
    defineField({
      name: 'url',
      title: 'Web link',
      type: 'url',
      hidden: ({document}) => document?.linkTo !== 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'startDate',
      title: 'Show from',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'Show until (optional)',
      type: 'date',
      description: 'Leave empty to keep showing it until you unpublish it.',
    }),
    defineField({
      name: 'tone',
      type: 'string',
      initialValue: 'gold',
      options: {
        list: [
          {title: 'Warm (gold)', value: 'gold'},
          {title: 'Calm (sage)', value: 'sage'},
          {title: 'Urgent (terracotta)', value: 'terra'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
    }),
  ],
  preview: {
    select: {title: 'headline', start: 'startDate', end: 'endDate'},
    prepare: ({title, start, end}) => ({title, subtitle: `${start ?? '?'} → ${end ?? 'until unpublished'}`}),
  },
})
