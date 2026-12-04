import type {StructureResolver} from 'sanity/structure'

// Left-hand menu staff see in the Studio, in the order they'll use it most.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Cherish app')
    .items([
      S.documentTypeListItem('announcement').title('Home banner'),
      S.documentTypeListItem('story').title('Stories'),
      S.documentTypeListItem('event').title('Events & volunteering'),
      S.documentTypeListItem('dailyThought').title('Daily Thought'),
    ])
