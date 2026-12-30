export type Bilingual = { ms: string; en: string };

export type ServiceItem = { ms: string; en: string };

export type ServiceCategory = {
  id: string;
  num: string;
  title: Bilingual;
  /** Short label for the sticky in-page navigation. */
  short: Bilingual;
  /** One line, used on the homepage index. */
  summary: Bilingual;
  /** Full paragraph, used on the Legal Services page. */
  intro: Bilingual;
  items: ServiceItem[];
};

/**
 * Service names are reproduced exactly as supplied by the firm.
 * No additional services have been introduced.
 */
export const SERVICES: ServiceCategory[] = [
  {
    id: 'perkahwinan',
    num: '01',
    title: { ms: 'Perkahwinan', en: 'Marriage' },
    short: { ms: 'Perkahwinan', en: 'Marriage' },
    summary: {
      ms: 'Akad nikah, wali, nasab dan pengesahan status perkahwinan.',
      en: 'Marriage contracts, guardianship, lineage and confirmation of marital status.',
    },
    intro: {
      ms: 'Perkara berkaitan perkahwinan melibatkan dokumen, saksi dan syarat yang perlu difahami dengan teliti. Sesi konsultasi membantu anda memahami kedudukan undang-undang bagi keadaan yang dihadapi sebelum sebarang langkah diambil, termasuk perkara yang berkaitan dengan wali, nasab dan pendaftaran perkahwinan.',
      en: 'Marriage matters involve documents, witnesses and conditions that need to be understood carefully. A consultation helps you understand the legal position of your situation before any step is taken, including matters relating to guardianship, lineage and the registration of a marriage.',
    },
    items: [
      { ms: 'Wali Hakim', en: 'Wali Hakim (marriage guardian appointed by authority)' },
      { ms: 'Penentuan Nasab', en: 'Determination of nasab (lineage)' },
      { ms: 'Pengesahan Nikah', en: 'Confirmation of marriage' },
      { ms: 'Poligami', en: 'Polygamy' },
    ],
  },
  {
    id: 'nafkah',
    num: '02',
    title: { ms: 'Nafkah', en: 'Maintenance' },
    short: { ms: 'Nafkah', en: 'Maintenance' },
    summary: {
      ms: 'Nafkah isteri, anak, anak angkat, ahli waris dan ibu bapa.',
      en: 'Maintenance for spouses, children, adopted children, heirs and parents.',
    },
    intro: {
      ms: 'Nafkah merupakan tanggungjawab yang ditetapkan oleh hukum Syarak ke atas pihak yang berkewajipan. Sesiapa yang ingin memahami kedudukan nafkah perlu meneliti fakta, keupayaan pihak yang bertanggungjawab serta keperluan sebenar penerima. Konsultasi membantu menjelaskan perkara ini dan dokumentasi yang berkaitan.',
      en: 'Maintenance is an obligation established under Syariah law on the party who is responsible for it. Understanding the position on maintenance requires examining the facts, the means of the responsible party and the actual needs of the recipient. A consultation helps clarify these points and the related documentation.',
    },
    items: [
      { ms: 'Nafkah Isteri', en: 'Maintenance of wife' },
      { ms: 'Nafkah Anak', en: 'Maintenance of children' },
      { ms: 'Nafkah Anak Angkat', en: 'Maintenance of adopted children' },
      { ms: 'Nafkah Ahli Waris', en: 'Maintenance of heirs' },
      { ms: 'Nafkah Ibu Bapa', en: 'Maintenance of parents' },
    ],
  },
  {
    id: 'hak-jagaan',
    num: '03',
    title: { ms: 'Hak Jagaan', en: 'Custody & Guardianship' },
    short: { ms: 'Hak Jagaan', en: 'Custody' },
    summary: {
      ms: 'Hadhanah, jagaan orang tidak berkeupayaan, interim dan ad-litem.',
      en: 'Hadhanah, guardianship of persons lacking capacity, interim and ad-litem.',
    },
    intro: {
      ms: 'Dalam perkara jagaan, kebajikan serta kepentingan seseorang yang berada di bawah jagaan menjadi pertimbangan utama. Konsultasi membantu menjelaskan pilihan yang tersedia, peranan setiap pihak dan maklumat yang perlu disediakan sebelum sesuatu permohonan difikirkan.',
      en: 'In custody matters, the welfare and interests of the person under care are the primary consideration. A consultation helps clarify the available options, the role of each party and the information that should be prepared before an application is contemplated.',
    },
    items: [
      { ms: 'Hak Jagaan Anak (Hadhanah)', en: 'Child custody (hadhanah)' },
      { ms: 'Hak Jagaan Orang Tidak Berkeupayaan', en: 'Guardianship of persons lacking capacity' },
      { ms: 'Interim', en: 'Interim orders' },
      { ms: 'Ad-Litem', en: 'Ad-litem representation' },
    ],
  },
  {
    id: 'perceraian',
    num: '04',
    title: { ms: 'Perceraian', en: 'Divorce' },
    short: { ms: 'Perceraian', en: 'Divorce' },
    summary: {
      ms: 'Hakam, fasakh, taklik, khul serta pengesahan lafaz cerai dan rujuk.',
      en: 'Hakam, fasakh, taklik, khul, and confirmation of divorce or reconciliation.',
    },
    intro: {
      ms: 'Setiap jalan perceraian mempunyai syarat dan prosedur yang berbeza. Memahami perbezaan antara hakam, fasakh, taklik dan khul membantu anda menimbang langkah dengan lebih jelas. Konsultasi juga merangkumi perkara pengesahan lafaz cerai dan pengesahan rujuk.',
      en: 'Each route to divorce carries different conditions and procedures. Understanding the distinction between hakam, fasakh, taklik and khul helps you weigh your options more clearly. Consultation also covers the confirmation of a pronouncement of divorce and the confirmation of reconciliation.',
    },
    items: [
      { ms: 'Hakam', en: 'Hakam (arbitration)' },
      { ms: 'Fasakh', en: 'Fasakh (judicial dissolution)' },
      { ms: 'Taklik', en: 'Taklik (conditional divorce)' },
      { ms: 'Khul', en: 'Khul (divorce by redemption)' },
      { ms: 'Pengesahan Lafaz Cerai', en: 'Confirmation of divorce pronouncement' },
      { ms: 'Pengesahan Rujuk', en: 'Confirmation of reconciliation' },
    ],
  },
  {
    id: 'harta',
    num: '05',
    title: { ms: 'Harta', en: 'Property & Estate' },
    short: { ms: 'Harta', en: 'Property' },
    summary: {
      ms: 'Faraid, hibah, wasiat, harta sepencarian, mutaah dan injunksi.',
      en: 'Faraid, hibah, wasiat, matrimonial property, mutaah and injunctions.',
    },
    intro: {
      ms: 'Perkara harta merangkumi pembahagian pusaka, pemberian semasa hidup dan tuntutan terhadap harta yang diperoleh bersama. Dokumen serta fakta setiap kes mempengaruhi pendekatan yang sesuai, dan tiada satu penyelesaian yang sama untuk semua keadaan.',
      en: 'Property matters cover the distribution of an estate, gifts made during one’s lifetime and claims over property acquired jointly. The documents and facts of each case shape the appropriate approach, and no single solution fits every situation.',
    },
    items: [
      { ms: 'Faraid', en: 'Faraid (Islamic inheritance)' },
      { ms: 'Hibah', en: 'Hibah (lifetime gift)' },
      { ms: 'Wasiat', en: 'Wasiat (will)' },
      { ms: 'Harta Sepencarian', en: 'Matrimonial property' },
      { ms: 'Mutaah', en: 'Mutaah (consolatory gift)' },
      { ms: 'Injunksi', en: 'Injunction' },
      { ms: 'Tegahan Pelupusan Harta', en: 'Restraint on disposal of property' },
    ],
  },
  {
    id: 'gantirugi',
    num: '06',
    title: { ms: 'Gantirugi', en: 'Compensation' },
    short: { ms: 'Gantirugi', en: 'Compensation' },
    summary: {
      ms: 'Gantirugi pertunangan dan hutang dalam perkahwinan.',
      en: 'Compensation relating to engagement and debts within a marriage.',
    },
    intro: {
      ms: 'Tuntutan berkaitan pertunangan dan hutang dalam perkahwinan bergantung kepada bukti dan keadaan setiap pihak. Konsultasi membantu menjelaskan kedudukan undang-undang serta dokumen yang lazimnya diperlukan untuk menilai sesuatu tuntutan.',
      en: 'Claims relating to engagement and debts within a marriage depend on the evidence and the circumstances of each party. A consultation helps clarify the legal position and the documents typically required to assess a claim.',
    },
    items: [
      { ms: 'Gantirugi Pertunangan', en: 'Compensation for breach of engagement' },
      { ms: 'Hutang Dalam Perkahwinan', en: 'Debts within a marriage' },
    ],
  },
  {
    id: 'mitigasi-jenayah',
    num: '07',
    title: { ms: 'Mitigasi Jenayah & Kesalahan Syariah', en: 'Syariah Criminal Mitigation' },
    short: { ms: 'Mitigasi Jenayah', en: 'Syariah Offences' },
    summary: {
      ms: 'Pandangan undang-undang berkaitan mitigasi jenayah dan kesalahan Syariah.',
      en: 'Legal views relating to mitigation in Syariah criminal and offence matters.',
    },
    intro: {
      ms: 'Perkara berkaitan jenayah dan kesalahan Syariah memerlukan penelitian terhadap fakta kes, dokumen serta peruntukan yang berkenaan. Sesi konsultasi menyediakan ruang untuk memahami kedudukan undang-undang dan langkah yang boleh dipertimbangkan, tertakluk kepada bidang kuasa mahkamah yang berkenaan.',
      en: 'Matters relating to Syariah criminal and offence provisions require careful examination of the facts, the documents and the applicable provisions. A consultation provides space to understand the legal position and the steps that may be considered, subject to the jurisdiction of the relevant court.',
    },
    items: [{ ms: 'Mitigasi Jenayah & Kesalahan Syariah', en: 'Mitigation in Syariah criminal and offence matters' }],
  },
  {
    id: 'status-agama',
    num: '08',
    title: { ms: 'Pengesahan Status Agama', en: 'Confirmation of Religious Status' },
    short: { ms: 'Status Agama', en: 'Religious Status' },
    summary: {
      ms: 'Pengesahan status agama dan perkara berkaitan dokumen pengenalan.',
      en: 'Confirmation of religious status and related identification matters.',
    },
    intro: {
      ms: 'Pengesahan status agama melibatkan dokumen, rekod pendaftaran dan fakta yang perlu disahkan oleh pihak berkuasa yang berkenaan. Konsultasi membantu menjelaskan keperluan dokumentasi dan urutan proses yang lazim sebelum permohonan dibuat.',
      en: 'Confirmation of religious status involves documents, registration records and facts that must be verified by the relevant authorities. A consultation helps clarify the documentation requirements and the usual sequence of steps before an application is made.',
    },
    items: [{ ms: 'Pengesahan Status Agama', en: 'Confirmation of religious status' }],
  },
];

/** Homepage index groups the last three categories under one heading, as supplied. */
export const SERVICE_GROUPS = [
  { key: 'perkahwinan', ids: ['perkahwinan'] },
  { key: 'nafkah', ids: ['nafkah'] },
  { key: 'hak-jagaan', ids: ['hak-jagaan'] },
  { key: 'perceraian', ids: ['perceraian'] },
  { key: 'harta', ids: ['harta'] },
  { key: 'lain', ids: ['gantirugi', 'mitigasi-jenayah', 'status-agama'] },
] as const;

export const OTHER_SERVICES = {
  id: 'perkhidmatan-lain',
  num: '06',
  title: { ms: 'Perkhidmatan Lain', en: 'Other Services' },
  summary: {
    ms: 'Gantirugi pertunangan, hutang dalam perkahwinan, mitigasi jenayah Syariah dan pengesahan status agama.',
    en: 'Engagement compensation, marital debts, Syariah criminal mitigation and confirmation of religious status.',
  },
  items: [
    { ms: 'Gantirugi Pertunangan', en: 'Compensation for breach of engagement' },
    { ms: 'Hutang Dalam Perkahwinan', en: 'Debts within a marriage' },
    { ms: 'Mitigasi Jenayah & Kesalahan Syariah', en: 'Mitigation in Syariah criminal and offence matters' },
    { ms: 'Pengesahan Status Agama', en: 'Confirmation of religious status' },
  ],
};

export function serviceBySlug(slug: string) {
  return SERVICES.find((s) => s.id === slug);
}
