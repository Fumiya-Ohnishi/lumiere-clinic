import type { Doctor } from './types'

export const doctors: Doctor[] = [
  {
    id: 'sakurai',
    name: '桜井 美玲',
    nameEn: 'MIREI SAKURAI, M.D.',
    title: '院長 / 美容外科・美容皮膚科専門医',
    specialties: ['HIFU・フェイスリフト', '注射・注入治療', 'アンチエイジング'],
    career: [
      '慶應義塾大学医学部卒業',
      '東京大学附属病院 形成外科研修',
      '米国美容外科学会 正会員（ASAPS）',
      '2018年 LUMIÈRE CLINIC 開院',
    ],
    message:
      '美容医療は技術だけでなく、患者様との対話から生まれる芸術だと信じています。あなたの内側にある美しさを引き出すために、一人ひとりと丁寧に向き合います。',
  },
  {
    id: 'hayashi',
    name: '林 蒼太',
    nameEn: 'SOTA HAYASHI, M.D.',
    title: '副院長 / 皮膚科・美容皮膚科専門医',
    specialties: ['レーザー・光治療', 'スキンケア治療', 'アトピー・ニキビ治療'],
    career: [
      '東京医科大学卒業',
      '虎ノ門病院 皮膚科研修',
      '日本皮膚科学会 認定専門医',
      '2020年 LUMIÈRE CLINIC 入職',
    ],
    message:
      '皮膚科学の深い知識と最新のレーザー技術を組み合わせ、肌トラブルから美白・エイジングケアまで幅広く対応します。科学的根拠に基づいた治療を提供します。',
  },
]
