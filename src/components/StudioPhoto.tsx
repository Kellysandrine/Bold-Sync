export default function StudioPhoto() {
  return (
    <figure className="studio-visual studio-photo">
      <img
        src="/images/boldsync-studio-team-1200.webp"
        srcSet="/images/boldsync-studio-team-720.webp 720w, /images/boldsync-studio-team-1200.webp 1200w"
        sizes="(max-width: 1020px) calc(100vw - 32px), (max-width: 1392px) 47vw, 635px"
        width={1200}
        height={800}
        alt="Illustrative studio scene of four colleagues in white and black BoldSync polos reviewing designs together"
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}
