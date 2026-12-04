import {defineField, defineType} from 'sanity'

const YT = /^https:\/\/(www\.)?(youtube\.com\/watch\?|youtu\.be\/|youtube\.com\/shorts\/)/

export const dailyThought = defineType({
  name: 'dailyThought',
  title: 'Daily Thought',
  type: 'document',
  description: 'The app shows the most recent entry dated today or earlier.',
  fields: [
    defineField({
      name: 'date',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'title', type: 'string', initialValue: "Today's thought", validation: (rule) => rule.max(80)}),
    defineField({
      name: 'videoUrl',
      title: 'YouTube video link',
      type: 'url',
      description: 'Paste the YouTube link (watch, youtu.be or Shorts). Leave empty for a quote-only thought.',
      validation: (rule) =>
        rule.uri({scheme: ['https']}).custom((url) => (!url || YT.test(url) ? true : 'Use a YouTube link.')),
    }),
    defineField({name: 'quote', type: 'text', rows: 3, description: 'Optional short reflection shown under the video.'}),
    defineField({name: 'attribution', type: 'string', description: 'Who said it, e.g. "Fr. Greg Boyle".'}),
  ],
  validation: (rule) =>
    rule.custom((doc) =>
      doc && !doc.videoUrl && !doc.quote ? 'Add a video link, a quote, or both.' : true,
    ),
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]}],
  preview: {
    select: {title: 'title', date: 'date', quote: 'quote'},
    prepare: ({title, date, quote}) => ({title: `${date ?? 'No date'} · ${title ?? ''}`, subtitle: quote}),
  },
})
