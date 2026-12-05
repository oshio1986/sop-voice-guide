"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, AudioLines } from "lucide-react";

export default function CreatePage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const fieldClass = "w-full rounded-xl border border-line bg-paper px-4 py-3 placeholder:text-muted";

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-8 sm:py-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-pine hover:underline">
        <ArrowLeft size={16} aria-hidden /> トップへ
      </Link>
      <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">ガイドを作成</h1>
      <p className="mt-3 text-muted">ガイドにしたい作業手順を日本語で入力してください。</p>
      <form onSubmit={handleSubmit} className="mt-7 grid gap-6 rounded-3xl border border-line bg-white p-5 sm:p-8">
        <div>
          <label htmlFor="title" className="mb-2 block font-semibold">タイトル</label>
          <input id="title" className={fieldClass} required placeholder="例：作業開始前の安全確認" value={title}
            onChange={(event) => { setTitle(event.target.value); setSubmitted(false); }} />
        </div>
        <div>
          <label htmlFor="body" className="mb-2 block font-semibold">本文（日本語）</label>
          <textarea id="body" className={fieldClass + " resize-y leading-relaxed"} required rows={7}
            placeholder="例：作業を始める前に、保護具を着用してください。" value={body}
            onChange={(event) => { setBody(event.target.value); setSubmitted(false); }} />
        </div>
        <button type="submit" disabled={!title.trim() || !body.trim()}
          className="flex min-h-13 items-center justify-center gap-2 rounded-xl bg-pine px-5 font-bold text-white hover:bg-ink disabled:cursor-not-allowed disabled:bg-mint disabled:text-muted">
          <AudioLines size={20} aria-hidden /> 多言語音声を生成
        </button>
        <div role="status" hidden={!submitted} className="rounded-xl bg-mint px-4 py-3 text-sm text-pine">
          モックで入力内容を確認しました。<Link href="/guide/demo" className="font-bold underline">再生画面のデモを見る</Link>
        </div>
      </form>
    </main>
  );
}
