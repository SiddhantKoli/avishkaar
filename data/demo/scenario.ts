import { assembleReport } from '@/lib/analysis/report';

export const demoText = `Instagram reel from Northstar Lantern Capital (fictional example): Guaranteed 30% monthly returns from our stock trading club. Zero risk. Only today: send your joining fee to my personal UPI ID. Use my referral code for priority access.`;
export function makeDemoReport() { return assembleReport(demoText, { demo: true }); }
