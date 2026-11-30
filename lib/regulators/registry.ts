import type { Claims, Report } from '@/lib/schemas/report';

export const officialLinks = {
  sebi: { title: 'SEBI recognised intermediaries', url: 'https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognised=yes', purpose: 'Check intermediary names and registration numbers manually.' },
  rbiNbfc: { title: 'RBI registered NBFC list', url: 'https://rbi.org.in/Scripts/BS_NBFCList.aspx', purpose: 'Check the current NBFC and ARC lists manually.' },
  rbiForex: { title: 'RBI forex Alert List', url: 'https://rbi.org.in/Scripts/bs_viewcontent.aspx?Id=4235', purpose: 'Review RBI warnings about unauthorised forex platforms. Absence is not approval.' },
  sachet: { title: 'RBI Sachet portal', url: 'https://sachet.rbi.org.in/', purpose: 'Find regulator links and report concerns about unauthorised deposit taking.' },
  irdai: { title: 'IRDAI intermediary directory', url: 'https://old.irdai.gov.in/ADMINCMS/cms/frmGeneral_List.aspx?DF=ADV&mid=41', purpose: 'Browse IRDAI intermediary categories. This legacy directory may be dated; confirm current status with IRDAI.' },
  pfrda: { title: 'PFRDA registered retirement advisers', url: 'https://www.pfrda.org.in/en/web/pfrda/intermediaries/registered-intermediaries/retirement-advisors', purpose: 'Check the relevant PFRDA intermediary list manually.' },
  pfrdaPop: { title: 'PFRDA points of presence', url: 'https://pfrda.org.in/en/web/pfrda/list-of-pops', purpose: 'Check PFRDA points of presence manually.' },
  scores: { title: 'SEBI SCORES', url: 'https://scores.sebi.gov.in/', purpose: 'Learn how to file a complaint about a SEBI regulated entity.' },
  cybercrime: { title: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in/', purpose: 'Report suspected financial cybercrime.' },
} as const;

export function mapRegulator(text: string, claims: Claims): Report['regulatory'] {
  const haystack = `${text} ${claims.products.join(' ')} ${claims.platforms.join(' ')}`.toLowerCase();
  let regulator: Report['regulatory']['regulator'] = 'Not established';
  let links: Report['regulatory']['links'] = [];
  if (/insurance|policy premium|life cover|irdai/.test(haystack)) { regulator = 'IRDAI'; links = [officialLinks.irdai]; }
  else if (/pension|national pension|\bnps\b|pfrda/.test(haystack)) { regulator = 'PFRDA'; links = [officialLinks.pfrda, officialLinks.pfrdaPop]; }
  else if (/loan|lending|\bnbfc\b|bank deposit|forex|currency trading|\brbi\b/.test(haystack)) { regulator = 'RBI'; links = /forex|currency trading/.test(haystack) ? [officialLinks.rbiForex] : /deposit/.test(haystack) ? [officialLinks.rbiNbfc, officialLinks.sachet] : [officialLinks.rbiNbfc]; }
  else if (/stock|share|securities|mutual fund|investment advis|research analy|trading tip|\bsebi\b/.test(haystack)) { regulator = 'SEBI'; links = [officialLinks.sebi]; }
  const registrationNumber = claims.registrationNumbers[0] ?? null;
  const applicable = regulator !== 'Not established';
  return {
    regulator,
    entity: claims.entities[0] ?? null,
    registrationNumber,
    status: applicable ? 'Could not be verified' : 'Not applicable / not established as necessary',
    explanation: {
      text: applicable ? 'Could not be verified automatically. Check the named entity and any registration number in the official lookup. Registration does not mean the regulator endorses this post, product, or any promised return.' : 'A relevant regulator or need for registration is not established from this content.',
      label: 'AI interpretation',
    },
    links,
  };
}
