<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue'
import type { MedGraphNode, MedGraphEdge } from './api'

const props = defineProps<{ nodes: MedGraphNode[]; edges: MedGraphEdge[]; center?: string }>()
const emit = defineEmits<{ select: [id: string]; recenter: [id: string] }>()

const host = ref<HTMLDivElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const hover = ref<P | null>(null)
const tip = ref({ x: 0, y: 0 })
const view = ref({ tx: 0, ty: 0, scale: 1 })

let raf = 0
let ro: ResizeObserver | null = null
let settledFrames = 0
type P = { id: string; x: number; y: number; vx: number; vy: number; r: number; label: string; type: string; fixed: boolean }
let pts: P[] = []
let links: { a: number; b: number; w: number }[] = []
let dragging: P | null = null
let panning: { sx: number; sy: number; tx: number; ty: number } | null = null
let moved = false

const TYPE_COLORS: Record<string, string> = {
  disease: '#ff7b8a', symptom: '#ffb454', drug: '#6ea8fe', lab: '#3ddc97',
  procedure: '#a57bff', guideline: '#59d0d0', document: '#9aa7b8', template: '#9aa7b8', leaflet: '#5ec8f0',
  yibao_drug: '#6ea8fe', yibao_herb: '#3ddc97', yibao_icd: '#ffb454',
}
const TYPE_LABEL: Record<string, string> = {
  disease: '疾病', symptom: '症状', drug: '药品', lab: '检验', procedure: '操作', guideline: '指南',
  document: '文献', template: '模板', leaflet: '说明书', yibao_drug: '医保药品', yibao_herb: '医保中草药', yibao_icd: '医保编码',
}

/** 当前图里出现过的节点类型 → 图例项 */
const legend = computed(() => {
  const seen = new Map<string, string>()
  for (const n of props.nodes) if (!seen.has(n.type)) seen.set(n.type, TYPE_COLORS[n.type] || '#6ea8fe')
  return [...seen.entries()].map(([t, c]) => ({ type: t, color: c, label: TYPE_LABEL[t] || t }))
})

function isCenter(p: P) {
  const c = props.center || ''
  return !!c && (p.id === c || p.id === 'concept:' + c || p.id === 'concept:' + c.replace(/^concept:/, ''))
}

function rebuild() {
  const w = host.value?.clientWidth || 700
  const h = host.value?.clientHeight || 420
  const n = props.nodes.length
  pts = props.nodes.map((node, i) => {
    const a = (i / Math.max(1, n)) * Math.PI * 2
    const rad = Math.min(w, h) * (0.16 + (i % 5) * 0.045)
    return {
      id: node.id, x: w / 2 + Math.cos(a) * rad + (Math.random() - .5) * 20,
      y: h / 2 + Math.sin(a) * rad + (Math.random() - .5) * 20,
      vx: 0, vy: 0, r: 5 + Math.min(10, Math.sqrt(node.weight) * 1.5),
      label: node.label, type: node.type, fixed: false,
    }
  })
  const idx = new Map(pts.map((p, i) => [p.id, i]))
  links = props.edges.map(e => ({ a: idx.get(e.source) ?? -1, b: idx.get(e.target) ?? -1, w: e.weight }))
    .filter(l => l.a >= 0 && l.b >= 0)
  view.value = { tx: 0, ty: 0, scale: 1 }
  settledFrames = 0
  hover.value = null
  start()
}

function step(w: number, h: number): number {
  let energy = 0
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]
    for (let j = i + 1; j < pts.length; j++) {
      const q = pts[j]
      let dx = p.x - q.x, dy = p.y - q.y
      let d2 = dx * dx + dy * dy + 12
      const f = 2400 / d2
      const d = Math.sqrt(d2)
      p.vx += (dx / d) * f; p.vy += (dy / d) * f
      q.vx -= (dx / d) * f; q.vy -= (dy / d) * f
    }
  }
  for (const l of links) {
    const p = pts[l.a], q = pts[l.b]
    const dx = q.x - p.x, dy = q.y - p.y
    const d = Math.sqrt(dx * dx + dy * dy) + .01
    const target = 80 + Math.min(60, l.w * 2)
    const f = (d - target) * 0.0018
    p.vx += (dx / d) * f * d * .06; p.vy += (dy / d) * f * d * .06
    q.vx -= (dx / d) * f * d * .06; q.vy -= (dy / d) * f * d * .06
  }
  for (const p of pts) {
    if (p.fixed) { p.vx = 0; p.vy = 0; continue }
    p.vx += (w / 2 - p.x) * 0.0009; p.vy += (h / 2 - p.y) * 0.0009
    p.vx *= .86; p.vy *= .86
    p.x = Math.max(p.r + 4, Math.min(w - p.r - 4, p.x + p.vx))
    p.y = Math.max(p.r + 4, Math.min(h - p.r - 4, p.y + p.vy))
    energy += Math.abs(p.vx) + Math.abs(p.vy)
  }
  return energy
}

function draw() {
  const cv = canvas.value
  if (!cv || !host.value) return
  const dpr = window.devicePixelRatio || 1
  const w = host.value.clientWidth, h = host.value.clientHeight
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)
    cv.style.width = w + 'px'; cv.style.height = h + 'px'
  }
  const g = cv.getContext('2d')
  if (!g) return
  const { tx, ty, scale } = view.value
  g.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * tx, dpr * ty)
  g.clearRect(-tx / scale, -ty / scale, w / scale, h / scale)
  const css = getComputedStyle(document.body)
  const textCol = css.getPropertyValue('--text-2').trim() || '#aab2c2'

  // 关系连线：权重越高越亮越粗
  for (const l of links) {
    const p = pts[l.a], q = pts[l.b]
    g.strokeStyle = `rgba(150,170,200,${(0.10 + Math.min(0.25, l.w * 0.02)).toFixed(2)})`
    g.lineWidth = 0.7 + Math.min(1.4, l.w * 0.06)
    g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke()
  }
  // 节点
  const hoverId = hover.value?.id
  for (const p of pts) {
    const active = hoverId === p.id
    const center = isCenter(p)
    const col = TYPE_COLORS[p.type] || '#6ea8fe'
    if (center) {
      g.beginPath(); g.arc(p.x, p.y, p.r + 9, 0, Math.PI * 2)
      g.fillStyle = col + '33'; g.fill()
    }
    g.fillStyle = col
    g.globalAlpha = active ? 1 : .86
    g.beginPath(); g.arc(p.x, p.y, p.r + (active ? 2 : 0), 0, Math.PI * 2); g.fill()
    g.globalAlpha = 1
    if (center) {
      g.lineWidth = 1.6; g.strokeStyle = textCol
      g.beginPath(); g.arc(p.x, p.y, p.r + 2.5, 0, Math.PI * 2); g.stroke()
    }
  }
  // 标签（节点下方，中心节点加粗）
  g.textAlign = 'center'
  for (const p of pts) {
    g.font = `${isCenter(p) ? 600 : 400} 11px "Microsoft YaHei UI", sans-serif`
    g.fillStyle = textCol
    const t = p.label.length > 12 ? p.label.slice(0, 11) + '…' : p.label
    g.fillText(t, p.x, p.y + p.r + 13)
  }
}

function loop() {
  raf = 0
  const w = host.value?.clientWidth || 700, h = host.value?.clientHeight || 420
  const energy = step(w, h)
  draw()
  // 能量低时停止重绘，交互（拖动/缩放/悬停/重建）时再启动，避免常驻占 CPU
  if (energy < 0.06 && !dragging && !panning) settledFrames++
  else settledFrames = 0
  if (settledFrames < 8) raf = requestAnimationFrame(loop)
}
function start() {
  settledFrames = 0
  if (!raf) raf = requestAnimationFrame(loop)
}

function toWorld(e: MouseEvent) {
  const rect = canvas.value?.getBoundingClientRect()
  if (!rect) return null
  const x = e.clientX - rect.left, y = e.clientY - rect.top
  const { tx, ty, scale } = view.value
  return { sx: x, sy: y, x: (x - tx) / scale, y: (y - ty) / scale }
}
function hit(wx: number, wy: number) {
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i]
    if ((p.x - wx) ** 2 + (p.y - wy) ** 2 < (p.r + 6) ** 2) return p
  }
  return null
}

function onDown(e: MouseEvent) {
  if (e.button !== 0) return
  const pt = toWorld(e)
  if (!pt) return
  moved = false
  const p = hit(pt.x, pt.y)
  if (p) {
    dragging = p
    p.fixed = true
    p.x = pt.x; p.y = pt.y
  } else {
    panning = { sx: pt.sx, sy: pt.sy, tx: view.value.tx, ty: view.value.ty }
  }
  start()
}
function onMove(e: MouseEvent) {
  const pt = toWorld(e)
  if (!pt) return
  if (dragging) {
    moved = true
    dragging.x = pt.x; dragging.y = pt.y
    tip.value = { x: pt.sx, y: pt.sy }
    start()
    return
  }
  if (panning) {
    moved = true
    view.value = { ...view.value, tx: panning.tx + (pt.sx - panning.sx), ty: panning.ty + (pt.sy - panning.sy) }
    start()
    return
  }
  const p = hit(pt.x, pt.y)
  hover.value = p || null
  if (canvas.value) canvas.value.style.cursor = p ? 'pointer' : 'grab'
  tip.value = p ? { x: pt.sx, y: pt.sy } : { x: 0, y: 0 }
  if (p) start()
}
function onUp(e: MouseEvent) {
  if (dragging) {
    const p = dragging
    dragging = null
    if (!moved) emit('select', p.id)
    start()
    return
  }
  const wasPan = !!panning
  panning = null
  if (wasPan) { moved = false; return }
  const pt = toWorld(e)
  const p = pt ? hit(pt.x, pt.y) : null
  if (p) emit('select', p.id)
}
function onDbl(e: MouseEvent) {
  const pt = toWorld(e)
  const p = pt ? hit(pt.x, pt.y) : null
  if (p) emit('recenter', p.id)
}
function onWheel(e: WheelEvent) {
  e.preventDefault()
  const rect = canvas.value?.getBoundingClientRect()
  if (!rect) return
  const mx = e.clientX - rect.left, my = e.clientY - rect.top
  const old = view.value
  const next = Math.max(0.4, Math.min(3, old.scale * (e.deltaY < 0 ? 1.12 : 0.89)))
  const k = next / old.scale
  view.value = { scale: next, tx: mx - (mx - old.tx) * k, ty: my - (my - old.ty) * k }
  start()
}
function resetView() { view.value = { tx: 0, ty: 0, scale: 1 }; start() }

function onLeave() { hover.value = null }

onMounted(async () => {
  await nextTick()
  rebuild()
  ro = new ResizeObserver(() => { rebuild() })
  if (host.value) ro.observe(host.value)
})
onBeforeUnmount(() => { if (raf) cancelAnimationFrame(raf); ro?.disconnect() })
watch(() => [props.nodes, props.edges], () => rebuild())
watch(() => props.center, () => start())
</script>

<template>
  <div ref="host" class="med-graph-canvas">
    <canvas ref="canvas" @mousedown="onDown" @mousemove="onMove" @mouseup="onUp" @mouseleave="onLeave"
            @dblclick="onDbl" @wheel.prevent="onWheel" />
    <div v-if="!nodes.length" class="med-graph-empty">
      <div>
        <strong>还没有图谱</strong>
        <p>在上方输入概念名（支持简拼）回车，或从「检索」里搜索后点概念上的「图谱」带入</p>
      </div>
    </div>
    <div v-else class="med-graph-legend">
      <span v-for="l in legend" :key="l.type" class="lg-item"><i :style="{ background: l.color }" />{{ l.label }}</span>
    </div>
    <button v-if="nodes.length" class="med-graph-reset" title="重置视图（缩放与平移）" @click="resetView">重置视图</button>
    <div v-if="hover" class="med-graph-tip" :style="{ left: tip.x + 12 + 'px', top: tip.y + 12 + 'px' }">
      <strong>{{ hover.label }}</strong>
      <span>{{ TYPE_LABEL[hover.type] || hover.type }}</span>
    </div>
  </div>
</template>

<style scoped>
.med-graph-canvas { position: relative; width: 100%; height: 100%; min-height: 360px; overflow: hidden; border-radius: 12px; }
canvas { display: block; cursor: grab; }
canvas:active { cursor: grabbing; }
.med-graph-empty { position: absolute; inset: 0; display: grid; place-items: center; color: var(--text-3); font-size: 12px; text-align: center; pointer-events: none; padding: 0 24px; }
.med-graph-empty strong { display: block; color: var(--text-2); font-size: 14px; margin-bottom: 6px; }
.med-graph-empty p { margin: 0; }
.med-graph-legend { position: absolute; left: 12px; top: 10px; display: flex; flex-wrap: wrap; gap: 10px; max-width: 70%; font-size: 11px; color: var(--text-3); pointer-events: none; }
.lg-item { display: inline-flex; align-items: center; gap: 5px; }
.lg-item i { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.med-graph-reset { position: absolute; right: 12px; top: 8px; border: 1px solid var(--border); background: var(--panel-2); color: var(--text-2); border-radius: 8px; padding: 4px 10px; font-size: 11px; cursor: pointer; transition: border-color .15s, color .15s; }
.med-graph-reset:hover { border-color: var(--accent); color: var(--accent); }
.med-graph-tip { position: absolute; z-index: 5; pointer-events: none; background: var(--panel); border: 1px solid var(--border-strong); border-radius: 9px; padding: 6px 10px; box-shadow: var(--shadow); font-size: 11.5px; max-width: 240px; }
.med-graph-tip strong { display: block; color: var(--text); font-size: 12.5px; }
.med-graph-tip span { color: var(--text-3); }
</style>
