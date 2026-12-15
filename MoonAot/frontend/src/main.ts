import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles.css'
import { initThemeFromStorage, themeNames } from './theme'
import { installHostBridge, notifyReady } from './host'
import {
  finishImport, loadAppInfo, loadFacets, loadSettings, saveSettings, scheduleLibraryRefresh, setImportProgress, state,
} from './store'

initThemeFromStorage()

installHostBridge({
  onLibraryChanged: () => scheduleLibraryRefresh(250),
  onImportProgress: (p) => setImportProgress(p),
  onImportFinished: (r) => finishImport(r),
})

async function boot() {
  try {
    await loadSettings()
  } catch { /* 设置加载失败也继续启动 */ }
  if (!state.settings.appTheme) state.settings.appTheme = 'dark'
  // Ctrl+Shift+T 循环切换主题（快速预览 10 套配色）
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 't') {
      e.preventDefault()
      const cur = state.settings.appTheme
      const i = themeNames.indexOf(cur)
      const next = themeNames[(i + 1) % themeNames.length]
      void saveSettings({ appTheme: next } as any)
    }
  })
  createApp(App).use(router).mount('#app')
  notifyReady()
  loadFacets().catch(() => { })
  loadAppInfo().catch(() => { })
}

void boot()
