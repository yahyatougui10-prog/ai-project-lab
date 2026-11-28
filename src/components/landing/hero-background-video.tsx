interface HeroBackgroundVideoProps {
  src?: string;
  poster?: string;
}

export function HeroBackgroundVideo({
  src = "/videos/blue-sword-flower-field.mp4",
  poster = "/videos/blue-sword-flower-field-poster.jpg",
}: HeroBackgroundVideoProps) {
  return (
    <div className="home-hero-media pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="home-hero-parallax absolute -inset-5">
        <video
          className="home-hero-video absolute inset-0 size-full object-cover object-[center_45%]"
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>

      <div className="absolute inset-0 bg-[#050A12]/8" />
      <div className="hero-atmosphere" />
      <div className="home-ambient-light" />
      <div className="home-light-orb home-light-orb--one" />
      <div className="home-light-orb home-light-orb--two" />
      <div className="hero-particles" />
      <div className="hero-vignette" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050A12]/24 via-[#071426]/8 to-transparent md:bg-gradient-to-r md:from-[#050A12]/24 md:via-[#071426]/8 md:to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent to-transparent md:h-48" />
    </div>
  );
}
