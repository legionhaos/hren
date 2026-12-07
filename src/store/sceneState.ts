export interface SceneState {
  scrollProgress: number;
  heroProgress: number;
  /** 0..1: 0->0.5 explodes/disassembles crystal; 0.5->1.0 reassembles */
  problemProgress: number;
  featuresProgress: number;
  /** 0..1: drives 4-step camera flythrough during horizontal scroll */
  howItWorksProgress: number;
  metricsProgress: number;
  /** 0..1: 0->0.45 explodes into particles; 0.45->1.0 converges into CTA button */
  ctaProgress: number;
  pointer: { x: number; y: number };
  ctaHovered: boolean;
  isMobile: boolean;
  ready: boolean;
}

export const sceneState: SceneState = {
  scrollProgress: 0,
  heroProgress: 0,
  problemProgress: 0,
  featuresProgress: 0,
  howItWorksProgress: 0,
  metricsProgress: 0,
  ctaProgress: 0,
  pointer: { x: 0, y: 0 },
  ctaHovered: false,
  isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  ready: false,
};
