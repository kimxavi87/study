<script setup>
import { ref } from 'vue'
import { useData, withBase } from 'vitepress'

const { theme } = useData()
const groups = theme.value.sidebar
const recent = groups.flatMap(group => group.items).sort((a, b) => b.updated.localeCompare(a.updated))
const byTopic = ref(false)
</script>

<template>
  <div class="notebook">
    <header>
      <div>
        <div class="eyebrow">STUDY LOG</div>
        <h1>프로그래밍 노트</h1>
        <p>코드를 읽고 쓰며 만난 질문과 답을 모았습니다.</p>
      </div>
      <svg class="books" viewBox="0 0 300 166" aria-hidden="true" fill="none" stroke="#214c45" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
        <ellipse cx="150" cy="141" rx="139" ry="8" fill="#528878" opacity=".13" stroke="none"/>
        <path d="M13 140H290"/>
        <rect x="40" y="35" width="29" height="104" rx="4" fill="#f8bd64"/>
        <path d="M40 45H69M40 128H69M50 56V84M57 56V76"/>
        <rect x="70" y="16" width="39" height="123" rx="5" fill="#38897c"/>
        <rect x="79" y="29" width="21" height="36" rx="2" fill="#fff9e6"/>
        <path d="M85 38H94M85 44H92M70 120H109M70 126H109"/>
        <g transform="rotate(-16 153 139)">
          <rect x="139" y="47" width="28" height="90" rx="3" fill="#f7f4de"/>
          <path d="M139 56H167M139 63H167M139 121H167"/>
        </g>
        <path d="M179 108H252C266 108 266 130 252 130H179" stroke-width="6"/>
        <path d="M176 105H250Q240 117 250 129H176Q163 117 176 105Z" fill="#fff9e6"/>
        <path d="M176 105H255M176 129H255" stroke="#147768" stroke-width="8"/>
        <path d="M210 113V139L217 133L224 139V113" fill="#f19b59"/>
        <path d="M245 64H258C277 64 270 89 251 89" stroke-width="7"/>
        <path d="M191 54H251L248 89Q247 100 236 100H206Q195 100 194 89Z" fill="#88cbbb"/>
        <path d="M210 71L204 77L210 83M231 71L237 77L231 83M223 68L218 86"/>
        <path d="M211 42C198 30 223 29 210 16M230 42C217 30 242 29 229 16" opacity=".6"/>
      </svg>
    </header>
    <section v-if="recent.length" aria-label="문서 목록">
      <div class="views">
        <button :aria-pressed="!byTopic" @click="byTopic = false">최근 수정</button>
        <button :aria-pressed="byTopic" @click="byTopic = true">주제별 보기</button>
        <span>전체 {{ recent.length }}편</span>
      </div>
      <div v-for="group in byTopic ? groups : [{ items: recent }]" :key="group.text">
        <h2 v-if="byTopic">{{ group.text }}</h2>
        <a v-for="note in group.items" :key="note.link" :href="withBase(note.link)">
          <span v-if="!byTopic" class="topic">{{ note.topic }}</span>
          <span class="question">{{ note.text }}</span>
          <time :datetime="note.updated">{{ note.updated.replaceAll('-', '.') }}</time>
          <span class="arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
    <div v-else class="empty">
      <h2>아직 게시된 글이 없습니다.</h2>
      <p>첫 글이 올라오면 이곳에서 주제별로 찾아볼 수 있습니다.</p>
    </div>
  </div>
</template>

<style scoped>
.notebook { max-width: 1024px; margin: 0 auto; padding: 56px 32px 96px; word-break: keep-all; }
header { display: flex; justify-content: space-between; align-items: center; padding: 38px 6%; background: #edf6f1; border-radius: 16px; gap: 16px; }
.dark header { background: #193530; }
.eyebrow { font: 600 12px/1.4 var(--vp-font-family-mono); color: var(--vp-c-brand-1); letter-spacing: .15em; }
h1 { font-size: clamp(30px, 4vw, 44px); font-weight: 720; line-height: 1.3; letter-spacing: -.06em; margin: 12px 0; }
p { color: var(--vp-c-text-2); line-height: 1.7; letter-spacing: -.025em; }
.books { width: 33%; }
.views, a { display: flex; align-items: center; border-bottom: 1px solid var(--vp-c-divider); gap: 24px; }
.views { margin-top: 36px; }
button { color: var(--vp-c-text-2); font-size: 16px; padding: 14px 0; font-weight: 600; border-bottom: 2px solid transparent; }
button[aria-pressed="true"] { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
button:hover, a:hover { color: var(--vp-c-brand-1); }
.views span, time, .arrow { color: var(--vp-c-text-2); font-size: 14px; }
.views span, time { margin-left: auto; white-space: nowrap; }
a { padding: 24px 4px; }
.arrow { font-size: 20px; }
.question { font-size: 18px; font-weight: 600; letter-spacing: -.03em; overflow-wrap: anywhere; }
.topic { font: 600 13px var(--vp-font-family-mono); color: var(--vp-c-brand-1); width: 108px; flex: none; overflow-wrap: anywhere; }
h2 { margin: 32px 0 4px; font-size: 20px; font-weight: 650; }
.empty { text-align: center; padding: 30px 0; }
.empty p { margin-top: 12px; }
@media (max-width: 700px) {
  .notebook { padding: 24px 20px 64px; }
  header { display: block; position: relative; padding: 26px 22px; }
  .books { position: absolute; right: 14px; top: 12px; width: 82px; }
  h1 { margin: 22px 0 8px; }
  p { font-size: 15px; }
  .views { margin-top: 18px; gap: 18px; }
  a { flex-wrap: wrap; gap: 10px; padding: 20px 0; }
  .question { order: 1; width: 100%; }
  .arrow { display: none; }
  .topic { width: auto; }
}
</style>
