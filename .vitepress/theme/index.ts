import DefaultTheme from 'vitepress/theme-without-fonts'
import type { Theme } from 'vitepress'
import WorldHome from './WorldHome.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('WorldHome', WorldHome)
  }
} satisfies Theme
