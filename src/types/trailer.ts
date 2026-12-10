export interface ProgramTrailerConfig {
  eyebrow: string;
  title: string;
  videoSrc: string | null;
  posterSrc: string | null;
  autoPlay: boolean;
  muted: boolean;
  loop: boolean;
}

export interface ProgramTrailerProps {
  eyebrow?: string;
  title: string;
  videoSrc?: string | null;
  posterSrc?: string | null;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
}
