<script setup lang="ts">
defineOptions({ name: 'HtmlViewer' })

import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { FileCode2, Loader2, RefreshCw, ShieldAlert, ZoomIn, ZoomOut } from 'lucide-vue-next'
import { NButton, NSwitch } from 'naive-ui'
import { host } from '../../host'
import { basename } from '../../utils'

const route = useRoute()
const path = ref(String(route.query.path || ''))
const zoom = ref(100)
const allowScripts = ref(true)
const reloadKey = ref(0)
const loading = ref(true)
const bg = ref<'paper' | 'white' | 'dark'>('paper')

const name = computed(() => basename(path.value))
const src = computed(() => `/api/html?path=${encodeURIComponent(path.value)}&v=${reloadKey.value}`)
const sandbox = computed(() => (allowScripts.value ? 'allow-scripts' : ''))
const stageBg = computed(() => (bg.value === 'dark' ? '#14161a' : bg.value === 'white' ? '#ffffff' : '#f6f3ec'))
const frameStyle = computed(() => ({
  width: `${100 / (zoom.value / 100)}%`,
  height: `${100 / (zoom.value / 100)}%`,
  transform: `scale(${zoom.value / 100})`,
  transformOrigin: 'top left',
}))

function reload() { loading.value = true; reloadKey.value++ }
function step(delta: number) { zoom.value = Math.min(300, Math.max(40, zoom.value + delta)) }
function openExternal() { (host as any).openPath?.(path.value) }
</script>

<template>
  <div class="hv-root">
    <header class="hv-bar">
      <div class="hv-title">
        <file-code2 :size="16" />
        <span :title="path">{{ name }}</span>
      </div>
      <div class="hv-tools">
        <n-button size="small" quaternary @click="step(-10)" title="缩小"><template #icon><zoom-out :size="15" /></template></n-button>
        <span class="hv-zoom" @click="zoom = 100" title="点击恢复 100%">{{ zoom }}%</span>
        <n-button size="small" quaternary @click="step(10)" title="放大"><template #icon><zoom-in :size="15" /></template></n-button>
        <span class="hv-sep" />
        <button class="hv-chip" :class="{ on: bg === 'paper' }" @click="bg = 'paper'">纸张</button>
        <button class="hv-chip" :class="{ on: bg === 'white' }" @click="bg = 'white'">纯白</button>
        <button class="hv-chip" :class="{ on: bg === 'dark' }" @click="bg = 'dark'">深色</button>
        <span class="hv-sep" />
        <label class="hv-switch" :title="allowScripts ? '脚本可运行，但无法访问宿主 API' : '已禁用页面脚本'">
          <shield-alert :size="14" />
          <span>允许脚本</span>
          <n-switch size="small" :value="allowScripts" @update:value="allowScripts = $event" />
        </label>
        <n-button size="small" quaternary @click="reload" title="重新载入"><template #icon><refresh-cw :size="15" /></template></n-button>
        <n-button size="small" quaternary @click="openExternal" title="用系统默认程序打开">系统打开</n-button>
      </div>
    </header>

    <div class="hv-stage" :style="{ background: stageBg }">
      <div v-if="loading" class="hv-loading"><loader-2 :size="22" class="hv-spin" /> 正在渲染 {{ name }}…</div>
      <iframe :key="reloadKey" class="hv-frame" :src="src" :sandbox="sandbox" :style="frameStyle"
              referrerpolicy="no-referrer" @load="loading = false" />
    </div>

    <footer class="hv-foot">
      <span>{{ path }}</span>
      <span>相对资源已重写到同目录；脚本运行在沙箱 iframe 中，无法访问本机 API</span>
    </footer>
  </div>
</template>

<style scoped>
.hv-root { display: flex; flex-direction: column; height: 100%; background: var(--bg, #0f1115); color: var(--text, #e6e6e6); }
.hv-bar { display: flex; align-items: center; gap: 12px; padding: 8px 14px; border-bottom: 1px solid rgba(255,255,255,.08); background: linear-gradient(180deg, rgba(28,30,36,.96), rgba(20,22,27,.96)); backdrop-filter: blur(12px); }
.hv-title { display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 500; min-width: 0; flex: 1; }
.hv-title span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hv-tools { display: flex; align-items: center; gap: 6px; flex: none; }
.hv-zoom { min-width: 46px; text-align: center; font-size: 12px; color: #9aa; cursor: pointer; user-select: none; font-variant-numeric: tabular-nums; }
.hv-sep { width: 1px; height: 16px; background: rgba(255,255,255,.1); margin: 0 4px; }
.hv-chip { border: 1px solid rgba(255,255,255,.1); background: transparent; color: #9aa; border-radius: 7px; padding: 3px 9px; font-size: 11.5px; cursor: pointer; transition: all .18s; }
.hv-chip:hover { color: #ddd; border-color: rgba(255,255,255,.22); }
.hv-chip.on { color: #5aa9ff; border-color: rgba(88,166,255,.45); background: rgba(88,166,255,.12); }
.hv-switch { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: #9aa; cursor: pointer; user-select: none; }
.hv-stage { position: relative; flex: 1; min-height: 0; overflow: auto; transition: background .25s; }
.hv-frame { position: absolute; inset: 0; border: 0; background: transparent; transition: transform .15s ease-out; }
.hv-loading { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 12.5px; color: #8a8f98; z-index: 2; }
.hv-spin { animation: hv-spin 1s linear infinite; }
@keyframes hv-spin { to { transform: rotate(360deg); } }
.hv-foot { display: flex; justify-content: space-between; gap: 16px; padding: 6px 14px; font-size: 11px; color: #6b7078; border-top: 1px solid rgba(255,255,255,.06); }
.hv-foot span:first-child { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hv-foot span:last-child { flex: none; }
</style>
