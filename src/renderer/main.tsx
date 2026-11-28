import React from 'react'
import ReactDOM from 'react-dom/client'
import { App as AntApp, ConfigProvider, theme as antTheme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import enUS from 'antd/locale/en_US'
import jaJP from 'antd/locale/ja_JP'
import frFR from 'antd/locale/fr_FR'
import { initializeLanguage, useLanguage } from './i18n'
import { ThemeProvider, useTheme } from './theme'
import App from './App'
import { ReleaseUpdatesProvider } from './hooks/useReleaseUpdates'
import 'antd/dist/reset.css'
import './styles.css'

function LocalizedApp() {
  const { locale } = useLanguage()
  const { resolved } = useTheme()
  const dark = resolved === 'dark'
  return <ConfigProvider locale={{ 'zh-CN': zhCN, en: enUS, ja: jaJP, fr: frFR }[locale]} theme={{
    algorithm: dark ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
    token: {
      colorPrimary: dark ? '#3b82f6' : '#2563eb',
      colorInfo: dark ? '#3b82f6' : '#2563eb',
      colorBgBase: dark ? '#0f141d' : '#ffffff',
      colorBgContainer: dark ? '#1a2230' : '#ffffff',
      colorBgElevated: dark ? '#1f2939' : '#ffffff',
      colorText: dark ? '#f1f5f9' : '#1e293b',
      colorTextSecondary: dark ? '#94a3b8' : '#64748b',
      colorBorder: dark ? 'rgba(255,255,255,0.1)' : '#e2e8f0',
      colorBorderSecondary: dark ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
      borderRadius: 12,
      borderRadiusLG: 18,
      controlHeight: 36,
      fontFamily: 'Inter, "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif',
      fontSize: 14,
    },
    components: {
      Button: { primaryShadow: 'none', defaultShadow: 'none', fontWeight: 500, borderRadius: 999, borderRadiusSM: 999 },
      Input: { borderRadius: 999 },
      Select: { borderRadius: 999 },
      Table: {
        headerBg: 'transparent',
        headerColor: dark ? '#94a3b8' : '#64748b',
        headerSplitColor: 'transparent',
        rowHoverBg: dark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
        cellPaddingBlock: 12,
        cellPaddingInline: 12,
      },
      Menu: {
        itemBg: 'transparent',
        itemSelectedBg: dark ? '#1a2230' : '#ffffff',
        itemSelectedColor: dark ? '#60a5fa' : '#2563eb',
        itemColor: dark ? '#94a3b8' : '#475569',
        itemHeight: 42,
        itemBorderRadius: 12,
      },
      Tabs: { horizontalItemGutter: 8, inkBarColor: 'transparent', titleFontSize: 13 },
      Segmented: { trackBg: dark ? '#232d3f' : '#f1f5f9', itemSelectedBg: dark ? '#1a2230' : '#ffffff', itemSelectedColor: dark ? '#60a5fa' : '#2563eb', borderRadius: 999, borderRadiusSM: 999 },
      Drawer: { colorBgElevated: dark ? '#141a24' : '#f4f6fa' },
      Modal: { borderRadiusLG: 22 },
    },
  }}><AntApp><ReleaseUpdatesProvider><App /></ReleaseUpdatesProvider></AntApp></ConfigProvider>
}
void initializeLanguage().then(() => ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><ThemeProvider><LocalizedApp /></ThemeProvider></React.StrictMode>))
