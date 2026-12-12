<script setup lang="ts">
import { computed, nextTick, onActivated, onBeforeUnmount, onDeactivated, onMounted, ref, watch } from 'vue'
import type { LibraryItem } from '../types'
import BookCard from './BookCard.vue'

const props = withDefaults(defineProps<{
  items: (LibraryItem | undefined)[]
  total: number
  loading: boolean
  itemWidth: number
  gap?: number
  metaHeight?: number
  ensure: (start: number, end: number) => void
  highlight?: string
}>(), { gap: 22, metaHeight: 78 })

const emit = defineEmits<{
  open: [item: LibraryItem]
  menu: [item: LibraryItem, event: MouseEvent]
  favorite: [item: LibraryItem]
}>()

const scroller = ref<HTMLElement | null>(null)
const width = ref(0)
const viewportHeight = ref(0)
const scrollTop = ref(0)
const gap = computed(() => props.gap)
const cols = computed(() => {
  if (width.value <= 0) return 1
  return Math.max(1, Math.floor((width.value + gap.value) / (props.itemWidth + gap.value)))
})
const cellWidth = computed(() => {
  if (cols.value <= 1) return Math.max(80, width.value)
  return Math.floor((width.value - gap.value * (cols.value - 1)) / cols.value)
})
const rowHeight = computed(() => Math.round(cellWidth.value * 1.5) + props.metaHeight + gap.value)
const totalRows = computed(() => Math.max(0, Math.ceil(props.total / cols.value)))
const totalHeight = computed(() => Math.max(0, totalRows.value * rowHeight.value))

const MAX_RENDER_ROWS = 60

const visibleRows = computed<number[]>(() => {
  if (!totalRows.value || viewportHeight.value <= 0) return []
  // 防止父容器高度链失效时把 10 万行全部塞进 DOM
  const vh = Math.min(viewportHeight.value, Math.max(640, (typeof window !== 'undefined' ? window.innerHeight : 900) * 1.6))
  const overscan = 3
  const start = Math.max(0, Math.floor(scrollTop.value / rowHeight.value) - overscan)
  const end = Math.min(totalRows.value - 1, Math.ceil((scrollTop.value + vh) / rowHeight.value) + overscan)
  const rows: number[] = []
  for (let r = start; r <= end && rows.length < MAX_RENDER_ROWS; r++) rows.push(r)
  return rows
})

function rowIndexes(row: number): number[] {
  const start = row * cols.value
  const end = Math.min(props.total, start + cols.value)
  const arr: number[] = []
  for (let i = start; i < end; i++) arr.push(i)
  return arr
}

function emitEnsure() {
  const rows = visibleRows.value
  if (!rows.length) { props.ensure(0, Math.min(props.total, 24)); return }
  const start = rows[0] * cols.value
  const end = Math.min(props.total, (rows[rows.length - 1] + 1) * cols.value)
  props.ensure(start, end)
}

let raf = 0
/** keep-alive detach 期间 scrollTop 会被浏览器归零；挂起期间忽略滚动事件，激活时恢复。 */
let suspended = false
let savedTop = 0
function onScroll() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    if (suspended) return
    const top = scroller.value?.scrollTop ?? 0
    scrollTop.value = top
    if (top > 0) savedTop = top
  })
}

let ro: ResizeObserver | null = null
onMounted(() => {
  const el = scroller.value
  if (!el) return
  const measure = () => {
    const w = el.clientWidth
    const h = el.clientHeight
    // keep-alive detach 时尺寸为 0：不要清空 width/viewportHeight，否则 visibleRows 变空、
    // 所有卡片被销毁，切回时要整屏重建并重新加载封面。
    if (w <= 0 || h <= 0) return
    width.value = w
    viewportHeight.value = h
  }
  measure()
  ro = new ResizeObserver(measure)
  ro.observe(el)
  nextTick(emitEnsure)
})

onActivated(() => {
  suspended = false
  if (savedTop > 0 && scroller.value) {
    scroller.value.scrollTop = savedTop
    scrollTop.value = savedTop
  }
  nextTick(emitEnsure)
})

onDeactivated(() => { suspended = true })

onBeforeUnmount(() => {
  ro?.disconnect()
  if (raf) cancelAnimationFrame(raf)
})

watch([visibleRows, cols, () => props.total], () => emitEnsure())
watch(() => props.itemWidth, () => nextTick(() => {
  if (scroller.value) { width.value = scroller.value.clientWidth; viewportHeight.value = scroller.value.clientHeight }
}))

defineExpose({
  scrollToTop() {
    if (scroller.value) scroller.value.scrollTop = 0
    scrollTop.value = 0
    savedTop = 0
  },
  /** 滚动到指定条目（0 基序号），供「定位到上次打开的书」使用。 */
  scrollToIndex(index: number) {
    const row = Math.floor(Math.max(0, index) / Math.max(1, cols.value))
    const top = Math.max(0, row * rowHeight.value - rowHeight.value * 0.35)
    if (scroller.value) scroller.value.scrollTop = top
    scrollTop.value = top
    savedTop = top
  },
  /** 当前滚动位置（keep-alive detach 后浏览器会归零，这里保存的是最后有效值）。 */
  getScrollTop() { return savedTop },
  el: scroller,
})
</script>

<template>
  <div ref="scroller" class="vgrid-scroll" @scroll.passive="onScroll">
    <div v-if="loading && total === 0" class="vgrid-skeleton">
      <div v-for="i in 18" :key="i" class="sk-card" :style="{ width: Math.min(itemWidth, 220) + 'px' }">
        <div class="sk-cover" />
        <div class="sk-line w70" />
        <div class="sk-line w45" />
      </div>
    </div>

    <div v-else class="vgrid-canvas" :style="{ height: totalHeight + 'px' }">
      <div
        v-for="row in visibleRows"
        :key="row"
        class="vgrid-row"
        :style="{ transform: `translateY(${row * rowHeight}px)`, gap: gap + 'px', height: Math.round(cellWidth * 1.5) + metaHeight + 'px' }"
      >
        <template v-for="idx in rowIndexes(row)" :key="idx">
          <BookCard
            v-if="items[idx]"
            :item="items[idx]!"
            :width="cellWidth"
            :highlight="!!highlight && items[idx]!.hash === highlight"
            @open="emit('open', $event)"
            @menu="(item, ev) => emit('menu', item, ev)"
            @favorite="emit('favorite', $event)"
          />
          <div v-else class="book-card sk-card" :style="{ width: cellWidth + 'px' }">
            <div class="sk-cover" :style="{ height: Math.round(cellWidth * 1.5) + 'px' }" />
            <div class="sk-line w70" />
            <div class="sk-line w45" />
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
