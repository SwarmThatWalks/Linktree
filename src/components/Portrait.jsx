import { asset } from '../data/content.js';

/* Phones and tablets: a still of the avatar instead of the 11 MB video */
export default function Portrait({ portraitRef }) {
  return (
    <figure className="portrait rise" ref={portraitRef} style={{ '--d': 1 }} aria-hidden="true">
      <img
        src={asset('assets/img/avatar-square.webp')}
        alt=""
        width="800"
        height="800"
        decoding="async"
        fetchPriority="high"
      />
    </figure>
  );
}
