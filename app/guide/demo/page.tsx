"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ClipboardList, Play, Square } from "lucide-react";

const translations = [
  {
    lang: "ja", label: "日本語", title: "作業開始前の安全確認",
    steps: ["指定された保護具を着用します。ヘルメットと手袋が正しく装着されていることを確認してください。", "作業台の周りを片付け、通路に工具や資材が置かれていないことを確認してください。", "異常を見つけた場合は作業を始めず、責任者に報告してください。"],
    play: "音声を再生", stop: "再生を停止", idle: "音声再生のモック", playing: "再生中（モック）",
  },
  {
    lang: "en", label: "EN", title: "Pre-work safety check",
    steps: ["Put on the required protective equipment. Check that your helmet and gloves fit properly.", "Clear the area around the workbench and check that the walkways are free of tools and materials.", "If you notice anything unusual, report it to your supervisor before starting work."],
    play: "Play audio", stop: "Stop playback", idle: "Audio playback demo", playing: "Playing (mock)",
  },
  {
    lang: "zh-Hans", label: "中文", title: "开工前安全检查",
    steps: ["请穿戴规定的防护装备，并确认安全帽和手套佩戴正确。", "清理工作台周围，确认通道内没有工具或材料。", "如发现异常，请先向负责人报告，再开始作业。"],
    play: "播放音频", stop: "停止播放", idle: "音频播放演示", playing: "播放中（模拟）",
  },
  {
    lang: "ko", label: "한국어", title: "작업 전 안전 점검",
    steps: ["지정된 보호구를 착용하세요. 안전모와 장갑을 올바르게 착용했는지 확인하세요.", "작업대 주변을 정리하고 통로에 공구나 자재가 없는지 확인하세요.", "이상이 있으면 작업을 시작하기 전에 책임자에게 보고하세요."],
    play: "음성 재생", stop: "재생 중지", idle: "음성 재생 데모", playing: "재생 중 (모의)",
  },
];

export default function DemoPage() {
  const [selected, setSelected] = useState(0);
  const [playing, setPlaying] = useState(false);
  const guide = translations[selected];

  function selectLanguage(index: number) {
    if (index === selected) return;
    setSelected(index);
    setPlaying(false);
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = translations.length;
    const nextIndex = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (nextIndex === undefined) return;

    event.preventDefault();
    selectLanguage(nextIndex);
    document.getElementById(`language-${translations[nextIndex].lang}`)?.focus();
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-7 sm:px-8 sm:py-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-pine hover:underline">
        <ArrowLeft size={16} aria-hidden /> トップへ
      </Link>
      <div role="tablist" aria-label="ガイドの言語" className="mt-5 grid grid-cols-4 gap-1 rounded-2xl border border-line bg-white p-1">
        {translations.map(({ lang, label }, index) => (
          <button key={lang} id={`language-${lang}`} type="button" role="tab" lang={lang}
            aria-selected={selected === index} aria-controls="guide-content" tabIndex={selected === index ? 0 : -1}
            onClick={() => selectLanguage(index)} onKeyDown={(event) => handleTabKey(event, index)}
            className="min-h-11 rounded-xl text-sm font-semibold text-muted hover:bg-paper aria-selected:bg-pine aria-selected:text-white">
            {label}
          </button>
        ))}
      </div>
      <section id="guide-content" role="tabpanel" aria-labelledby={`language-${guide.lang}`} lang={guide.lang}
        className="mt-4 rounded-3xl border border-line bg-white p-5 sm:p-8">
        <ClipboardList size={27} aria-hidden className="text-pine" />
        <h1 className="mt-3 text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{guide.title}</h1>
        <ol className="mt-5 divide-y divide-line">
          {guide.steps.map((step, index) => (
            <li key={step} className="flex gap-3 py-4 first:pt-0 last:pb-0">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mint text-sm font-bold text-pine" aria-hidden>{index + 1}</span>
              <p className="pt-0.5 leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl bg-paper p-3">
          <button type="button" onClick={() => setPlaying(!playing)}
            className="flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-pine px-4 font-bold text-white hover:bg-ink">
            {playing ? <Square size={19} fill="currentColor" aria-hidden /> : <Play size={22} fill="currentColor" aria-hidden />}
            {playing ? guide.stop : guide.play}
          </button>
          <p role="status" className="mt-2 text-center text-sm text-muted">{playing ? guide.playing : guide.idle}</p>
        </div>
      </section>
    </main>
  );
}
