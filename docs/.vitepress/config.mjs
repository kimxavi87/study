import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'
import { catalog } from './catalog.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const sidebar = catalog(root)
const base = process.env.PAGES_BASE || '/'
export default defineConfig({
  base,
  lang: 'ko-KR',
  title: '개발 노트',
  description: '프로그래밍 질문과 답변, 예제와 참고 자료',
  head: [['link', { rel: 'icon', href: base + 'book.svg' }]],
  themeConfig: {
    logo: '/book.svg',
    sidebar,
    nav: [{ text: '전체 문서', link: '/' }],
    outline: { label: '이 글의 목차', level: [2, 3] },
    docFooter: { prev: '이전 글', next: '다음 글' },
    sidebarMenuLabel: '주제 목록',
    returnToTopLabel: '맨 위로',
    darkModeSwitchLabel: '화면 테마',
    lightModeSwitchTitle: '밝은 테마로 전환',
    darkModeSwitchTitle: '어두운 테마로 전환',
    notFound: { title: '문서를 찾을 수 없습니다', quote: '주소가 바뀌었거나 게시가 중단된 글입니다.', linkText: '전체 문서 보기' },
    search: {
      provider: 'local',
      options: {
        disableQueryPersistence: true,
        translations: {
          button: { buttonText: '문서 검색', buttonAriaLabel: '문서 검색' },
          modal: {
            noResultsText: '검색 결과가 없습니다',
            displayDetails: '본문 미리보기',
            resetButtonTitle: '검색어 지우기',
            backButtonTitle: '닫기',
            footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' }
          }
        }
      }
    }
  },
  vite: {
    server: { host: '127.0.0.1', cors: false, fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.local/**', '**/.omx/**', '**/.publish/**'] } },
    plugins: [{
      name: 'refresh-study-catalog',
      configureServer(server) {
        const config = fileURLToPath(import.meta.url)
        server.watcher.on('all', (event, path) => {
          if (!path.endsWith('.md') || !['add','change','unlink'].includes(event)) return
          if (JSON.stringify(sidebar) !== JSON.stringify(catalog(root))) server.watcher.emit('change', config)
        })
      }
    }]
  }
})
