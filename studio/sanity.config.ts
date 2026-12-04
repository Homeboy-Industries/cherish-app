import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

// The project ID is not a secret (it appears in every public API URL), but we
// read it from an environment variable so this file doesn't change per setup.
// Set it in studio/.env:  SANITY_STUDIO_PROJECT_ID=abc123de
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'replace-me'
const dataset = process.env.SANITY_STUDIO_DATASET || 'production'

export default defineConfig({
  name: 'cherish',
  title: 'Cherish content',
  projectId,
  dataset,
  plugins: [structureTool({structure}), visionTool()],
  schema: {types: schemaTypes},
})
