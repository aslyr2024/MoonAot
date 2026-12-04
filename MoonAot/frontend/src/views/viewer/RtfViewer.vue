<script setup lang="ts">
defineOptions({ name: 'RtfViewer' })

import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { AlertTriangle, FileText, Loader2, ZoomIn, ZoomOut } from 'lucide-vue-next'
import { NButton } from 'naive-ui'
import { basename } from '../../utils'

const route = useRoute()
const path = ref(String(route.query.path || ''))
const zoom = ref(100)
const loading = ref(true)
const error = ref('')
const stage = ref<HTMLElement | null>(null)

const name = computed(() => basename(path.value))

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null
    if (existing) { resolve(); return }
    const el = document.createElement('script')
    el.src = src
    el.onload = () => resolve()
    el.onerror = () => reject(new Error('加载失败: ' + src))
    document.head.appendChild(el)
  })
}

async function render() {
  loading.value = true
  error.value = ''
  try {
    await loadScript('/assets/vendor/rtf/WMFJS.bundle.min.js')
    await loadScript('/assets/vendor/rtf/EMFJS.bundle.min.js')
    await loadScript('/assets/vendor/rtf/RTFJS.bundle.min.js')
    const RTFJS = (window as any).RTFJS
    const WMFJS = (window as any).WMFJS
    const EMFJS = (window as any).EMFJS
    if (!RTFJS) throw new Error('rtf.js 未就绪')
    RTFJS.loggingEnabled(false)
    WMFJS?.loggingEnabled?.(false)
    EMFJS?.loggingEnabled?.(false)

    const res = await fetch(`/api/html/raw?path=${encodeURIComponent(path.value)}`)
    if (!res.ok) throw new Error(`读取失败（HTTP ${res.status}）`)
    const buf = await res.arrayBuffer()
    const doc = new RTFJS.Document(buf)
    const elements = await doc.render()
    if (stage.value) {
      stage.value.innerHTML = ''
      for (const el of elements) stage.value.appendChild(el)
    }
  } catch (e: any) {
    error.value = e?.message || String(e)
  } finally {
    loading.value = false
  }
}

function step(delta: number) { zoom.value = Math.min(300, Math.max(40, zoom.value + delta)) }

onMounted(() => { void render() })
</script>

<template>
  <div class="rv-root">
    <header class="rv-bar">
      <div class="rv-title"><file-text :size="16" /><span :title="path">{{ name }}</span></div>
      <div class="rv-tools">
        <n-button size="small" quaternary @click="step(-10)"><template #icon><zoom-out :size="15" /></template></n-button>
        <span class="rv-zoom" @click="zoom = 100">{{ zoom }}%</span>
        <n-button size="small" quaternary @click="step(10)"><template #icon><zoom-in :size="15" /></template></n-button>
        <n-button size="small" quaternary @click="render">重新渲染</n-button>
      </div>
    </header>

    <div class="rv-stage">
      <div v-if="loading" class="rv-hint"><loader-2 :size="20" class="rv-spin" /> 正在用 rtf.js 渲染 {{ name }}…</div>
      <div v-else-if="error" class="rv-hint rv-err"><alert-triangle :size="18" /> {{ error }}</div>
      <div v-show="!loading && !error" ref="stage" class="rv-doc" :style="{ fontSize: zoom + '%' }" />
    </div>

    <footer class="rv-foot">
      <span>{{ path }}</span>
      <span>渲染库：rtf.js 3.0.9（MIT，含 WMF/EMF）· 本地 vendor，未联网</span>
    </footer>
  </div>
</template>

<style scoped>
.rv-root { display: flex; flex-direction: column; height: 100%; background: #101216; color: #e6e6e6; }
.rv-bar { display: flex; align-items: center; gap: 12px; padding: 8px 14px; border-bottom: 1px solid rgba(255,255,255,.08); background: linear-gradient(180deg, rgba(28,30,36,.96), rgba(20,22,27,.96)); }
.rv-title { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 500; flex: 1; min-width: 0; }
.rv-title span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rv-tools { display: flex; align-items: center; gap: 6px; flex: none; }
.rv-zoom { min-width: 46px; text-align: center; font-size: 12px; color: #9aa; cursor: pointer; font-variant-numeric: tabular-nums; }
.rv-stage { position: relative; flex: 1; min-height: 0; overflow: auto; background: #f6f3ec; }
.rv-doc { padding: 28px 36px; color: #1c1c1c; max-width: 900px; margin: 0 auto; line-height: 1.7; }
.rv-hint { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 12.5px; color: #6f7480; }
.rv-err { color: #d36b6b; }
.rv-spin { animation: rv-spin 1s linear infinite; }
@keyframes rv-spin { to { transform: rotate(360deg); } }
.rv-foot { display: flex; justify-content: space-between; gap: 16px; padding: 6px 14px; font-size: 11px; color: #6b7078; border-top: 1px solid rgba(255,255,255,.06); }
.rv-foot span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rv-foot span:last-child { flex: none; }
</style>
