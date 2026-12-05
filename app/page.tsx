import Link from "next/link";
import { ArrowRight, AudioLines, FilePenLine, Headphones } from "lucide-react";

const destinations = [
  { href: "/create", title: "ガイドを作成", text: "日本語のタイトルと手順を入力する", icon: FilePenLine },
  { href: "/guide/demo", title: "デモを聞く", text: "4つの言語で作業手順を確認する", icon: Headphones },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
      <section className="grid overflow-hidden rounded-[2rem] bg-pine text-white sm:grid-cols-[1fr_auto]">
        <div className="px-7 py-12 sm:px-12 sm:py-16">
          <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            作業手順を、<br />聞いてわかる<br className="sm:hidden" />ガイドに。
          </h1>
          <p className="mt-5 leading-relaxed text-mint">現場の手順を、読みやすく聞きやすい多言語ガイドに。</p>
        </div>
        <div className="hidden items-center pr-12 lg:flex" aria-hidden>
          <div className="grid size-44 place-items-center rounded-full border border-white/25 bg-white/10">
            <AudioLines size={76} strokeWidth={1.25} className="text-mint" />
          </div>
        </div>
      </section>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {destinations.map(({ href, title, text, icon: Icon }) => (
          <Link key={href} href={href} className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:border-pine">
            <span className="rounded-xl bg-mint p-3 text-pine"><Icon size={22} aria-hidden /></span>
            <span className="flex-1">
              <span className="block font-bold">{title}</span>
              <span className="mt-1 block text-sm text-muted">{text}</span>
            </span>
            <ArrowRight size={20} aria-hidden className="shrink-0 text-pine transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </main>
  );
}
