/* eslint-disable @next/next/no-img-element */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// 図を使う問題の画像（public/ 配下。GitHub Pages の basePath に対応）
export function QuestionImage({ src, className }: { src?: string; className?: string }) {
  if (!src) return null;
  return (
    <img
      src={`${basePath}${src}`}
      alt="問題の図"
      className={`mx-auto w-full max-w-md rounded-xl border border-neutral-200 bg-white ${className ?? ""}`}
    />
  );
}
