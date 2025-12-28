
export type Screen = 'onboarding' | 'home' | 'details' | 'booking' | 'confirmation' | 'profile' | 'tracking' | 'tickets' | 'rewards';

export interface Route {
  id: string;
  name: string;
  type: 'hyper' | 'drone' | 'shuttle';
  price: string;
  time: string;
  color: string;
}

export interface OnboardingSlide {
  title: string;
  description: string;
  model: 'vehicle' | 'globe' | 'path';
}
