import type { Bilingual } from './services';

/* ------------------------------------------------------------------ *
 * Islamic estate planning
 * ------------------------------------------------------------------ */
export type EstateTopic = {
  id: string;
  numeral: string;
  title: Bilingual;
  short: Bilingual;
  long: Bilingual;
};

export const ESTATE_TOPICS: EstateTopic[] = [
  {
    id: 'faraid',
    numeral: 'I',
    title: { ms: 'Faraid', en: 'Faraid' },
    short: {
      ms: 'Penerangan berkaitan pembahagian harta pusaka menurut prinsip faraid dan hak waris yang berkaitan.',
      en: 'An explanation of estate distribution under the principles of faraid and the rights of the heirs concerned.',
    },
    long: {
      ms: 'Faraid merujuk kepada pembahagian harta pusaka menurut kadar yang ditetapkan dalam hukum Syarak. Perbincangan lazimnya melibatkan pengesahan waris, kedudukan setiap jenis harta dan dokumen berkaitan pusaka. Kefahaman awal mengenai perkara ini membantu keluarga melihat gambaran keseluruhan sebelum sebarang urusan pembahagian dijalankan.',
      en: 'Faraid refers to the distribution of an estate according to the shares established in Syariah law. Discussions typically involve verifying the heirs, the status of each type of asset and the documents relating to the estate. An early understanding helps a family see the overall picture before any distribution is carried out.',
    },
  },
  {
    id: 'hibah',
    numeral: 'II',
    title: { ms: 'Hibah', en: 'Hibah' },
    short: {
      ms: 'Penerangan berkaitan pemberian harta semasa hidup dan perkara yang perlu difahami dalam perancangan hibah.',
      en: 'An explanation of lifetime gifts and the matters that should be understood when planning a hibah.',
    },
    long: {
      ms: 'Hibah ialah pemberian harta yang dibuat semasa hidup. Dalam perancangan harta, hibah sering dibincangkan bersama wasiat dan faraid kerana setiap instrumen mempunyai kesan yang berbeza terhadap harta serta kedudukan waris. Perbincangan bertujuan memastikan anda memahami syarat, dokumentasi dan implikasi sebelum sesuatu keputusan dibuat.',
      en: 'Hibah is a gift of property made during one’s lifetime. In estate planning it is often discussed alongside wasiat and faraid, because each instrument affects the assets and the position of the heirs differently. The discussion is intended to ensure you understand the conditions, documentation and implications before a decision is made.',
    },
  },
  {
    id: 'wasiat',
    numeral: 'III',
    title: { ms: 'Wasiat', en: 'Wasiat' },
    short: {
      ms: 'Penerangan berkaitan penyediaan wasiat dan dokumentasi perancangan harta.',
      en: 'An explanation of preparing a wasiat and documenting an estate plan.',
    },
    long: {
      ms: 'Wasiat ialah arahan berkaitan harta yang dibuat oleh seseorang untuk dilaksanakan selepas kematiannya, tertakluk kepada syarat dan had yang ditetapkan. Penyediaan wasiat memerlukan penelitian terhadap harta, penerima dan dokumentasi sokongan. Sesi konsultasi membantu menjelaskan perkara yang perlu dipertimbangkan sebelum dokumen disediakan.',
      en: 'A wasiat is an instruction concerning property, made by a person to be carried out after their death, subject to the conditions and limits prescribed. Preparing one requires careful consideration of the assets, the beneficiaries and the supporting documentation. A consultation helps clarify what should be considered before the document is prepared.',
    },
  },
  {
    id: 'harta-sepencarian',
    numeral: 'IV',
    title: { ms: 'Harta Sepencarian', en: 'Matrimonial Property' },
    short: {
      ms: 'Penerangan berkaitan tuntutan dan hak terhadap harta sepencarian.',
      en: 'An explanation of claims and rights in relation to matrimonial property.',
    },
    long: {
      ms: 'Harta sepencarian merujuk kepada harta yang diperoleh bersama semasa perkahwinan. Tuntutan berkaitan harta sepencarian bergantung kepada fakta, bentuk sumbangan dan bukti yang boleh dikemukakan. Konsultasi membantu menjelaskan bagaimana perkara ini lazimnya dinilai dan dokumen yang perlu disediakan.',
      en: 'Matrimonial property refers to assets acquired jointly during a marriage. A claim depends on the facts, the nature of each party’s contribution and the evidence that can be produced. A consultation helps explain how such matters are usually assessed and which documents should be prepared.',
    },
  },
  {
    id: 'mutaah',
    numeral: 'V',
    title: { ms: 'Mutaah', en: 'Mutaah' },
    short: {
      ms: 'Penerangan berkaitan mutaah dalam konteks perceraian.',
      en: 'An explanation of mutaah in the context of divorce.',
    },
    long: {
      ms: 'Mutaah ialah pemberian yang berkaitan dengan perceraian dan lazimnya dibincangkan bersama perkara lain seperti nafkah dan hak jagaan. Kedudukan dan kadarnya bergantung kepada keadaan sesuatu kes. Konsultasi membantu anda memahami bagaimana perkara ini biasanya ditimbang sebelum sebarang permohonan difikirkan.',
      en: 'Mutaah is a gift connected to divorce and is usually discussed together with matters such as maintenance and custody. Its position and extent depend on the circumstances of the case. A consultation helps you understand how this is generally weighed before any application is contemplated.',
    },
  },
  {
    id: 'injunksi',
    numeral: 'VI',
    title: { ms: 'Injunksi', en: 'Injunction' },
    short: {
      ms: 'Penerangan berkaitan injunksi dalam perkara harta.',
      en: 'An explanation of injunctions in property matters.',
    },
    long: {
      ms: 'Injunksi ialah perintah mahkamah yang boleh mengehadkan sesuatu tindakan terhadap harta sementara sesuatu perkara sedang berjalan. Permohonan injunksi memerlukan alasan serta dokumen sokongan yang jelas. Konsultasi membantu menjelaskan bila dan bagaimana perkara ini lazimnya dipertimbangkan.',
      en: 'An injunction is a court order that may restrict certain dealings with property while a matter is ongoing. An application requires clear grounds and supporting documents. A consultation helps explain when and how this is usually considered.',
    },
  },
  {
    id: 'tegahan-pelupusan',
    numeral: 'VII',
    title: { ms: 'Tegahan Pelupusan Harta', en: 'Restraint on Disposal of Property' },
    short: {
      ms: 'Penerangan berkaitan tegahan pelupusan harta.',
      en: 'An explanation of restraints on the disposal of property.',
    },
    long: {
      ms: 'Tegahan pelupusan harta bertujuan menghalang pemindahan atau penjualan harta dalam keadaan tertentu supaya hak pihak yang berkaitan terus terpelihara. Perkara ini lazimnya dibincangkan bersama tuntutan harta yang lain dan bergantung sepenuhnya kepada fakta kes.',
      en: 'A restraint on disposal aims to prevent the transfer or sale of property in certain circumstances so that the rights of the parties concerned remain protected. It is usually discussed alongside other property claims and depends entirely on the facts of the case.',
    },
  },
];

/* ------------------------------------------------------------------ *
 * Consultation coverage
 * ------------------------------------------------------------------ */
export const COVERAGE = [
  { ms: 'Perak', en: 'Perak' },
  { ms: 'Selangor', en: 'Selangor' },
  { ms: 'Putrajaya', en: 'Putrajaya' },
  { ms: 'Kuala Lumpur', en: 'Kuala Lumpur' },
  { ms: 'Labuan', en: 'Labuan' },
  { ms: 'Negeri Sembilan', en: 'Negeri Sembilan' },
  { ms: 'Sabah', en: 'Sabah' },
];

export const COVERAGE_NOTE = {
  ms: 'Skop perkhidmatan dan urusan konsultasi tertakluk kepada bidang kuasa serta kelayakan amalan yang berkenaan.',
  en: 'The scope of services and consultation arrangements are subject to the applicable jurisdiction and practising qualifications.',
};

/* ------------------------------------------------------------------ *
 * Consultation process
 * ------------------------------------------------------------------ */
export const PROCESS_STEPS = [
  {
    num: '01',
    title: { ms: 'Hantar Pertanyaan Anda', en: 'Submit Your Enquiry' },
    body: {
      ms: 'Lengkapkan borang konsultasi rasmi dengan maklumat yang diperlukan.',
      en: 'Complete the official consultation form with the required information.',
    },
  },
  {
    num: '02',
    title: { ms: 'Nyatakan Isu Guaman Anda', en: 'Provide Your Legal Issue' },
    body: {
      ms: 'Nyatakan isu utama dan perkara berkaitan yang memerlukan perhatian.',
      en: 'State the main issue and the related matters that require attention.',
    },
  },
  {
    num: '03',
    title: { ms: 'Fi Konsultasi', en: 'Consultation Fee' },
    body: {
      ms: 'Ikuti maklumat bayaran fi konsultasi yang disediakan melalui proses permohonan.',
      en: 'Follow the consultation fee information provided through the application process.',
    },
  },
  {
    num: '04',
    title: { ms: 'Pengaturan Konsultasi', en: 'Consultation Arrangement' },
    body: {
      ms: 'Selepas borang dilengkapkan dan fi dijelaskan, pihak firma akan menghubungi anda untuk maklumat lanjut serta penetapan sesi konsultasi.',
      en: 'Once the form is completed and the fee is settled, the firm will contact you for further information and to arrange the consultation session.',
    },
  },
];

/* ------------------------------------------------------------------ *
 * Why consult with us — positioning statements only, no claims.
 * ------------------------------------------------------------------ */
export const WHY_POINTS = [
  {
    num: '01',
    title: { ms: 'Khidmat Nasihat Guaman Syarie', en: 'Syariah Legal Consultation' },
    body: {
      ms: 'Konsultasi berfokuskan perkara berkaitan hal ehwal orang Islam dan undang-undang keluarga Syariah.',
      en: 'Consultation focused on matters concerning Muslims and Syariah family law.',
    },
  },
  {
    num: '02',
    title: { ms: 'Pendekatan Konsultasi Berfokuskan Pelanggan', en: 'A Client-Focused Approach' },
    body: {
      ms: 'Sesi konsultasi disusun untuk memahami keadaan anda terlebih dahulu sebelum pandangan undang-undang dikemukakan.',
      en: 'Sessions are structured to understand your circumstances first, before any legal view is put forward.',
    },
  },
  {
    num: '03',
    title: { ms: 'Penerangan Isu Undang-Undang Secara Jelas', en: 'Clear Explanation of Legal Issues' },
    body: {
      ms: 'Kami berusaha menerangkan istilah dan prosedur dengan bahasa yang mudah difahami.',
      en: 'We aim to explain terms and procedures in language that is easy to follow.',
    },
  },
  {
    num: '04',
    title: { ms: 'Pandangan Undang-Undang Secara Dokumentasi', en: 'Documented Legal Views' },
    body: {
      ms: 'Pandangan undang-undang disediakan dalam bentuk dokumentasi bertulis untuk rujukan anda.',
      en: 'Legal views are provided in written documentation for your reference.',
    },
  },
  {
    num: '05',
    title: { ms: 'Fokus Kepada Isu Kekeluargaan dan Perancangan Harta', en: 'Focus on Family Matters and Estate Planning' },
    body: {
      ms: 'Tumpuan kami ialah isu kekeluargaan Islam serta perancangan harta dan pusaka.',
      en: 'Our focus is Islamic family matters together with estate and inheritance planning.',
    },
  },
];

/* ------------------------------------------------------------------ *
 * Standard wording used across the site.
 * ------------------------------------------------------------------ */
export const DISCLAIMER = {
  ms: 'Maklumat di laman web ini disediakan untuk tujuan informasi umum dan bukan merupakan nasihat guaman khusus. Nasihat berkaitan sesuatu kes adalah tertakluk kepada fakta, dokumen dan keadaan kes serta konsultasi bersama pihak firma.',
  en: 'The information on this website is provided for general information only and does not constitute specific legal advice. Advice on any particular case is subject to the facts, documents and circumstances of that case and to a consultation with the firm.',
};

export const ESTATE_CAUTION = {
  ms: 'Kandungan ini bersifat penerangan umum. Ia bukan keputusan, fatwa atau nasihat guaman bagi sesuatu kes, dan tidak menggantikan konsultasi berdasarkan fakta serta dokumen anda.',
  en: 'This content is general explanation only. It is not a ruling, a fatwa or legal advice for any particular case, and it does not replace a consultation based on your facts and documents.',
};
