"use client";

/** Opens an X compose window with the post's title and the current page address */
export function ShareOnX({ title, className }: { title: string; className?: string }) {
  const share = () => {
    const url = new URL("https://x.com/intent/post");
    url.searchParams.set("text", title);
    url.searchParams.set("url", window.location.href.split("#")[0]);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };
  return (
    <button type="button" onClick={share} className={className}>
      Share on X
    </button>
  );
}
