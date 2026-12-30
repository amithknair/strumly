import type { SVGProps } from 'react';
type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size: number): SVGProps<SVGSVGElement> => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' });

export const IconToday = ({ size = 26, ...p }: P) => (<svg {...base(size)} {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>);
export const IconLearn = ({ size = 26, ...p }: P) => (<svg {...base(size)} {...p}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5V5.5M8 7h8M8 10.5h8" /></svg>);
export const IconPractice = ({ size = 26, ...p }: P) => (<svg {...base(size)} {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /></svg>);
export const IconTools = ({ size = 26, ...p }: P) => (<svg {...base(size)} {...p}><path d="M9 3v7a3 3 0 0 0 6 0V3" /><path d="M12 13v8M9 21h6" /></svg>);
export const IconProfile = ({ size = 26, ...p }: P) => (<svg {...base(size)} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>);
export const IconChevron = ({ size = 14, ...p }: P) => (<svg {...base(size)} strokeWidth={2.4} {...p}><path d="M9 5l7 7-7 7" /></svg>);
export const IconBack = ({ size = 18, ...p }: P) => (<svg {...base(size)} strokeWidth={2.4} {...p}><path d="M15 5l-7 7 7 7" /></svg>);
export const IconCheck = ({ size = 16, ...p }: P) => (<svg {...base(size)} strokeWidth={2.6} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const IconLock = ({ size = 14, ...p }: P) => (<svg {...base(size)} {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>);
export const IconPlay = ({ size = 16, ...p }: P) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M7 4.5v15l12-7.5z" /></svg>);
export const IconStop = ({ size = 16, ...p }: P) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}><rect x="6" y="6" width="12" height="12" rx="2" /></svg>);
export const IconClose = ({ size = 16, ...p }: P) => (<svg {...base(size)} strokeWidth={2.4} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const IconFlame = ({ size = 16, ...p }: P) => (<svg {...base(size)} {...p}><path d="M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.5-2.5 1.5-3.5.2 1 .8 1.8 1.5 2 .2-2.8-.2-4.8 1-7z" /></svg>);
export const IconSpeaker = ({ size = 22, ...p }: P) => (<svg {...base(size)} {...p}><path d="M4 9v6h4l5 4V5L8 9z" /><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" /></svg>);
export const IconStar = ({ size = 16, ...p }: P) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg>);
