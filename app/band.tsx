/** Kasena-style wall motif: triangles, net and diamond, drawn as one tile. */
function Motif({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="168" height="56" patternUnits="userSpaceOnUse">
        <rect width="168" height="56" fill="#0d0c0b" />
        <path d="M0 56 28 0l28 56z" fill="#fff" /><path d="M14 56 28 28l14 28z" fill="#b92f15" />
        <path d="M56 0h56v56H56z" fill="#b92f15" />
        <path d="M84 4l24 24-24 24-24-24z" fill="#0d0c0b" /><path d="M84 16l12 12-12 12-12-12z" fill="#fff" />
        <path d="M112 0l28 56 28-56z" fill="#fff" /><path d="M126 0l14 28 14-28z" fill="#0d0c0b" />
      </pattern>
    </defs>
  );
}

/** The motif as a strip across the page. */
export function Band({ id }: { id: string }) {
  return <svg className="band" aria-hidden="true"><Motif id={id} /><rect className="band-move" x="-504" width="300%" height="56" fill={`url(#${id})`} /></svg>;
}

/** The motif as a painted wall, filling its box. */
export function Wall({ id }: { id: string }) {
  return <svg className="absolute inset-0 w-full h-full" viewBox="0 0 168 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><Motif id={id} /><rect width="168" height="210" fill={`url(#${id})`} /></svg>;
}
