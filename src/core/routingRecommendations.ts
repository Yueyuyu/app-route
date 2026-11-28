import { protectedProcessPath } from '../shared/protectedApplications.ts'
import type { Application, RouteMode } from '../shared/application.ts'

export interface RoutingRecommendation {
  mode: Extract<RouteMode, 'direct' | 'proxy'>
  label: '建议代理' | '建议直连'
  reason: string
}

interface RecommendationRule {
  mode: 'direct' | 'proxy'
  reason: string
  names: RegExp
  processes: string[]
}

const recommendationRules: RecommendationRule[] = [
  {
    mode: 'proxy',
    reason: '常见境外协作或 AI 开发应用，通常需要走代理出口。',
    names: /\b(telegram|discord|cursor|claude|chatgpt|slack|figma|notion|github desktop|spotify|steam)\b/i,
    processes: ['telegram.exe', 'discord.exe', 'cursor.exe', 'claude.exe', 'slack.exe', 'figma.exe', 'notion.exe', 'githubdesktop.exe', 'spotify.exe', 'steam.exe'],
  },
  {
    mode: 'direct',
    reason: '常见国内常用软件或下载工具，通常直连更稳定且省流量。',
    names: /微信|wechat|qq音乐|qqmusic|网易云音乐|cloudmusic|飞书|feishu|钉钉|dingtalk|哔哩哔哩|bilibili|迅雷|thunder|百度网盘|baidunetdisk|阿里云盘|adrive|汽水音乐|wps/i,
    processes: ['wechat.exe', 'weixin.exe', 'qq.exe', 'qqmusic.exe', 'cloudmusic.exe', 'feishu.exe', 'dingtalk.exe', 'bilibili.exe', 'thunder.exe', 'baidunetdisk.exe', 'adrive.exe', 'wps.exe'],
  },
]

/** 纯本地只读建议，绝不自动写入或改变网络设置。 */
export function recommendRoutingForApplication(app: Pick<Application, 'name' | 'processes' | 'mode' | 'path'>): RoutingRecommendation | undefined {
  if (app.mode !== 'rule' || protectedProcessPath(app.path ?? '') || app.processes.some(protectedProcessPath)) return undefined
  const lowerProcesses = app.processes.map(item => item.trim().toLowerCase())
  for (const rule of recommendationRules) {
    const matched = rule.names.test(app.name) || lowerProcesses.some(proc => rule.processes.includes(proc))
    if (matched) {
      return {
        mode: rule.mode,
        label: rule.mode === 'proxy' ? '建议代理' : '建议直连',
        reason: rule.reason,
      }
    }
  }
  return undefined
}
