import type { Metadata } from 'next'
import PageHeader from '@/components/sections/PageHeader'
import PubSection from '@/components/sections/PubSection'
import { type PublicationItemProps } from '@/components/primitives/PublicationItem'

export const metadata: Metadata = { title: 'Publications — ECCE' }

const engineeringEducationPubs: PublicationItemProps[] = [
  {
    id: 'cisneros-oneill-2027-asee-examiners',
    authors: 'Cisneros, E. and <strong>O\'Neill, D.P.</strong>',
    title: 'Engineering Faculty\'s Categories of Examiners and Accounts of Variability in PhD Qualifying Exams.',
    venue: '134th ASEE Annual Conference, Toronto [under review]',
    year: 2027,
  },
  {
    id: 'denzler-hao-manion-hisey-oneill-2027-ai-help-seeking',
    authors: 'Denzler, J., Hao, X., Manion, K., Hisey, C., and <strong>O\'Neill, D.P.</strong>',
    title: 'WIP: The Professor or \'Chat\'? How Biomedical Engineering Students Seek Academic Help When AI is Always Available.',
    venue: '134th ASEE Annual Conference, Toronto [under review]',
    year: 2027,
  },
  {
    id: 'oneill-mikhelson-2027-validity-conversational-assessment',
    authors: '<strong>O\'Neill, D.P.</strong> and Mikhelson, I.',
    title: 'Validity Evidence for an AI-Conducted Conversational Assessment: Bloom\'s-Aligned Questioning and SOLO-Based Evaluation Across Four Engineering Domains.',
    venue: '134th ASEE Annual Conference, Toronto [under review]',
    year: 2027,
  },
  {
    id: 'oneill-mikhelson-2027-blooms-distributions',
    authors: '<strong>O\'Neill, D.P.</strong> and Mikhelson, I.',
    title: 'A Comparison of Bloom\'s Taxonomy Distributions for an AI-Conducted Conversational Exam and a Written Exam on Fluid Mechanics.',
    venue: '134th ASEE Annual Conference, Toronto [under review]',
    year: 2027,
  },
  {
    id: 'mikhelson-oneill-2027-oral-defenses',
    authors: 'Mikhelson, I. and <strong>O\'Neill, D.P.</strong>',
    title: 'AI-Conducted Oral Defenses of AI-Permitted Projects.',
    venue: '134th ASEE Annual Conference, Toronto [under review]',
    year: 2027,
  },
  {
    id: 'tabora-manion-oneill-2026-perma-v',
    authors: 'Tabora, J., Manion, K., and <strong>O\'Neill, D.P.</strong>',
    title: 'Reliability of PERMA-V(N): A Qualitative Coding Framework for Capturing Well-being Dimensions in Engineering Doctoral Students.',
    link: 'https://doi.org/10.18260/1-2--60702',
    venue: '133rd ASEE Annual Conference, Charlotte NC',
    year: 2026,
  },
  {
    id: 'tabora-manion-oneill-2026-wellbeing-identity',
    authors: 'Tabora, J., Manion, K., and <strong>O\'Neill, D.P.</strong>',
    title: 'Similar on Paper, Different in Practice: Well-being and Identity Divergence During BME Doctoral Qualifying Examinations.',
    link: 'https://doi.org/10.18260/1-2--60519',
    venue: '133rd ASEE Annual Conference, Charlotte NC',
    year: 2026,
  },
  {
    id: 'manion-tabora-oneill-2026-interview-prompts',
    authors: 'Manion, K., Tabora, J., and <strong>O\'Neill, D.P.</strong>',
    title: 'Comparing Broad and Focused Interview Prompts for Biomedical Engineering Doctoral Students Discussing Well-being and Identity.',
    link: 'https://doi.org/10.18260/1-2--58975',
    venue: '133rd ASEE Annual Conference, Charlotte NC',
    year: 2026,
  },
  {
    id: 'cisneros-oneill-2025-asee',
    authors: 'Cisneros, E. and <strong>O\'Neill, D.P.</strong>',
    title: 'Comparing Implicit and Explicit Measurements of Engineering and Research Science Identities in Engineering Doctoral Students.',
    link: 'https://doi.org/10.18260/1-2--56123',
    venue: '132nd ASEE Annual Conference, Montreal',
    year: 2025,
  },
  {
    authors: '<strong>O\'Neill, D.P.</strong> and Lescott, C.',
    title: 'Work in Progress: Mapping Faculty Opinions of Student Skills Development in a Large-scale First-Year Design Program.',
    link: 'https://doi.org/10.18260/1-2--57430',
    venue: '132nd ASEE Annual Conference, Montreal',
    year: 2025,
  },
  {
    id: 'tabora-oneill-2025-asee-wip',
    authors: 'Tabora, J., and <strong>O\'Neill, D.P.</strong>',
    title: 'Work in Progress: Exploring Qualifying Exam Experiences in Engineering Doctoral Students using Well-Being Constructs.',
    link: 'https://doi.org/10.18260/1-2--57492',
    venue: '132nd ASEE Annual Conference, Montreal',
    year: 2025,
  },
  {
    id: 'manion-denzler-strong-oneill-2025-office-hours',
    authors: 'Manion, K., Denzler, J., Strong, T.M., and <strong>O\'Neill, D.P.</strong>',
    title: 'Post-Pandemic Motivations and Barriers for Office Hours Attendance in Biomedical Engineering.',
    link: 'https://doi.org/10.18260/1-2--57053',
    venue: '132nd ASEE Annual Conference, Montreal',
    year: 2025,
    award: 'ASEE BED (Biomedical Engineering Division) Best DEI Paper Award',
  },
  {
    id: 'oneill-2024-fie',
    authors: '<strong>O\'Neill, D.P.</strong>',
    title: 'Testing Aids and Their Impacts in Engineering Education: An Early Look at a Scoping Review.',
    link: 'https://doi.org/10.1109/fie61694.2024.10893291',
    venue: '2024 IEEE Frontiers in Education Conference (FIE), Washington DC',
    year: 2024,
  },
  {
    id: 'ankeny-oneill-gentry-eshun-2024-asee',
    authors: 'Ankeny, C.J., <strong>O\'Neill, D.P.</strong>, Gentry, K., Eshun, P.',
    title: 'Effectiveness of Inclusive, Reflective Teaching Practices on Problem Solving Proficiency.',
    link: 'https://doi.org/10.18260/1-2--47221',
    venue: '131st ASEE Annual Conference, Portland',
    year: 2024,
  },
  {
    id: 'schafer-oneill-2023-asee-wip',
    authors: 'Schafer, E.A. and <strong>O\'Neill, D.P.</strong>',
    title: 'Work-in-Progress: Improving Student–Instructor Relationships and Help-seeking through Office Hours.',
    link: 'https://doi.org/10.18260/1-2--44283',
    venue: '130th ASEE Annual Conference, Baltimore',
    year: 2023,
    award: 'Best of Works-in-Progress Finalist',
  },
  {
    id: 'ankeny-gentry-oneill-eshun-2023-asee-wip',
    authors: 'Ankeny, C.J., Gentry, K., <strong>O\'Neill, D.P.</strong>, Eshun, P.',
    title: 'Work-in-Progress: Can in-class peer reviews of written assignments improve problem solving and scientific writing in a standards-based, sophomore laboratory course?',
    link: 'https://doi.org/10.18260/1-2--44182',
    venue: '130th ASEE Annual Conference, Baltimore',
    year: 2023,
    award: 'Best of Works-in-Progress Finalist',
  },
  {
    id: 'ankeny-adkins-oneill-2022-asee',
    authors: 'Ankeny, C.J., Adkins, A., <strong>O\'Neill, D.P.</strong>',
    title: 'Impact of Two Reflective Practices in an Engineering Laboratory Course using Standards-based Grading.',
    link: 'https://doi.org/10.18260/1-2--40716',
    venue: '129th ASEE Annual Conference, Minneapolis',
    year: 2022,
  },
  {
    id: 'oneill-2021-bme-education',
    authors: '<strong>O\'Neill, D.P.</strong>',
    title: 'Redesign of a BME Lab Class to Maintain Hands-on Experimentation Despite Remote Learning Constraints.',
    link: 'https://doi.org/10.1007/s43683-020-00039-4',
    venue: 'Biomedical Engineering Education, 1: 229–235',
    year: 2021,
  },
  {
    id: 'adkins-ankeny-oneill-2021-asee',
    authors: 'Adkins, A., Ankeny, C.J., <strong>O\'Neill, D.P.</strong>',
    title: 'Work-in-progress: Effectiveness of different reflection approaches for improving mastery in an engineering laboratory course.',
    link: 'https://doi.org/10.18260/1-2--38079',
    venue: '128th ASEE Annual Conference, Online',
    year: 2021,
  },
  {
    id: 'ankeny-oneill-beckmann-2020-asee',
    authors: 'Ankeny, C.J., <strong>O\'Neill, D.P.</strong>, Beckmann, L.',
    title: 'Work-in-progress: Comparison of a standards-based assessment to a traditional, summative rubric in a biomedical engineering laboratory.',
    link: 'https://doi.org/10.18260/1-2--35529',
    venue: '127th ASEE Annual Conference, Online',
    year: 2020,
  },
  {
    id: 'oneill-ankeny-2019-asee',
    authors: '<strong>O\'Neill, D.P.</strong>, Ankeny, C.J.',
    title: 'Work in progress: Aligning and assessing learning objectives for a biomedical engineering course sequence using standards-based grading within a learning management system.',
    link: 'https://doi.org/10.18260/1-2--33591',
    venue: '126th ASEE Annual Conference, Tampa',
    year: 2019,
    award: 'Best of Works-in-Progress Finalist',
  },
]

const otherPubs: PublicationItemProps[] = [
  {
    authors: 'Curtis, M.K., McGing, J.J., Stubbs, B.J., Ball, V., Cochlin, L.E., <strong>O\'Neill, D.P.</strong>, Laustsen, C., Cole, M.A., Robbins, P.A., Tyler, D.J., and Miller, J.J.',
    title: 'Hyperpolarized ¹³C-MRS can quantify lactate production and oxidative PDH flux in murine skeletal muscle during exercise.',
    link: 'https://doi.org/10.1002/nbm.70020',
    venue: 'NMR in Biomedicine, 38(5):e70020',
    year: 2025,
  },
  {
    authors: 'Maldonado, C., Wang, G., Faruquee, S., Huff, G., Dean, J., Brown, K., Buchsbaum, W., Yadav, P., and <strong>O\'Neill, D.</strong>',
    title: 'A Novel Abdominal Phantom with Deformable Organs.',
    venue: 'American Association of Physicists in Medicine, Los Angeles',
    year: 2024,
  },
  {
    authors: 'Mountain, J.E., Santer, P., <strong>O\'Neill, D.P.</strong>, Smith, N.M.J., Ciaffoni, L., Couper, J.H., Ritchie, G.A.D., Hancock, G., Whiteley, J.P., and Robbins, P.A.',
    title: 'Potential for non-invasive assessment of lung inhomogeneity using highly precise, highly time-resolved, measurements of gas exchange.',
    link: 'https://doi.org/10.1152/japplphysiol.00745.2017',
    venue: 'Journal of Applied Physiology, 124(3): 615–631',
    year: 2018,
  },
  {
    authors: '<strong>O\'Neill, D.P.</strong> and Robbins, P.A.',
    title: 'A mechanistic physicochemical model of carbon dioxide transport in blood.',
    link: 'https://doi.org/10.1152/japplphysiol.00318.2016',
    venue: 'Journal of Applied Physiology, 122: 283–295',
    year: 2017,
  },
  {
    authors: 'Robbins, P.A., Mountain, J.E., <strong>O\'Neill, D.P.</strong>, Ciaffoni, L., Couper, J.H., Whiteley, J.P., Hancock, G., Ritchie, G.A.D.',
    title: 'Measuring lung inhomogeneity in early chronic lung disease.',
    link: 'https://doi.org/10.1183/13993003.congress-2016.pa2265',
    venue: 'European Respiratory Journal, 48: 615–631',
    year: 2016,
  },
  {
    authors: '<strong>O\'Neill, D.P.</strong>*, Ciaffoni, L.*, Couper, J., Ritchie, G.A.D., Hancock, G., and Robbins, P.A.',
    title: 'In-airway molecular flow sensing: A new technology for continuous, non-invasive monitoring of oxygen consumption in critical care. (*equal contribution)',
    link: 'https://doi.org/10.1126/sciadv.1600560',
    venue: 'Science Advances, 2(8): e1600560',
    year: 2016,
  },
  {
    authors: 'Nickol, A.H., Frise, M.C., Cheng, H.Y., et al., <strong>O\'Neill, D.P.</strong>, et al., Robbins, P.A.',
    title: 'A cross-sectional study of the prevalence and associations of iron deficiency in a cohort of patients with chronic obstructive pulmonary disease.',
    link: 'https://doi.org/10.1136/bmjopen-2015-007911',
    venue: 'BMJ Open, 5:e007911',
    year: 2015,
  },
  {
    authors: 'Kainz, B., Voglreiter, P., Sereinigg, M., Wiederstein-Grasser, I., Mayrhauser, U., Koestenbauer, S., Pollari, M., Khlebnikov, R., Seise, M., Alhonnoro, T., Hämé, Y., Seider, D., Flanagan, R., Bost, C., Muehl, J., <strong>O\'Neill, D.P.</strong>, Peng, T., Payne, S.J., Rueckert, D., Schmalstieg, D., Moche, M., Kolesnik, M., Stiegler, P., and Portugaller, H.',
    title: 'High-resolution contrast enhanced multi-phase hepatic computed tomography data from a porcine Radio-Frequency Ablation study.',
    link: 'https://doi.org/10.1109/isbi.2014.6867814',
    venue: '2014 IEEE 11th International Symposium on Biomedical Imaging (ISBI), Beijing, China, pp. 81–84',
    year: 2014,
  },
  {
    authors: 'Orlowski, P., <strong>O\'Neill, D.</strong>, Grau, G., Ventikos, Y., and Payne, S.',
    title: 'Modelling of the physiological response of the brain to ischaemic stroke.',
    link: 'https://doi.org/10.1098/rsfs.2012.0079',
    venue: 'Interface Focus, 3: 20120079',
    year: 2013,
  },
  {
    authors: '<strong>O\'Neill, D.P.</strong>, Peng, T., Stiegler, P., Mayrhauser, U., Koestenbauer, S., Tscheliessnigg, K. and Payne, S.J.',
    title: 'A three-state mathematical model of hyperthermic cell death.',
    link: 'https://doi.org/10.1007/s10439-010-0177-1',
    venue: 'Annals of Biomedical Engineering, 39: 570–579',
    year: 2011,
  },
  {
    authors: 'Payne, S.J., Flanagan, R., Pollari, M., Alhonnoro, T., Bost, C., <strong>O\'Neill, D.P.</strong>, Peng, T., and Stiegler, P.',
    title: 'Image-based multi-scale modelling and validation of radio-frequency ablation in liver tumours.',
    link: 'https://doi.org/10.1098/rsta.2011.0240',
    venue: 'Philosophical Transactions of the Royal Society A, 369: 4233–4254',
    year: 2011,
  },
  {
    authors: 'Peng, T., <strong>O\'Neill, D.P.</strong>, and Payne, S.J.',
    title: 'A two-equation coupled system for determination of liver tissue temperature during thermal ablation.',
    link: 'https://doi.org/10.1016/j.ijheatmasstransfer.2010.12.019',
    venue: 'International Journal of Heat and Mass Transfer, 54: 2100–2109',
    year: 2011,
  },
  {
    authors: '<strong>O\'Neill, D.P.</strong>, Peng, T., and Payne, S.J.',
    title: 'The Response of Hepatocyte Cell Volume to Hyperthermia and its Role in Oedema.',
    link: 'https://doi.org/10.1109/iembs.2011.6091069',
    venue: 'Proceedings of 33rd IEEE EMBS Conference, Boston, USA',
    year: 2011,
  },
  {
    authors: 'Peng, T., <strong>O\'Neill, D.P.</strong>, and Payne, S.J.',
    title: 'Mathematical Study of the Effects of Different Intrahepatic Cooling on Thermal Ablation Zones.',
    link: 'https://doi.org/10.1109/iembs.2011.6091693',
    venue: 'Proceedings of 33rd IEEE EMBS Conference, Boston, USA',
    year: 2011,
  },
  {
    authors: 'Payne, S.J., Peng, T., and <strong>O\'Neill, D.P.</strong>',
    title: 'Mathematical modelling of thermal ablation.',
    link: 'https://doi.org/10.1615/critrevbiomedeng.v38.i1.30',
    venue: 'Critical Reviews in Biomedical Engineering, 38: 21–30',
    year: 2010,
  },
  {
    authors: '<strong>O\'Neill, D.P.</strong>, Peng, T., and Payne, S.J.',
    title: 'Comparison of Two Mathematical Models for Hyperthermic Cell Death.',
    link: 'https://doi.org/10.1007/978-3-642-14515-5_191',
    venue: 'IFMBE Proceedings, Volume 31, 6th World Congress of Biomechanics (WCB 2010), Singapore, Part 2, pp. 748–751',
    year: 2010,
  },
  {
    authors: 'Peng, T., <strong>O\'Neill, D.P.</strong>, and Payne, S.J.',
    title: 'Mathematical Modeling of Directional Effects of Perfusion on Liver Tissue Temperature of Radio Frequency Ablation.',
    link: 'https://doi.org/10.1007/978-3-642-14515-5_189',
    venue: 'IFMBE Proceedings, Volume 31, 6th World Congress of Biomechanics (WCB 2010), Singapore, Part 2, pp. 740–743',
    year: 2010,
  },
  {
    authors: '<strong>O\'Neill, D.P.</strong>, Peng, T., and Payne, S.J.',
    title: 'A two-equation coupled system model for determination of liver tissue temperature during Radio Frequency Ablation.',
    link: 'https://doi.org/10.1109/iembs.2009.5332651',
    venue: 'Proceedings of 31st IEEE EMBS Conference, Minneapolis, USA',
    year: 2009,
  },
  {
    authors: 'Peng, T., <strong>O\'Neill, D.P.</strong>, and Payne, S.J.',
    title: '1-D steady state analysis of a two-equation coupled system for determination of tissue temperature in liver during Radio Frequency Ablation.',
    link: 'https://doi.org/10.1109/iembs.2009.5332813',
    venue: 'Proceedings of 31st IEEE EMBS Conference, Minneapolis, USA',
    year: 2009,
  },
]

export default function PublicationsPage() {
  return (
    <main>
      <PageHeader label="Our Work" title="Publications" />
      <section className="section">
        <div className="section-inner">
          <PubSection id="engineering-education" category="Engineering Education" publications={engineeringEducationPubs} />
          <PubSection category="Other" publications={otherPubs} />
        </div>
      </section>
    </main>
  )
}
