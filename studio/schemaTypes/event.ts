import {defineField, defineType} from 'sanity'

export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required().max(80)}),
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      description: 'Used for the filter buttons in the app.',
      options: {list: ['Community', 'Volunteer', 'Tour'], layout: 'radio', direction: 'horizontal'},
      initialValue: 'Community',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'start',
      title: 'Starts',
      type: 'datetime',
      description: 'Pacific time. Past events disappear from the app automatically.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'end',
      title: 'Ends',
      type: 'datetime',
      validation: (rule) =>
        rule.custom((end, ctx) => {
          const start = (ctx.document as {start?: string} | undefined)?.start
          return end && start && end < start ? 'The end time must be after the start time.' : true
        }),
    }),
    defineField({
      name: 'location',
      type: 'string',
      initialValue: 'Homeboy HQ, Los Angeles',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'description', type: 'text', rows: 3}),
    defineField({
      name: 'signupUrl',
      title: 'Sign-up link (optional)',
      type: 'url',
      description: 'If set, the app shows a "Sign up" button that opens this link.',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'isSample',
      title: 'Sample / placeholder event',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  orderings: [{title: 'Soonest first', name: 'startAsc', by: [{field: 'start', direction: 'asc'}]}],
  preview: {
    select: {title: 'title', start: 'start', kind: 'kind'},
    prepare: ({title, start, kind}) => ({
      title,
      subtitle: [
        kind,
        start
          ? new Date(start).toLocaleString('en-US', {
              timeZone: 'America/Los_Angeles',
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
            })
          : 'No date',
      ].join(' · '),
    }),
  },
})
