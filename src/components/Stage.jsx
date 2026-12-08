import { asset } from '../data/content.js';

/* Desktop stage: the avatar video. Its source is set by useStageVideo on wide screens only. */
export default function Stage({ videoRef, stageRef }) {
  return (
    <div className="stage" ref={stageRef} aria-hidden="true">
      <video
        ref={videoRef}
        className="stage-video"
        poster={asset('assets/img/avatar-poster.webp')}
        muted
        loop
        playsInline
        preload="none"
      />
    </div>
  );
}
