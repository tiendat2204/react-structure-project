// Writes src/routeTree.gen.ts without starting Vite, so `tsc` can run before `vite build`
// (and in CI) on a fresh clone where the generated file is not committed.
import process from 'node:process'
import { Generator, getConfig } from '@tanstack/router-generator'

const root = process.cwd()
const config = getConfig(
  {
    routesDirectory: 'src/routes',
    generatedRouteTree: 'src/routeTree.gen.ts',
    routeFileIgnorePattern: '(_components|_hooks|\\.test)'
  },
  root
)

await new Generator({ config, root }).run()
