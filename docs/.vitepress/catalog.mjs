import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

/** @type {Record<string, string>} */
const labels = { github: 'GitHub', javascript: 'JavaScript', typescript: 'TypeScript', sql: 'SQL', jvm: 'JVM', devops: 'DevOps' }

/** @param {string} root */
export function catalog(root) {
  const groups = []
  for (const dir of readdirSync(root, { withFileTypes: true })) {
    if (!dir.isDirectory() || !/^[a-z0-9-]+$/.test(dir.name) || dir.name === 'public') continue
    const topic = labels[dir.name] ?? dir.name.replace(/(^|-)(\w)/g, (_, space, c) => (space ? ' ' : '') + c.toUpperCase())
    const folder = join(root, dir.name)
    const items = []
    for (const file of readdirSync(folder, {withFileTypes: true})) {
      if (!file.isFile() || !file.name.endsWith('.md')) continue
      const path = join(folder, file.name)
      const source = readFileSync(path, 'utf8')
      const metadata = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
      const title = source.slice(metadata?.[0].length ?? 0).trimStart().match(/^# +([^\r\n]+)/)?.[1]
      const updated = metadata?.[1].match(/^updated: *(\d{4}-\d\d-\d\d) *$/m)?.[1]
      if (!title || !updated || !Number.isFinite(Date.parse(updated)) || new Date(updated).toISOString().slice(0,10) !== updated)
        throw new Error(`제목과 updated 날짜를 확인하세요. ${path}`)
      items.push({ text: title.replaceAll('`', ''), link: '/' + dir.name + '/' + file.name.slice(0,-3) + '.html', updated, topic })
    }
    items.sort((a, b) => a.text.localeCompare(b.text, 'ko'))
    if (items.length) groups.push({ text: topic, collapsed: false, items })
  }
  return groups.sort((a,b) => a.text.localeCompare(b.text, 'ko'))
}
