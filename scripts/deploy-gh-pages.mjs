import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ghpages from 'gh-pages'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const staging = join(root, '.gh-pages-staging')

rmSync(staging, { recursive: true, force: true })
mkdirSync(join(staging, 'ru'), { recursive: true })
cpSync(dist, join(staging, 'ru'), { recursive: true })

writeFileSync(join(staging, '.nojekyll'), '')
writeFileSync(
  join(staging, 'index.html'),
  `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0;url=ru/" />
    <title>Redirecting…</title>
    <script>location.replace('ru/')</script>
  </head>
  <body>
    <p><a href="ru/">Открыть резюме</a></p>
  </body>
</html>
`,
)

await new Promise((resolve, reject) => {
  ghpages.publish(
    staging,
    {
      branch: 'gh-pages',
      message: 'Github Pages deployment',
      dotfiles: true,
    },
    (err) => (err ? reject(err) : resolve()),
  )
})

rmSync(staging, { recursive: true, force: true })
console.log('Published to https://ban4ello.github.io/resume/ru/')
