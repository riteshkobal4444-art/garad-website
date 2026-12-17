import {
  calculateFinancialYear,
  formatFinancialYearLabel,
} from '../utils/financialYear';
import type { ActivityRecord } from './activities';

/**
 * 19 newly documented Garad Foundation activity reports integrated into the
 * existing Activities Archive without modifying the 15 prior archive records.
 *
 * Archival integrity rules applied across this batch:
 * - Dated entries use April–March Indian financial years (2025–2026 and 2026–2027).
 * - Undated entries use `year: 'unspecified'` and are never assigned invented dates.
 * - Unspecified venues/schools leave `cardLocation: ''` and are explicitly noted as
 *   unspecified rather than fabricated.
 * - Approximate beneficiary counts remain clearly qualified as approximate.
 * - Programme targets (e.g. Dharashiv flood-relief target of 500 families) are never
 *   presented as confirmed distribution counts.
 * - Authentic event photographs for these 19 reports are not yet present in the
 *   repository; every media slot uses `imagePath: null` so `ArchivalMediaFrame`
 *   renders a dignified archival placeholder ready for one-line photo replacement.
 */
export const NEW_ACTIVITIES_2025_2026: ActivityRecord[] = [
  // ---------------------------------------------------------------------------
  // 1. School Bag Distribution — Gorhegaon, Palghar (15 August 2025)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-16',
    slug: 'school-bag-distribution-gorhegaon-palghar',
    archiveNumber: 'GF-25-16',
    title: 'A School Bag, A Step Towards Learning',
    subtitle: 'Independence Day School Bag Distribution in Gorhegaon, Palghar',
    shortTitle: 'School Bag Distribution, Gorhegaon',
    year: calculateFinancialYear('15 August 2025'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('15 August 2025')),
    date: '15 August 2025',
    cardDate: '15 August 2025',
    location: 'Gorhegaon, Palghar, Maharashtra',
    cardLocation: 'Gorhegaon, Palghar',
    category: 'Education',
    cardDescription:
      'Donor-supported Independence Day distribution of school bags to 200 students in Gorhegaon, Palghar, addressing a need identified during library-related work in the village.',
    cardKeyStat: '200 Students Supported',
    cardStatIcon: 'graduation',
    introduction:
      'On 15 August 2025, Garad Foundation marked Independence Day in Gorhegaon, Palghar, by distributing durable school bags to 200 students. The requirement had been observed directly during earlier library-related engagement in the village, where many children attended school without proper bags to carry their books.',
    seoTitle: 'A School Bag, A Step Towards Learning (2025) — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s Independence Day donor-supported distribution of school bags to 200 students in Gorhegaon, Palghar on 15 August 2025.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Independence Day school bag distribution in Gorhegaon, Palghar',
      caption:
        'A School Bag, A Step Towards Learning — 200 students in Gorhegaon, Palghar received school bags on 15 August 2025.',
      dateRecorded: '15 August 2025',
      locationRecorded: 'Gorhegaon, Palghar, Maharashtra',
      visualMotif: 'education',
      placeholderLabel: 'Archival Photograph Pending · Gorhegaon',
      safeguardingNote:
        'Official event photographs for this 15 August 2025 activity are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for school bag distribution in Gorhegaon, Palghar',
      caption: 'Independence Day school bag distribution for 200 students in Gorhegaon, Palghar.',
      dateRecorded: '15 August 2025',
      locationRecorded: 'Gorhegaon, Palghar',
      visualMotif: 'education',
      placeholderLabel: 'Gorhegaon · 200 School Bags',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '15 August 2025',
        subtitle: 'Independence Day · FY 2025–2026',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Gorhegaon, Palghar',
        subtitle: 'Maharashtra',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Students Reached',
        title: '200 Students',
        subtitle: 'School bags distributed',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Focus Area',
        title: 'Education',
        subtitle: 'Donor-supported student aid',
        icon: 'book',
      },
    ],
    verifiedMetrics: [
      {
        value: '200',
        label: 'Students Supported',
        sublabel: 'Received durable school bags in Gorhegaon',
        accent: 'forest',
      },
      {
        value: '15 Aug 2025',
        label: 'Distribution Date',
        sublabel: 'Held on Independence Day',
        accent: 'terracotta',
      },
      {
        value: '100%',
        label: 'Donor-Supported',
        sublabel: 'Funded through supporter contributions',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Addressing a Practical Barrier Identified in the Community',
      paragraphs: [
        'While carrying out library-related engagement in Gorhegaon, Palghar, volunteers observed that many school-going children did not have proper bags to carry their textbooks and notebooks safely to school.',
        'For rural households managing tight daily budgets, even basic school accessories can represent a meaningful expense. Providing sturdy school bags directly relieved part of that household burden while giving students a renewed sense of pride and readiness for class.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Independence Day Distribution in Gorhegaon',
      paragraphs: [
        'With support from donors, Garad Foundation procured school bags and organised a dedicated distribution drive in Gorhegaon on 15 August 2025.',
        'A total of 200 students received school bags during the Independence Day programme, turning the occasion into a practical step towards stronger educational participation and everyday dignity for children in the village.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Supporting Daily Learning with Dignity',
    objectives: [
      {
        id: 'obj-1',
        title: 'Equip Students for School',
        description:
          'Provide 200 students in Gorhegaon with sturdy bags to carry textbooks and notebooks safely.',
        icon: 'graduation',
      },
      {
        id: 'obj-2',
        title: 'Ease Household Expense',
        description:
          'Reduce basic educational supply pressure on rural families through donor-supported assistance.',
        icon: 'heart',
      },
      {
        id: 'obj-3',
        title: 'Encourage Regular Attendance',
        description:
          'Foster enthusiasm and a sense of dignity as children travel to school each day.',
        icon: 'sparkles',
      },
    ],
    implementation: {
      fundingModel: 'Donor-supported educational assistance drive',
      deliveryModel: 'On-ground Independence Day distribution in Gorhegaon, Palghar',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        '200 school bags distributed to students in Gorhegaon, Palghar',
        'Need identified through ongoing library-related village engagement',
        'Completed on Independence Day, 15 August 2025, with donor support',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Practical Support Rooted in Ongoing Listening',
      paragraphs: [
        'This initiative grew directly out of being present in Gorhegaon for library work rather than designing assistance from a distance. Responding to an everyday need observed on the ground reaffirmed how small, practical interventions can strengthen children’s confidence in their schooling.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for school bag distribution in Gorhegaon on 15 August 2025',
        caption:
          'Independence Day School Bag Distribution (15 August 2025) — 200 students supported in Gorhegaon, Palghar.',
        dateRecorded: '15 August 2025',
        locationRecorded: 'Gorhegaon, Palghar, Maharashtra',
        visualMotif: 'education',
        placeholderLabel: 'Archival Slot · Gorhegaon Distribution',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 15 August 2025.',
      },
    ],
    relatedActivitySlugs: [
      'raincoat-distribution-kev-vikramgad',
      'dhaanyavitaran-phase-3',
      'mission-bharari-phase-1',
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Raincoat Distribution — Zilla Parishad Central School, Kev, Vikramgad (17 August 2025)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-17',
    slug: 'raincoat-distribution-kev-vikramgad',
    archiveNumber: 'GF-25-17',
    title: 'Making the Journey to School Easier',
    subtitle: 'Monsoon Raincoat Distribution at Zilla Parishad Central School, Kev',
    shortTitle: 'Raincoat Distribution, Kev',
    year: calculateFinancialYear('17 August 2025'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('17 August 2025')),
    date: '17 August 2025',
    cardDate: '17 August 2025',
    location: 'Zilla Parishad Central School, Kev, Vikramgad, Palghar, Maharashtra',
    cardLocation: 'Kev, Vikramgad, Palghar',
    category: 'Education',
    secondaryCategories: ['Community Welfare'],
    cardDescription:
      'Distribution of height-sized raincoats to 200 students at Zilla Parishad Central School, Kev, Vikramgad, helping children attend school safely during heavy monsoon rains.',
    cardKeyStat: '200 Raincoats Distributed',
    cardStatIcon: 'heart',
    introduction:
      'On 17 August 2025, Garad Foundation distributed raincoats to 200 students at Zilla Parishad Central School in Kev, Vikramgad, Palghar. Each raincoat was matched to students by height so children could walk to school comfortably and stay protected during heavy monsoon rainfall.',
    seoTitle: 'Making the Journey to School Easier (2025) — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s distribution of 200 height-sized raincoats to students at Zilla Parishad Central School, Kev, Vikramgad on 17 August 2025.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for raincoat distribution at Zilla Parishad Central School, Kev, Vikramgad',
      caption:
        'Making the Journey to School Easier — 200 students at Zilla Parishad Central School, Kev received height-sized raincoats on 17 August 2025.',
      dateRecorded: '17 August 2025',
      locationRecorded: 'Zilla Parishad Central School, Kev, Vikramgad, Palghar',
      visualMotif: 'education',
      placeholderLabel: 'Archival Photograph Pending · Kev, Vikramgad',
      safeguardingNote:
        'Official event photographs for this 17 August 2025 activity are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for raincoat distribution in Kev, Vikramgad',
      caption: 'Monsoon raincoat distribution for 200 students in Kev, Vikramgad.',
      dateRecorded: '17 August 2025',
      locationRecorded: 'Kev, Vikramgad, Palghar',
      visualMotif: 'education',
      placeholderLabel: 'Vikramgad · 200 Raincoats',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '17 August 2025',
        subtitle: 'Monsoon Season · FY 2025–2026',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Venue',
        title: 'ZP Central School, Kev',
        subtitle: 'Vikramgad, Palghar',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Students Reached',
        title: '200 Students',
        subtitle: 'Raincoats sized by height',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Focus Area',
        title: 'Education',
        subtitle: 'Monsoon attendance support',
        icon: 'heart',
      },
    ],
    verifiedMetrics: [
      {
        value: '200',
        label: 'Students Equipped',
        sublabel: 'Received height-matched raincoats',
        accent: 'forest',
      },
      {
        value: '1',
        label: 'School Covered',
        sublabel: 'Zilla Parishad Central School, Kev',
        accent: 'terracotta',
      },
      {
        value: 'By Height',
        label: 'Sizing Approach',
        sublabel: 'Ensured practical fit for every age group',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Keeping Monsoon Rains from Interrupting Learning',
      paragraphs: [
        'Vikramgad and the surrounding rural belt of Palghar experience intense monsoon rainfall, making the daily walk to school difficult for children without proper rain protection.',
        'Getting drenched on the way to class often leads to missed school days, damaged books, and seasonal illness. Providing properly fitted raincoats directly addresses this seasonal barrier to uninterrupted education.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Height-Matched Raincoat Distribution at Kev',
      paragraphs: [
        'On 17 August 2025, Garad Foundation visited Zilla Parishad Central School in Kev, Vikramgad, to distribute raincoats to 200 students.',
        'Rather than handing out uniform sizes, raincoats were matched to students according to height so younger and older children alike could wear them comfortably throughout the monsoon season.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Protecting Health and Classroom Continuity',
    objectives: [
      {
        id: 'obj-1',
        title: 'Protect Students During Monsoon',
        description:
          'Shield 200 rural school children from heavy rain during their daily commute to school.',
        icon: 'shield',
      },
      {
        id: 'obj-2',
        title: 'Ensure Practical Fit',
        description:
          'Distribute raincoats sized by student height so every child can use them comfortably.',
        icon: 'check',
      },
      {
        id: 'obj-3',
        title: 'Sustain School Attendance',
        description:
          'Reduce weather-related absenteeism and seasonal health disruptions during peak monsoon months.',
        icon: 'graduation',
      },
    ],
    implementation: {
      deliveryModel:
        'School-based distribution with height-matched sizing at Zilla Parishad Central School, Kev',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        '200 raincoats distributed to students at Zilla Parishad Central School, Kev',
        'Individual height-based sizing applied across participating age groups',
        'Delivered during the active monsoon season on 17 August 2025',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Attention to Fit Makes Support Truly Usable',
      paragraphs: [
        'Taking care to size raincoats according to each student’s height ensured the support was immediately practical rather than merely symbolic. Simple monsoon preparedness helps children stay healthy, dry, and consistent in attending school.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for raincoat distribution at Zilla Parishad Central School, Kev',
        caption:
          'Raincoat Distribution at Zilla Parishad Central School, Kev (17 August 2025) — 200 students fitted with raincoats.',
        dateRecorded: '17 August 2025',
        locationRecorded: 'Kev, Vikramgad, Palghar',
        visualMotif: 'education',
        placeholderLabel: 'Archival Slot · Kev Monsoon Drive',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 17 August 2025.',
      },
    ],
    relatedActivitySlugs: [
      'school-bag-distribution-gorhegaon-palghar',
      'sandals-for-children',
      'project-savitri',
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Eco-Friendly Ganpati Making Workshop — Jambli Naka, Thane West (24 August 2025)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-18',
    slug: 'eco-friendly-ganpati-making-workshop-2025',
    archiveNumber: 'GF-25-18',
    title: 'Shaping Bappa with Our Own Hands',
    subtitle: 'Free Eco-Friendly Shadu Clay Ganpati Making Workshop in Thane West',
    shortTitle: 'Shadu Clay Ganpati Workshop 2025',
    year: calculateFinancialYear('24 August 2025'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('24 August 2025')),
    date: '24 August 2025 (11:00 AM – 2:00 PM)',
    cardDate: '24 August 2025',
    location: 'Babu Genu Bhavan, Jambli Naka, Thane West, Maharashtra',
    cardLocation: 'Thane West, Maharashtra',
    category: 'Environment',
    secondaryCategories: ['Language & Culture'],
    cardDescription:
      'Free hands-on Shadu clay Ganpati-making workshop at Babu Genu Bhavan, Thane West, encouraging environmentally responsible Ganeshotsav celebrations with community participation.',
    cardKeyStat: 'Free Shadu Clay Workshop',
    cardStatIcon: 'leaf',
    introduction:
      'On 24 August 2025, from 11:00 AM to 2:00 PM, Garad Foundation hosted a free eco-friendly Shadu clay Ganpati-making workshop at Babu Genu Bhavan, Jambli Naka, Thane West. Participants learned to sculpt natural clay idols by hand, combining festive devotion with environmental care.',
    seoTitle: 'Shaping Bappa with Our Own Hands (2025) — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s free eco-friendly Shadu clay Ganpati-making workshop at Babu Genu Bhavan, Jambli Naka, Thane West on 24 August 2025.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for eco-friendly Shadu clay Ganpati-making workshop in Thane West',
      caption:
        'Shaping Bappa with Our Own Hands — Free Shadu clay Ganpati-making workshop at Babu Genu Bhavan, Jambli Naka, Thane West on 24 August 2025.',
      dateRecorded: '24 August 2025',
      locationRecorded: 'Babu Genu Bhavan, Jambli Naka, Thane West',
      visualMotif: 'environment',
      placeholderLabel: 'Archival Photograph Pending · Thane West',
      safeguardingNote:
        'Official event photographs for this 24 August 2025 workshop are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Shadu clay Ganpati-making workshop',
      caption: 'Free eco-friendly Shadu clay Ganpati-making workshop in Thane West.',
      dateRecorded: '24 August 2025',
      locationRecorded: 'Thane West, Maharashtra',
      visualMotif: 'environment',
      placeholderLabel: 'Thane West · Shadu Clay Workshop',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date & Time',
        title: '24 August 2025',
        subtitle: '11:00 AM – 2:00 PM · FY 2025–2026',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Venue',
        title: 'Babu Genu Bhavan',
        subtitle: 'Jambli Naka, Thane West',
        icon: 'map-pin',
      },
      {
        id: 'meta-format',
        eyebrow: 'Access Model',
        title: 'Free Workshop',
        subtitle: 'Open community participation',
        icon: 'heart',
      },
      {
        id: 'meta-category',
        eyebrow: 'Focus Area',
        title: 'Environment',
        subtitle: 'Natural Shadu clay crafting',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '3 Hours',
        label: 'Hands-On Session',
        sublabel: '11:00 AM to 2:00 PM at Babu Genu Bhavan',
        accent: 'forest',
      },
      {
        value: 'Free',
        label: 'Participation Fee',
        sublabel: 'Open to community members without charge',
        accent: 'terracotta',
      },
      {
        value: 'Shadu Clay',
        label: 'Eco-Friendly Medium',
        sublabel: 'Natural biodegradable clay for responsible immersion',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Bringing Environmental Responsibility into Festival Traditions',
      paragraphs: [
        'Conventional non-biodegradable idols and synthetic paints place heavy ecological stress on local lakes, rivers, and coastal waters during Ganeshotsav immersions.',
        'By offering a free, accessible workshop using natural Shadu clay, Garad Foundation encouraged citizens to experience the joy of crafting their own eco-friendly idols while making sustainable celebration a practical personal choice.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Guided Hands-On Sculpting with Natural Shadu Clay',
      paragraphs: [
        'Held over three hours at Babu Genu Bhavan in Jambli Naka, Thane West, the workshop guided participants step by step through preparing natural Shadu clay and shaping their own Ganpati idols.',
        'The open, welcoming setting enabled first-time learners and experienced enthusiasts alike to engage creatively with tradition while adopting an environmentally gentle alternative for the festive season.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Uniting Creativity, Devotion and Sustainability',
    objectives: [
      {
        id: 'obj-1',
        title: 'Promote Eco-Friendly Celebrations',
        description:
          'Encourage the adoption of natural Shadu clay idols that dissolve safely without harming water bodies.',
        icon: 'heart',
      },
      {
        id: 'obj-2',
        title: 'Provide Free Hands-On Learning',
        description:
          'Make guided idol-sculpting accessible to community members at zero participation cost.',
        icon: 'sparkles',
      },
      {
        id: 'obj-3',
        title: 'Deepen Personal Connection to Tradition',
        description:
          'Give participants the fulfilment of shaping their own Bappa idol with patience and creativity.',
        icon: 'users',
      },
    ],
    implementation: {
      deliveryModel: 'Free three-hour in-person community workshop using natural Shadu clay',
    },
    participationDetails: {
      eyebrow: 'Participant Voices',
      heading: 'Reflections from Workshop Participants',
      paragraphs: [
        'Vedatrayee Thakare shared that crafting a Ganpati idol with her own hands made the workshop deeply joyful and meaningful, adding that learning with natural Shadu clay strengthened her enthusiasm for celebrating Ganeshotsav in an eco-friendly way.',
        'Disha Ghatge appreciated the welcoming, step-by-step guidance provided during the free session, noting that sculpting Bappa herself turned environmental awareness into a memorable and rewarding hands-on experience.',
      ],
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Free three-hour Shadu clay Ganpati-making workshop completed (11:00 AM – 2:00 PM)',
        'Hosted at Babu Genu Bhavan, Jambli Naka, Thane West',
        'Participants sculpted eco-friendly natural clay idols and shared positive reflections',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Sustainability Feels Natural When Experienced Hands-On',
      paragraphs: [
        'When people shape an idol from natural clay themselves, environmental stewardship stops feeling like an obligation and becomes a joyful part of the celebration. Participant feedback reaffirmed the value of keeping such community workshops free and approachable.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Shadu clay Ganpati-making workshop at Babu Genu Bhavan',
        caption:
          'Shaping Bappa with Our Own Hands (24 August 2025) — Free eco-friendly Shadu clay workshop at Babu Genu Bhavan, Thane West.',
        dateRecorded: '24 August 2025',
        locationRecorded: 'Babu Genu Bhavan, Jambli Naka, Thane West',
        visualMotif: 'environment',
        placeholderLabel: 'Archival Slot · Shadu Clay Workshop',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 24 August 2025.',
      },
    ],
    relatedActivitySlugs: [
      'eco-friendly-ganpati-making-schools-2026',
      'selfie-with-bappa',
      'kolam-art-workshop-2026',
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Communication Skills & Public Speaking Workshop (Date & Location Unspecified)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-19',
    slug: 'communication-skills-public-speaking-workshop',
    archiveNumber: 'GF-UN-19',
    title: 'Finding Their Voice',
    subtitle: 'Communication Skills and Public Speaking Workshop for Students',
    shortTitle: 'Communication & Public Speaking',
    year: 'unspecified',
    yearDisplay: 'Date Unspecified',
    date: 'Date Not Specified',
    cardDate: 'Date Unspecified',
    location: 'Location Not Specified',
    cardLocation: '',
    category: 'Youth Development',
    cardDescription:
      'Interactive communication skills and public speaking workshop for approximately 30 students, combining expert guidance, group discussions, and practical speaking activities.',
    cardKeyStat: '~30 Students Participated',
    cardStatIcon: 'users',
    introduction:
      'Finding Their Voice brought together approximately 30 students for an interactive workshop dedicated to communication skills and public speaking. Through expert guidance, group discussions, and practical speaking exercises, students worked on expressing their ideas with greater clarity and confidence.',
    seoTitle: 'Finding Their Voice — Communication Skills Workshop — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s communication skills and public speaking workshop for approximately 30 students.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Finding Their Voice communication skills and public speaking workshop',
      caption:
        'Finding Their Voice — Interactive communication skills and public speaking workshop for approximately 30 students.',
      dateRecorded: 'Date not specified in source report',
      locationRecorded: 'Location not specified in source report',
      visualMotif: 'culture',
      placeholderLabel: 'Archival Photograph Pending · Youth Workshop',
      safeguardingNote:
        'Official event photographs, exact date, and venue are not specified in the source record.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Finding Their Voice workshop',
      caption: 'Communication skills and public speaking workshop for approximately 30 students.',
      visualMotif: 'culture',
      placeholderLabel: 'Youth Development · ~30 Students',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: 'Date Not Specified',
        subtitle: 'Not recorded in source report',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Not Specified',
        subtitle: 'Venue not recorded in source',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Participants',
        title: 'Approx. 30 Students',
        subtitle: 'Interactive cohort session',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Focus Area',
        title: 'Youth Development',
        subtitle: 'Communication & public speaking',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '~30',
        label: 'Students Participated',
        sublabel: 'Approximate cohort size as recorded in source report',
        accent: 'forest',
      },
      {
        value: '3 Modes',
        label: 'Learning Format',
        sublabel: 'Expert guidance, group discussions, practical activities',
        accent: 'terracotta',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Helping Students Overcome Hesitation and Speak with Clarity',
      paragraphs: [
        'Many capable students hold strong ideas yet hesitate to speak in classrooms, competitions, or group settings due to stage fear or lack of structured practice.',
        'Creating a supportive space where young learners can practise speaking aloud, receive constructive feedback, and engage with peers helps bridge the gap between knowledge and confident expression.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Guided Practice Through Discussion and Speaking Exercises',
      paragraphs: [
        'Approximately 30 students participated in the session, which blended expert guidance with active student participation rather than relying solely on passive lectures.',
        'Through structured group discussions and practical speaking activities, participants practised organising their thoughts, speaking clearly in front of peers, and building comfort in public expression.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Building Everyday Communication Confidence',
    objectives: [
      {
        id: 'obj-1',
        title: 'Strengthen Speaking Confidence',
        description:
          'Help students move past hesitation and speak comfortably in front of an audience.',
        icon: 'mic',
      },
      {
        id: 'obj-2',
        title: 'Encourage Active Group Dialogue',
        description:
          'Use group discussions to build listening skills, articulation, and respectful exchange.',
        icon: 'users',
      },
      {
        id: 'obj-3',
        title: 'Practise Through Real Exercises',
        description:
          'Reinforce expert guidance with hands-on speaking activities during the workshop.',
        icon: 'sparkles',
      },
    ],
    implementation: {
      deliveryModel: 'Interactive workshop combining expert guidance, group discussions, and practical exercises',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Approximately 30 students engaged in communication and public speaking practice',
        'Delivered through expert guidance, group discussions, and practical speaking activities',
        'Archival note: exact date and venue were not specified in the source report',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Confidence Grows in Supportive Practice Spaces',
      paragraphs: [
        'Giving students structured opportunities to speak in a non-judgemental room allows gradual, visible growth in composure and voice. Skills practiced in small cohorts carry forward into classrooms, interviews, and community life.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Finding Their Voice communication skills workshop',
        caption:
          'Finding Their Voice — Communication skills and public speaking workshop for approximately 30 students.',
        visualMotif: 'culture',
        placeholderLabel: 'Archival Slot · Communication Workshop',
        safeguardingNote:
          'Placeholder awaiting official event photographs; date and venue are unspecified in the source record.',
      },
    ],
    relatedActivitySlugs: [
      'communication-skills-training-field-facilitators-pali',
      'youth-leadership-development-workshop-2025',
      'abhivyakta-2026',
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Flood Relief & Hygiene Kit Distribution — Paranda & Bhoom, Dharashiv (18 October 2025)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-20',
    slug: 'flood-relief-hygiene-kit-distribution-dharashiv',
    archiveNumber: 'GF-25-20',
    title: 'Standing Together in Times of Crisis',
    subtitle: 'Flood Relief and Hygiene Kit Support Initiative for Paranda and Bhoom, Dharashiv',
    shortTitle: 'Dharashiv Flood Relief Hygiene Kits',
    year: calculateFinancialYear('18 October 2025'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('18 October 2025')),
    date: '18 October 2025',
    cardDate: '18 October 2025',
    location: 'Paranda and Bhoom, Dharashiv, Maharashtra',
    cardLocation: 'Paranda & Bhoom, Dharashiv',
    category: 'Community Welfare',
    secondaryCategories: ['Public Health & Youth'],
    cardDescription:
      'Post-flood hygiene kit relief initiative in Paranda and Bhoom, Dharashiv following September 2025 heavy rainfall, structured around a stated target of 500 affected families at ₹600 per family.',
    cardKeyStat: 'Target: 500 Families (₹600/Kit)',
    cardStatIcon: 'heart',
    introduction:
      'Following severe rainfall and flooding in September 2025, Garad Foundation mobilised a flood-relief hygiene kit initiative on 18 October 2025 for affected communities in Paranda and Bhoom, Dharashiv, Maharashtra. The effort was planned around a stated target of 500 flood-affected families at ₹600 per family, providing nine essential household and personal hygiene items.',
    seoTitle: 'Standing Together in Times of Crisis — Dharashiv Flood Relief (2025) — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s 18 October 2025 flood-relief hygiene kit initiative for Paranda and Bhoom, Dharashiv, with a stated target of 500 affected families.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Dharashiv flood relief and hygiene kit initiative',
      caption:
        'Standing Together in Times of Crisis — Flood-relief hygiene kit initiative for Paranda and Bhoom, Dharashiv (18 October 2025; stated target: 500 families).',
      dateRecorded: '18 October 2025',
      locationRecorded: 'Paranda and Bhoom, Dharashiv, Maharashtra',
      visualMotif: 'welfare',
      placeholderLabel: 'Archival Photograph Pending · Dharashiv Relief',
      safeguardingNote:
        'Official photographs for this 18 October 2025 relief initiative are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Dharashiv flood relief hygiene kits',
      caption: 'Flood-relief hygiene kit initiative in Paranda and Bhoom, Dharashiv.',
      dateRecorded: '18 October 2025',
      locationRecorded: 'Paranda & Bhoom, Dharashiv',
      visualMotif: 'welfare',
      placeholderLabel: 'Dharashiv · Flood Hygiene Relief',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '18 October 2025',
        subtitle: 'Post-Sept 2025 Floods · FY 2025–2026',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Paranda & Bhoom',
        subtitle: 'Dharashiv, Maharashtra',
        icon: 'map-pin',
      },
      {
        id: 'meta-target',
        eyebrow: 'Stated Target',
        title: '500 Families (Target)',
        subtitle: '₹600 per family hygiene kit',
        icon: 'heart',
      },
      {
        id: 'meta-items',
        eyebrow: 'Kit Composition',
        title: '9 Hygiene Items',
        subtitle: 'Sanitation & personal care',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '500 (Target)',
        label: 'Stated Target Families',
        sublabel: 'Planned relief target — not a confirmed final distribution count',
        accent: 'terracotta',
      },
      {
        value: '₹600',
        label: 'Cost Per Family Kit',
        sublabel: 'Unit budget for each 9-item hygiene kit',
        accent: 'forest',
      },
      {
        value: '9 Items',
        label: 'Essential Supplies Per Kit',
        sublabel: 'Personal care, sanitation, and home cleaning essentials',
        accent: 'forest',
      },
    ],
    metricsDisclaimer:
      'Important archival note: The figure of 500 flood-affected families reflects the stated relief target documented in the source report and must not be interpreted as a confirmed final distribution count.',
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Preventing Post-Flood Health Risks Through Essential Hygiene Support',
      paragraphs: [
        'Heavy rainfall and flooding in September 2025 caused significant disruption for families in Paranda and Bhoom talukas of Dharashiv district, leaving households coping with waterlogged living conditions and damaged daily necessities.',
        'In the aftermath of floods, access to clean personal-care and home-disinfection supplies is vital to protect families against waterborne and vector-borne illness while helping households restore safe, hygienic living spaces.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Structured Nine-Item Hygiene Relief Kit Initiative',
      paragraphs: [
        'On 18 October 2025, Garad Foundation organised a focused flood-relief hygiene kit initiative addressing the post-flood sanitation needs of families in Paranda and Bhoom, Dharashiv.',
        'Budgeted at ₹600 per family and structured around a stated target of 500 flood-affected families, each kit was designed to include nine practical household and personal hygiene items suited to post-flood recovery.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Supporting Safe, Dignified Post-Flood Recovery',
    objectives: [
      {
        id: 'obj-1',
        title: 'Restore Household Sanitation',
        description:
          'Provide disinfectant, cleaning cloths, and dishwashing soap to help families clean flood-affected homes.',
        icon: 'shield',
      },
      {
        id: 'obj-2',
        title: 'Protect Family & Menstrual Health',
        description:
          'Include sanitary pads, bathing soap, toothbrushes, toothpaste, and sanitiser for daily hygiene dignity.',
        icon: 'heart',
      },
      {
        id: 'obj-3',
        title: 'Reduce Post-Flood Vector Risk',
        description:
          'Supply mosquito repellent to help guard households against post-monsoon mosquito-borne illnesses.',
        icon: 'check',
      },
    ],
    implementation: {
      fundingModel: '₹600 per family hygiene kit contribution model',
      deliveryModel:
        'Post-flood hygiene relief response structured around a stated target of 500 affected families in Paranda and Bhoom, Dharashiv',
    },
    participationDetails: {
      eyebrow: 'Kit Contents',
      heading: 'Nine Essential Hygiene Items Included Per Family Kit',
      paragraphs: [
        'Each ₹600 family hygiene kit was composed of nine essential items selected for post-flood sanitation and daily care: phenyl, toothbrush, sanitary pads, toothpaste, bathing soap, sanitiser, dishwashing soap, mosquito repellent, and a floor-cleaning cloth.',
        'Archival verification note: The source report records a stated target of 500 flood-affected families; final verified beneficiary distribution tallies are not separately stated and therefore remain distinguished from the stated target.',
      ],
    },
    outputs: {
      sidebarTitle: 'Documented Parameters',
      items: [
        'Response region: Paranda and Bhoom, Dharashiv, Maharashtra (following September 2025 floods)',
        'Stated target: 500 flood-affected families (target figure, not confirmed distribution count)',
        'Unit kit cost: ₹600 per family',
        '9 items per kit: phenyl, toothbrush, sanitary pads, toothpaste, bathing soap, sanitiser, dishwashing soap, mosquito repellent, floor-cleaning cloth',
      ],
      summaryNote:
        'All figures reflect the documented initiative parameters; target figures are kept distinct from verified distribution counts.',
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Hygiene Dignity Matters Alongside Immediate Relief',
      paragraphs: [
        'After heavy flooding recedes, cleaning homes and maintaining personal and menstrual hygiene remain urgent yet frequently overlooked challenges. Designing a clear, transparent ₹600 family hygiene kit allowed supporters to understand exactly how every contribution translated into practical post-flood care.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Dharashiv flood relief hygiene kit initiative',
        caption:
          'Dharashiv Flood Relief & Hygiene Kit Initiative (18 October 2025) — Paranda and Bhoom, Dharashiv (stated target: 500 families).',
        dateRecorded: '18 October 2025',
        locationRecorded: 'Paranda and Bhoom, Dharashiv, Maharashtra',
        visualMotif: 'welfare',
        placeholderLabel: 'Archival Slot · Dharashiv Hygiene Kits',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 18 October 2025.',
      },
    ],
    relatedActivitySlugs: [
      'utsavachi-shidori',
      'sanitary-pad-distribution',
      'dhaanyavitaran-phase-3',
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. Youth Leadership Development Workshop — Thane West (9 November 2025)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-21',
    slug: 'youth-leadership-development-workshop-2025',
    archiveNumber: 'GF-25-21',
    title: 'Building Tomorrow’s Leaders',
    subtitle: 'Full-Day Youth Leadership Development Workshop in Thane West',
    shortTitle: 'Youth Leadership Workshop 2025',
    year: calculateFinancialYear('9 November 2025'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('9 November 2025')),
    date: '9 November 2025 (9:00 AM – 4:30 PM)',
    cardDate: '9 November 2025',
    location: 'Pratap Office, Wamanrao Oka Blood Centre, Ghantali Road, Thane West, Maharashtra',
    cardLocation: 'Thane West, Maharashtra',
    category: 'Youth Development',
    cardDescription:
      'Full-day youth leadership workshop in Thane West for approximately 30 participants covering self-leadership, team leadership, time management, and financial planning.',
    cardKeyStat: '~30 Youth Participants',
    cardStatIcon: 'award',
    introduction:
      'On 9 November 2025, from 9:00 AM to 4:30 PM, Garad Foundation conducted a full-day Youth Leadership Development Workshop at Pratap Office, Wamanrao Oka Blood Centre, Ghantali Road, Thane West. Approximately 30 participants engaged with foundational themes spanning self-leadership, team leadership, time management, and financial planning.',
    seoTitle: 'Building Tomorrow’s Leaders — Youth Leadership Workshop (2025) — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s full-day Youth Leadership Development Workshop for approximately 30 participants in Thane West on 9 November 2025.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Youth Leadership Development Workshop in Thane West',
      caption:
        'Building Tomorrow’s Leaders — Full-day Youth Leadership Development Workshop for approximately 30 participants in Thane West on 9 November 2025.',
      dateRecorded: '9 November 2025',
      locationRecorded: 'Pratap Office, Wamanrao Oka Blood Centre, Thane West',
      visualMotif: 'culture',
      placeholderLabel: 'Archival Photograph Pending · Thane West',
      safeguardingNote:
        'Official event photographs for this 9 November 2025 workshop are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Youth Leadership Development Workshop 2025',
      caption: 'Full-day youth leadership workshop in Thane West for approximately 30 participants.',
      dateRecorded: '9 November 2025',
      locationRecorded: 'Thane West, Maharashtra',
      visualMotif: 'culture',
      placeholderLabel: 'Thane West · ~30 Participants',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date & Time',
        title: '9 November 2025',
        subtitle: '9:00 AM – 4:30 PM · FY 2025–2026',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Venue',
        title: 'Pratap Office, Wamanrao Oka Blood Centre',
        subtitle: 'Ghantali Road, Thane West',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Participants',
        title: 'Approx. 30 Youth',
        subtitle: 'Full-day interactive cohort',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Focus Area',
        title: 'Youth Development',
        subtitle: 'Leadership & life skills',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '~30',
        label: 'Participants',
        sublabel: 'Approximate cohort size recorded in source report',
        accent: 'forest',
      },
      {
        value: '7.5 Hours',
        label: 'Full-Day Format',
        sublabel: '9:00 AM to 4:30 PM intensive programme',
        accent: 'terracotta',
      },
      {
        value: '4 Themes',
        label: 'Core Modules',
        sublabel: 'Self-leadership, team leadership, time, finance',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Equipping Young Adults with Practical Life and Leadership Habits',
      paragraphs: [
        'Academic education rarely offers structured training in personal accountability, collaborative leadership, disciplined use of time, or responsible financial planning.',
        'A full-day, focused leadership workshop gives young people space to step back from daily routines, examine how they lead themselves and work with others, and build practical frameworks they can apply immediately.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Four-Pillar Full-Day Leadership Programme',
      paragraphs: [
        'Hosted at Pratap Office, Wamanrao Oka Blood Centre on Ghantali Road, Thane West, the workshop ran from 9:00 AM to 4:30 PM with approximately 30 participants.',
        'Sessions addressed four complementary pillars: self-leadership to build personal responsibility, team leadership to strengthen collaboration, time management for intentional productivity, and financial planning for long-term stability.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Developing Grounded, Responsible Youth Leadership',
    objectives: [
      {
        id: 'obj-1',
        title: 'Cultivate Self-Leadership',
        description:
          'Help participants build personal ownership, self-awareness, and clarity of direction.',
        icon: 'sparkles',
      },
      {
        id: 'obj-2',
        title: 'Strengthen Team Leadership',
        description:
          'Develop practical approaches for coordinating, listening, and guiding collective effort.',
        icon: 'users',
      },
      {
        id: 'obj-3',
        title: 'Instil Time & Financial Discipline',
        description:
          'Introduce actionable habits in time management and personal financial planning.',
        icon: 'check',
      },
    ],
    implementation: {
      deliveryModel: 'Full-day in-person youth leadership workshop (9:00 AM – 4:30 PM)',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Approximately 30 participants completed the full-day workshop (9:00 AM – 4:30 PM)',
        'Covered four core modules: self-leadership, team leadership, time management, and financial planning',
        'Hosted at Pratap Office, Wamanrao Oka Blood Centre, Ghantali Road, Thane West',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Leadership Begins with Managing Oneself',
      paragraphs: [
        'Combining personal disciplines such as time management and financial planning with team leadership reinforced a central Garad Foundation principle: effective service to a team or community starts with steady self-leadership.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Youth Leadership Development Workshop in Thane West',
        caption:
          'Building Tomorrow’s Leaders (9 November 2025) — Full-day Youth Leadership Development Workshop at Pratap Office, Thane West.',
        dateRecorded: '9 November 2025',
        locationRecorded: 'Pratap Office, Wamanrao Oka Blood Centre, Thane West',
        visualMotif: 'culture',
        placeholderLabel: 'Archival Slot · Youth Leadership 2025',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 9 November 2025.',
      },
    ],
    relatedActivitySlugs: [
      'youth-leadership-training-program-2026',
      'time-management-self-discipline-session',
      'communication-skills-public-speaking-workshop',
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. Dhaanyavitaran – Phase 3 — Gorhegaon, Palghar (30 November 2025)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-22',
    slug: 'dhaanyavitaran-phase-3',
    archiveNumber: 'GF-25-22',
    title: 'Dhaanyavitaran – Phase 3: Extending Support to Families, Women and Students',
    subtitle: 'Collaborative Grain, Saree and Educational Material Distribution in Gorhegaon',
    shortTitle: 'Dhaanyavitaran – Phase 3',
    year: calculateFinancialYear('30 November 2025'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('30 November 2025')),
    date: '30 November 2025',
    cardDate: '30 November 2025',
    location: 'Gorhegaon, Palghar, Maharashtra',
    cardLocation: 'Gorhegaon, Palghar',
    category: 'Community Welfare',
    secondaryCategories: ['Education', 'Women & Health Awareness'],
    cardDescription:
      'Jointly organised with Sadguru Krupa Hi Kevalam in Gorhegaon, Palghar, reaching 220 families with food-grain kits, 130 widowed women with kits and sarees, and 180 students with school bags and educational materials.',
    cardKeyStat: '220 Families · 130 Women · 180 Students',
    cardStatIcon: 'box',
    introduction:
      'On 30 November 2025, Garad Foundation and Sadguru Krupa Hi Kevalam jointly organised Dhaanyavitaran – Phase 3 in Gorhegaon, Palghar. The multi-tiered rural welfare drive extended essential food-grain kits to 220 families, provided food-grain kits and sarees to 130 widowed women, and equipped 180 students with school bags and educational materials.',
    seoTitle: 'Dhaanyavitaran – Phase 3 (2025) — Garad Foundation',
    seoDescription:
      'Archival report on Dhaanyavitaran – Phase 3 in Gorhegaon, Palghar on 30 November 2025, jointly organised by Garad Foundation and Sadguru Krupa Hi Kevalam.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Dhaanyavitaran Phase 3 in Gorhegaon, Palghar',
      caption:
        'Dhaanyavitaran – Phase 3 (30 November 2025) — Supporting 220 families, 130 widowed women, and 180 students in Gorhegaon, Palghar.',
      dateRecorded: '30 November 2025',
      locationRecorded: 'Gorhegaon, Palghar, Maharashtra',
      visualMotif: 'welfare',
      placeholderLabel: 'Archival Photograph Pending · Dhaanyavitaran Phase 3',
      safeguardingNote:
        'Official event photographs for Dhaanyavitaran – Phase 3 (30 November 2025) are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Dhaanyavitaran Phase 3 in Gorhegaon',
      caption: 'Food-grain, saree, and educational material distribution in Gorhegaon, Palghar.',
      dateRecorded: '30 November 2025',
      locationRecorded: 'Gorhegaon, Palghar',
      visualMotif: 'welfare',
      placeholderLabel: 'Gorhegaon · Dhaanyavitaran Phase 3',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '30 November 2025',
        subtitle: 'FY 2025–2026',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Gorhegaon, Palghar',
        subtitle: 'Maharashtra',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Combined Outreach',
        title: '220 Families · 130 Women',
        subtitle: 'Plus 180 students supported',
        icon: 'users',
      },
      {
        id: 'meta-partners',
        eyebrow: 'Organisers',
        title: 'Joint Initiative',
        subtitle: 'Garad Foundation & Sadguru Krupa Hi Kevalam',
        icon: 'heart',
      },
    ],
    verifiedMetrics: [
      {
        value: '220',
        label: 'Families Reached',
        sublabel: 'Received essential food-grain kits',
        accent: 'forest',
      },
      {
        value: '130',
        label: 'Widowed Women Supported',
        sublabel: 'Received a food-grain kit and a saree',
        accent: 'terracotta',
      },
      {
        value: '180',
        label: 'Students Equipped',
        sublabel: 'Received school bags and educational materials',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Holistic Rural Household Support Across Generations',
      paragraphs: [
        'Rural families in Palghar often face overlapping pressures around household food security, support for widowed women managing households alone, and recurring school-supply costs for children.',
        'Dhaanyavitaran – Phase 3 was structured to address all three dimensions together in a single coordinated outreach drive so households, widowed women, and students received meaningful, tailored support.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Three-Stream Distribution in Gorhegaon',
      paragraphs: [
        'Jointly organised by Garad Foundation and Sadguru Krupa Hi Kevalam on 30 November 2025 in Gorhegaon, Palghar, the drive coordinated three distinct streams of material assistance.',
        'Food-grain kits were distributed to 220 families, 130 widowed women received both a food-grain kit and a saree, and 180 students were provided with school bags and educational materials.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Delivering Dignified Food, Household and Educational Support',
    objectives: [
      {
        id: 'obj-1',
        title: 'Strengthen Household Food Security',
        description:
          'Provide 220 families in Gorhegaon with essential food-grain kits.',
        icon: 'heart',
      },
      {
        id: 'obj-2',
        title: 'Stand with Widowed Women',
        description:
          'Extend dedicated food-grain kits and sarees to 130 widowed women with dignity and care.',
        icon: 'users',
      },
      {
        id: 'obj-3',
        title: 'Support Student Learning',
        description:
          'Equip 180 students with school bags and educational materials for ongoing studies.',
        icon: 'graduation',
      },
    ],
    implementation: {
      deliveryModel:
        'Collaborative on-ground community distribution in Gorhegaon, Palghar with Sadguru Krupa Hi Kevalam',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        '220 families received food-grain kits',
        '130 widowed women received a food-grain kit and a saree',
        '180 students received school bags and educational materials',
        'Jointly organised by Garad Foundation and Sadguru Krupa Hi Kevalam in Gorhegaon, Palghar',
      ],
    },
    partners: [
      {
        name: 'Sadguru Krupa Hi Kevalam',
        role: 'Co-organiser for Dhaanyavitaran – Phase 3 in Gorhegaon, Palghar',
      },
    ],
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Shared Purpose Expands Community Reach',
      paragraphs: [
        'Collaborating with Sadguru Krupa Hi Kevalam allowed Dhaanyavitaran – Phase 3 to reach families, widowed women, and students simultaneously in Gorhegaon, deepening Garad Foundation’s ongoing relationship with the community.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Dhaanyavitaran Phase 3 in Gorhegaon, Palghar',
        caption:
          'Dhaanyavitaran – Phase 3 (30 November 2025) — Food-grain, saree, and educational material distribution in Gorhegaon, Palghar.',
        dateRecorded: '30 November 2025',
        locationRecorded: 'Gorhegaon, Palghar, Maharashtra',
        visualMotif: 'welfare',
        placeholderLabel: 'Archival Slot · Dhaanyavitaran Phase 3',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 30 November 2025.',
      },
    ],
    relatedActivitySlugs: [
      'dhaanyavitaran-phase-4',
      'school-bag-distribution-gorhegaon-palghar',
      'utsavachi-shidori',
    ],
  },

  // ---------------------------------------------------------------------------
  // 8. Abhivyaktā 2026 — Thane (15 February 2026)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-23',
    slug: 'abhivyakta-2026',
    archiveNumber: 'GF-25-23',
    title: 'Abhivyaktā 2026 – A State-Level Celebration of Art, Culture and Expression',
    subtitle: 'State-Level Inter-School Public Speaking, Drawing and Folk-Music Competition in Thane',
    shortTitle: 'Abhivyaktā 2026',
    year: calculateFinancialYear('15 February 2026'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('15 February 2026')),
    date: '15 February 2026',
    cardDate: '15 February 2026',
    location: 'Thane, Maharashtra',
    cardLocation: 'Thane, Maharashtra',
    category: 'Youth Development',
    secondaryCategories: ['Language & Culture'],
    isFlagship: true,
    cardDescription:
      'State-level student cultural and expression event in Thane bringing together more than 20 schools and nearly 200 students across public speaking, drawing, and group folk-music competitions.',
    cardKeyStat: 'Nearly 200 Students · >20 Schools',
    cardStatIcon: 'award',
    introduction:
      'On 15 February 2026, Garad Foundation hosted Abhivyaktā 2026 in Thane as a state-level celebration of student art, cultural heritage, and creative expression. More than 20 schools and nearly 200 students from Thane, Mumbai, and other districts including Mangaon and Parbhani participated in public speaking, drawing, and group folk-music competitions, culminating in a prize distribution ceremony.',
    seoTitle: 'Abhivyaktā 2026 — State-Level Cultural & Expression Event — Garad Foundation',
    seoDescription:
      'Archival report on Abhivyaktā 2026 in Thane on 15 February 2026, engaging more than 20 schools and nearly 200 students in public speaking, drawing, and group folk-music competitions.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Abhivyaktā 2026 state-level celebration in Thane',
      caption:
        'Abhivyaktā 2026 (15 February 2026) — More than 20 schools and nearly 200 students gathered in Thane for public speaking, drawing, and group folk-music competitions.',
      dateRecorded: '15 February 2026',
      locationRecorded: 'Thane, Maharashtra',
      visualMotif: 'culture',
      placeholderLabel: 'Archival Photograph Pending · Abhivyaktā 2026',
      safeguardingNote:
        'Official event photographs for Abhivyaktā 2026 (15 February 2026) are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Abhivyaktā 2026 in Thane',
      caption: 'State-level celebration of art, culture, and student expression in Thane.',
      dateRecorded: '15 February 2026',
      locationRecorded: 'Thane, Maharashtra',
      visualMotif: 'culture',
      placeholderLabel: 'Thane · Abhivyaktā 2026',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '15 February 2026',
        subtitle: 'State-Level Event · FY 2025–2026',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Host City',
        title: 'Thane, Maharashtra',
        subtitle: 'Participants from Thane, Mumbai, Mangaon & Parbhani',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Participation',
        title: 'Nearly 200 Students',
        subtitle: 'More than 20 participating schools',
        icon: 'users',
      },
      {
        id: 'meta-tracks',
        eyebrow: 'Competitions',
        title: '3 Creative Tracks',
        subtitle: 'Public speaking, drawing & group folk music',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '~200',
        label: 'Students Participated',
        sublabel: 'Nearly 200 student participants across Maharashtra',
        accent: 'forest',
      },
      {
        value: '20+',
        label: 'Participating Schools',
        sublabel: 'More than 20 schools from Thane, Mumbai, Mangaon, Parbhani & beyond',
        accent: 'terracotta',
      },
      {
        value: '3',
        label: 'Competition Disciplines',
        sublabel: 'Public speaking, drawing, and group folk-music performances',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Nurturing Youth Expression Alongside Regional Cultural Roots',
      paragraphs: [
        'Beyond classroom examinations, students flourish when given respected public stages to articulate ideas, create visual art, and connect with traditional regional music and heritage.',
        'Building on earlier editions, Abhivyaktā 2026 widened its footprint into a state-level gathering in Thane so young learners from both metropolitan centres and regional districts could share a common cultural stage.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Three Creative Competitions and Recognition Ceremony',
      paragraphs: [
        'Held in Thane on 15 February 2026, Abhivyaktā 2026 welcomed more than 20 schools and nearly 200 students from Thane, Mumbai, and other districts including Mangaon and Parbhani.',
        'Students competed across three disciplines: public speaking for eloquent expression, drawing for visual creativity, and group folk-music performances celebrating traditional devotional and regional folk song forms. The programme concluded with a formal prize distribution ceremony honouring standout student talent.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Celebrating Student Voice, Artistry and Heritage',
    objectives: [
      {
        id: 'obj-1',
        title: 'Encourage Articulate Public Speaking',
        description:
          'Give students a formal stage to present thoughtful viewpoints with clarity and poise.',
        icon: 'mic',
      },
      {
        id: 'obj-2',
        title: 'Celebrate Visual & Folk-Music Traditions',
        description:
          'Provide dedicated tracks for drawing and traditional group folk-music performances.',
        icon: 'sparkles',
      },
      {
        id: 'obj-3',
        title: 'Connect Schools Across Districts',
        description:
          'Bring together students from Thane, Mumbai, Mangaon, Parbhani, and other regions in shared cultural exchange.',
        icon: 'award',
      },
    ],
    implementation: {
      deliveryModel:
        'State-level inter-school cultural competition with public speaking, drawing, group folk-music tracks, and prize distribution ceremony',
    },
    participationDetails: {
      eyebrow: 'State-Level Reach',
      heading: 'Inter-District Representation and Traditional Folk Music',
      paragraphs: [
        'More than 20 schools and nearly 200 students travelled from Thane, Mumbai, and other districts of Maharashtra—including Mangaon and Parbhani—to participate in Abhivyaktā 2026.',
        'Alongside individual expression in public speaking and drawing, student ensembles presented traditional regional group folk-music performances, demonstrating the enduring vitality of collective musical heritage among youth before the closing prize distribution ceremony.',
      ],
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'More than 20 schools participated from Thane, Mumbai, Mangaon, Parbhani, and other districts',
        'Nearly 200 students competed across public speaking, drawing, and group folk-music tracks',
        'Concluded with a prize distribution ceremony recognising participating talent',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'A Growing State-Level Platform for Youth Expression',
      paragraphs: [
        'Seeing students from distant districts share the same stage as schools from Thane and Mumbai affirmed Abhivyaktā’s role as an inclusive cultural platform where eloquence, drawing, and traditional group folk music are celebrated with equal warmth.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Abhivyaktā 2026 competitions in Thane',
        caption:
          'Abhivyaktā 2026 (15 February 2026) — Public speaking, drawing, and group folk-music competitions in Thane.',
        dateRecorded: '15 February 2026',
        locationRecorded: 'Thane, Maharashtra',
        visualMotif: 'culture',
        placeholderLabel: 'Archival Slot · Abhivyaktā 2026 Stage',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 15 February 2026.',
      },
      {
        imagePath: null,
        alt: 'Archival slot for Abhivyaktā 2026 prize distribution ceremony',
        caption:
          'Abhivyaktā 2026 Prize Distribution Ceremony (15 February 2026) — Honouring student performers and speakers.',
        dateRecorded: '15 February 2026',
        locationRecorded: 'Thane, Maharashtra',
        visualMotif: 'culture',
        placeholderLabel: 'Archival Slot · Prize Distribution',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 15 February 2026.',
      },
    ],
    relatedActivitySlugs: [
      'abhivyakta-2024',
      'marathi-rajbhasha-divas-spardha',
      'kolam-art-workshop-2026',
    ],
  },

  // ---------------------------------------------------------------------------
  // 9. Shivshala — Nutan Vidyalaya, Bahadoli (19 February 2026)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-24',
    slug: 'shivshala-bahadoli',
    archiveNumber: 'GF-25-24',
    title: 'Shivshala – Learning History Beyond Textbooks',
    subtitle: 'Interactive Leadership and Values Session at Nutan Vidyalaya, Bahadoli',
    shortTitle: 'Shivshala, Bahadoli',
    year: calculateFinancialYear('19 February 2026'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('19 February 2026')),
    date: '19 February 2026',
    cardDate: '19 February 2026',
    location: 'Nutan Vidyalaya, Bahadoli, Maharashtra',
    cardLocation: 'Bahadoli, Maharashtra',
    category: 'Education',
    secondaryCategories: ['Youth Development', 'Language & Culture'],
    cardDescription:
      'Interactive Shivshala session for Standards 8 and 9 at Nutan Vidyalaya, Bahadoli on Chhatrapati Shivaji Maharaj Jayanti and Garad Foundation’s 8th anniversary, exploring leadership and ethics through games and word puzzles.',
    cardKeyStat: 'Standards 8 & 9 · 8th Anniversary',
    cardStatIcon: 'book',
    introduction:
      'On 19 February 2026—marking Chhatrapati Shivaji Maharaj Jayanti and Garad Foundation’s 8th anniversary—Garad Foundation conducted Shivshala for Standards 8 and 9 students at Nutan Vidyalaya, Bahadoli. Moving beyond textbook memorisation, the session used games, word puzzles, and interactive activities to explore leadership, integrity, resourcefulness, and ethics.',
    seoTitle: 'Shivshala – Learning History Beyond Textbooks (2026) — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s Shivshala interactive session for Standards 8 and 9 at Nutan Vidyalaya, Bahadoli on 19 February 2026.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Shivshala interactive session at Nutan Vidyalaya, Bahadoli',
      caption:
        'Shivshala at Nutan Vidyalaya, Bahadoli (19 February 2026) — Interactive history and values learning for Standards 8 and 9 on Chhatrapati Shivaji Maharaj Jayanti.',
      dateRecorded: '19 February 2026',
      locationRecorded: 'Nutan Vidyalaya, Bahadoli, Maharashtra',
      visualMotif: 'education',
      placeholderLabel: 'Archival Photograph Pending · Shivshala Bahadoli',
      safeguardingNote:
        'Official event photographs for Shivshala at Nutan Vidyalaya, Bahadoli (19 February 2026) are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Shivshala at Nutan Vidyalaya, Bahadoli',
      caption: 'Interactive history and leadership learning for Standards 8 and 9 in Bahadoli.',
      dateRecorded: '19 February 2026',
      locationRecorded: 'Bahadoli, Maharashtra',
      visualMotif: 'education',
      placeholderLabel: 'Bahadoli · Shivshala Session',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date & Occasion',
        title: '19 February 2026',
        subtitle: 'Shivaji Maharaj Jayanti & 8th Anniversary',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'School Venue',
        title: 'Nutan Vidyalaya',
        subtitle: 'Bahadoli, Maharashtra',
        icon: 'map-pin',
      },
      {
        id: 'meta-participants',
        eyebrow: 'Student Cohort',
        title: 'Standards 8 & 9',
        subtitle: 'Interactive school session',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Focus Area',
        title: 'Education',
        subtitle: 'Experiential history & ethics',
        icon: 'book',
      },
    ],
    verifiedMetrics: [
      {
        value: 'Std 8 & 9',
        label: 'Participating Classes',
        sublabel: 'Students of Nutan Vidyalaya, Bahadoli',
        accent: 'forest',
      },
      {
        value: '8th',
        label: 'Foundation Anniversary',
        sublabel: 'Observed on 19 February 2026 alongside Shivaji Maharaj Jayanti',
        accent: 'terracotta',
      },
      {
        value: '4 Values',
        label: 'Themes Explored',
        sublabel: 'Leadership, integrity, resourcefulness, and ethics',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Turning Historical Inspiration into Everyday Character Lessons',
      paragraphs: [
        'Students frequently encounter history solely as dates and chapters to memorise for exams, missing the living leadership principles and ethical choices embedded in the life of Chhatrapati Shivaji Maharaj.',
        'Shivshala reimagines history education through participatory play and discussion, helping adolescents reflect on how timeless values apply to their own decisions and friendships.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Games, Word Puzzles and Interactive Reflection at Nutan Vidyalaya',
      paragraphs: [
        'On 19 February 2026, celebrating both Chhatrapati Shivaji Maharaj Jayanti and Garad Foundation’s 8th anniversary, facilitators engaged Standards 8 and 9 students at Nutan Vidyalaya, Bahadoli.',
        'Through structured games, word puzzles, and interactive activities, students actively explored qualities of leadership, integrity, resourcefulness, and ethical conduct, connecting historical wisdom to contemporary student life.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Making History Participatory and Value-Driven',
    objectives: [
      {
        id: 'obj-1',
        title: 'Go Beyond Rote Learning',
        description:
          'Use games, word puzzles, and interactive exercises to make historical learning lively and memorable.',
        icon: 'book',
      },
      {
        id: 'obj-2',
        title: 'Explore Ethical Leadership',
        description:
          'Guide Standards 8 and 9 students to reflect on leadership, integrity, resourcefulness, and ethics.',
        icon: 'sparkles',
      },
      {
        id: 'obj-3',
        title: 'Mark Anniversary Through Service',
        description:
          'Celebrate Garad Foundation’s 8th anniversary and Shivaji Maharaj Jayanti through meaningful student engagement.',
        icon: 'award',
      },
    ],
    implementation: {
      deliveryModel:
        'Activity-based school session using games, word puzzles, and guided reflection for Standards 8 and 9',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Interactive Shivshala session conducted for Standards 8 and 9 at Nutan Vidyalaya, Bahadoli',
        'Used games, word puzzles, and interactive activities covering leadership, integrity, resourcefulness, and ethics',
        'Held on 19 February 2026 marking Chhatrapati Shivaji Maharaj Jayanti and Garad Foundation’s 8th anniversary',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Active Play Unlocks Deeper Reflection',
      paragraphs: [
        'When history is introduced through puzzles and collaborative games, students participate eagerly and internalise values far more naturally. Spending Garad Foundation’s 8th anniversary in a school classroom reflected the foundation’s enduring commitment to youth character building.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Shivshala at Nutan Vidyalaya, Bahadoli',
        caption:
          'Shivshala at Nutan Vidyalaya, Bahadoli (19 February 2026) — Standards 8 and 9 students exploring leadership and ethics through interactive activities.',
        dateRecorded: '19 February 2026',
        locationRecorded: 'Nutan Vidyalaya, Bahadoli, Maharashtra',
        visualMotif: 'education',
        placeholderLabel: 'Archival Slot · Shivshala Bahadoli',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 19 February 2026.',
      },
    ],
    relatedActivitySlugs: [
      'shivshala-panvel',
      'chhatrapati-shivaji-maharaj-jayanti-2019',
      'abhivyakta-2026',
    ],
  },

  // ---------------------------------------------------------------------------
  // 10. Dhaanyavitaran – Phase 4 — Kharvali Area (22 March 2026)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-25',
    slug: 'dhaanyavitaran-phase-4',
    archiveNumber: 'GF-25-25',
    title: 'Dhaanyavitaran – Phase 4: Extending Support to Families and Students',
    subtitle: 'Four-Village Food-Grain, Household and Student Support Drive in the Kharvali Area',
    shortTitle: 'Dhaanyavitaran – Phase 4',
    year: calculateFinancialYear('22 March 2026'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('22 March 2026')),
    date: '22 March 2026',
    cardDate: '22 March 2026',
    location: 'Kharvali Area (Takli Pada, Aapti Pada, Kharivali Pada, Khutalwada), Maharashtra',
    cardLocation: 'Kharvali Area, Maharashtra',
    category: 'Community Welfare',
    secondaryCategories: ['Education', 'Women & Health Awareness'],
    cardDescription:
      'Jointly organised with Dr. Jatin Kothari and Sadguru Krupa Hi Kevalam across four villages in the Kharvali area, supporting 200 women with food-grain kits and household items and more than 200 students with school bags and snack kits.',
    cardKeyStat: '200 Women · >200 Students · 4 Villages',
    cardStatIcon: 'box',
    introduction:
      'On 22 March 2026, Garad Foundation, Dr. Jatin Kothari, and Sadguru Krupa Hi Kevalam jointly organised Dhaanyavitaran – Phase 4 across four villages in the Kharvali area: Takli Pada, Aapti Pada, Kharivali Pada, and Khutalwada. The outreach supported 200 women with food-grain kits and household items and reached more than 200 students with school bags and snack kits.',
    seoTitle: 'Dhaanyavitaran – Phase 4 (2026) — Garad Foundation',
    seoDescription:
      'Archival report on Dhaanyavitaran – Phase 4 in the Kharvali area on 22 March 2026, reaching 200 women and more than 200 students across four villages.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Dhaanyavitaran Phase 4 across four villages in the Kharvali area',
      caption:
        'Dhaanyavitaran – Phase 4 (22 March 2026) — Reaching 200 women and more than 200 students across Takli Pada, Aapti Pada, Kharivali Pada, and Khutalwada.',
      dateRecorded: '22 March 2026',
      locationRecorded: 'Kharvali Area, Maharashtra',
      visualMotif: 'welfare',
      placeholderLabel: 'Archival Photograph Pending · Dhaanyavitaran Phase 4',
      safeguardingNote:
        'Official event photographs for Dhaanyavitaran – Phase 4 (22 March 2026) are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Dhaanyavitaran Phase 4 in Kharvali area',
      caption: 'Four-village food-grain, household, and student support drive in the Kharvali area.',
      dateRecorded: '22 March 2026',
      locationRecorded: 'Kharvali Area, Maharashtra',
      visualMotif: 'welfare',
      placeholderLabel: 'Kharvali Area · Phase 4',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '22 March 2026',
        subtitle: 'FY 2025–2026',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Kharvali Area',
        subtitle: '4 rural hamlets covered',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Outreach',
        title: '200 Women & >200 Students',
        subtitle: 'Household & educational support',
        icon: 'users',
      },
      {
        id: 'meta-partners',
        eyebrow: 'Organisers',
        title: '3-Way Collaboration',
        subtitle: 'Garad, Dr. Jatin Kothari & Sadguru Krupa Hi Kevalam',
        icon: 'heart',
      },
    ],
    verifiedMetrics: [
      {
        value: '200',
        label: 'Women Supported',
        sublabel: 'Received food-grain kits and household items across 4 villages',
        accent: 'forest',
      },
      {
        value: '200+',
        label: 'Students Reached',
        sublabel: 'More than 200 students received school bags and snack kits',
        accent: 'terracotta',
      },
      {
        value: '4',
        label: 'Villages Covered',
        sublabel: 'Takli Pada, Aapti Pada, Kharivali Pada, and Khutalwada',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Extending Consistent Rural Welfare Across Connected Hamlets',
      paragraphs: [
        'Small rural padas around Kharvali often have limited local access to essential household provisions and affordable school supplies for children.',
        'Continuing the Dhaanyavitaran series into Phase 4 ensured that both women managing household kitchens and school-going children across neighbouring hamlets received practical, dignified support.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Coordinated Four-Village Household and Student Distribution',
      paragraphs: [
        'On 22 March 2026, Garad Foundation partnered with Dr. Jatin Kothari and Sadguru Krupa Hi Kevalam to organise Dhaanyavitaran – Phase 4 in the Kharvali area.',
        'Across Takli Pada, Aapti Pada, Kharivali Pada, and Khutalwada, 200 women received food-grain kits and household items, while more than 200 students received school bags and snack kits.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Pairing Household Provision with Student Encouragement',
    objectives: [
      {
        id: 'obj-1',
        title: 'Support Rural Women & Households',
        description:
          'Deliver food-grain kits and household items to 200 women across four villages.',
        icon: 'heart',
      },
      {
        id: 'obj-2',
        title: 'Equip Rural Students',
        description:
          'Provide more than 200 children with sturdy school bags and nutritious snack kits.',
        icon: 'graduation',
      },
      {
        id: 'obj-3',
        title: 'Reach Neighbouring Hamlets Together',
        description:
          'Ensure equitable coverage across Takli Pada, Aapti Pada, Kharivali Pada, and Khutalwada.',
        icon: 'users',
      },
    ],
    implementation: {
      deliveryModel:
        'Multi-village collaborative distribution across four hamlets in the Kharvali area',
    },
    participationDetails: {
      eyebrow: 'Villages Covered',
      heading: 'Four Rural Communities Reached in the Kharvali Area',
      paragraphs: [
        'Dhaanyavitaran – Phase 4 reached households and school children across four villages in the Kharvali area: Takli Pada, Aapti Pada, Kharivali Pada, and Khutalwada.',
        'The distribution was jointly organised by Garad Foundation, Dr. Jatin Kothari, and Sadguru Krupa Hi Kevalam.',
      ],
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        '200 women from 4 villages received food-grain kits and household items',
        'More than 200 students received school bags and snack kits',
        'Villages covered: Takli Pada, Aapti Pada, Kharivali Pada, and Khutalwada',
        'Organised by Garad Foundation, Dr. Jatin Kothari, and Sadguru Krupa Hi Kevalam',
      ],
    },
    partners: [
      {
        name: 'Dr. Jatin Kothari',
        role: 'Co-organiser and supporter for Dhaanyavitaran – Phase 4',
      },
      {
        name: 'Sadguru Krupa Hi Kevalam',
        role: 'Co-organiser for Dhaanyavitaran – Phase 4 across the Kharvali area',
      },
    ],
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Continuity Builds Trust Across Rural Communities',
      paragraphs: [
        'Advancing Dhaanyavitaran into Phase 4 demonstrated the value of sustained partnerships and cluster-based outreach across neighbouring padas—supporting families in their homes while encouraging children in their studies.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Dhaanyavitaran Phase 4 in the Kharvali area',
        caption:
          'Dhaanyavitaran – Phase 4 (22 March 2026) — Reaching 200 women and more than 200 students across four villages in the Kharvali area.',
        dateRecorded: '22 March 2026',
        locationRecorded: 'Kharvali Area, Maharashtra',
        visualMotif: 'welfare',
        placeholderLabel: 'Archival Slot · Dhaanyavitaran Phase 4',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 22 March 2026.',
      },
    ],
    relatedActivitySlugs: [
      'dhaanyavitaran-phase-3',
      'school-bag-distribution-gorhegaon-palghar',
      'utsavachi-shidori',
    ],
  },

  // ---------------------------------------------------------------------------
  // 11. Mission Bharari – Phase 4: School Kit Assembly — Shahapur (20 June 2026)
  //     NOTE: Strictly documents kit assembly only, NOT distribution.
  // ---------------------------------------------------------------------------
  {
    id: 'activity-26',
    slug: 'mission-bharari-phase-4-kit-assembly',
    archiveNumber: 'GF-26-26',
    title: 'Mission Bharari – Phase 4: School Kit Assembly',
    subtitle: 'Volunteer Preparation and Packing of 300 Student Educational Kits in Shahapur',
    shortTitle: 'Mission Bharari Phase 4 · Kit Assembly',
    year: calculateFinancialYear('20 June 2026'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('20 June 2026')),
    date: '20 June 2026',
    cardDate: '20 June 2026',
    location: 'Shahapur, Maharashtra',
    cardLocation: 'Shahapur, Maharashtra',
    category: 'Education',
    cardDescription:
      'Dedicated volunteer kit-assembly session in Shahapur preparing complete learning kits—notebooks, pencils, colours, rulers, pouches, and other materials—for 300 students under Mission Bharari – Phase 4.',
    cardKeyStat: '300 Student Kits Assembled',
    cardStatIcon: 'box',
    introduction:
      'On 20 June 2026 in Shahapur, Garad Foundation volunteers came together for the dedicated school kit assembly stage of Mission Bharari – Phase 4. Working in organised packing groups, volunteers assembled complete educational kits for 300 students containing notebooks, pencils, colours, rulers, pouches, and other learning materials ahead of school distribution.',
    seoTitle: 'Mission Bharari – Phase 4: School Kit Assembly (2026) — Garad Foundation',
    seoDescription:
      'Archival report documenting the 20 June 2026 volunteer school kit assembly session in Shahapur, preparing 300 student educational kits under Mission Bharari – Phase 4.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Mission Bharari Phase 4 school kit assembly in Shahapur',
      caption:
        'Mission Bharari – Phase 4: School Kit Assembly (20 June 2026) — Volunteers assembling educational kits for 300 students in Shahapur.',
      dateRecorded: '20 June 2026',
      locationRecorded: 'Shahapur, Maharashtra',
      visualMotif: 'education',
      placeholderLabel: 'Archival Photograph Pending · Kit Assembly',
      safeguardingNote:
        'Official event photographs for the 20 June 2026 kit assembly session are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Mission Bharari Phase 4 school kit assembly',
      caption: 'Volunteer assembly of 300 student learning kits in Shahapur.',
      dateRecorded: '20 June 2026',
      locationRecorded: 'Shahapur, Maharashtra',
      visualMotif: 'education',
      placeholderLabel: 'Shahapur · 300 Kits Assembled',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '20 June 2026',
        subtitle: 'FY 2026–2027',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Shahapur',
        subtitle: 'Maharashtra',
        icon: 'map-pin',
      },
      {
        id: 'meta-output',
        eyebrow: 'Kits Assembled',
        title: '300 Student Kits',
        subtitle: 'Preparation & packing stage',
        icon: 'book',
      },
      {
        id: 'meta-scope',
        eyebrow: 'Activity Scope',
        title: 'Kit Assembly Only',
        subtitle: 'Distribution documented separately',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '300',
        label: 'Student Kits Assembled',
        sublabel: 'Sorted, verified, and packed in Shahapur',
        accent: 'forest',
      },
      {
        value: '20 Jun 2026',
        label: 'Assembly Date',
        sublabel: 'Prepared at the start of the academic term',
        accent: 'terracotta',
      },
      {
        value: 'Complete Sets',
        label: 'Standardised Packing',
        sublabel: 'Notebooks, pencils, colours, rulers, pouches & learning supplies',
        accent: 'forest',
      },
    ],
    metricsDisclaimer:
      'Scope note: This archival entry documents the volunteer kit assembly and packing operation held on 20 June 2026 in Shahapur. Subsequent school-level distribution is documented separately.',
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Careful Preparation Ensures Every Student Receives a Complete Kit',
      paragraphs: [
        'Large-scale educational outreach depends on meticulous behind-the-scenes logistics. Before school visits take place, every notebook, pencil, colour set, ruler, and pouch must be sorted, checked, and assembled consistently.',
        'Dedicating a full volunteer assembly session in Shahapur ensured that all 300 student kits were uniform, complete, and ready for smooth, dignified handover at rural schools.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Organised Volunteer Packing of 300 Educational Kits',
      paragraphs: [
        'On 20 June 2026 in Shahapur, Garad Foundation volunteers organised bulk stationery stocks and assembled individual educational kits for 300 students under Mission Bharari – Phase 4.',
        'Each assembled kit included notebooks, pencils, colours, rulers, pouches, and other essential learning materials, packed with care so every kit met the same standard of completeness prior to dispatch.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Operational Readiness for Mission Bharari – Phase 4',
    objectives: [
      {
        id: 'obj-1',
        title: 'Assemble 300 Complete Kits',
        description:
          'Verify and pack notebooks, pencils, colours, rulers, pouches, and learning materials for 300 students.',
        icon: 'check',
      },
      {
        id: 'obj-2',
        title: 'Maintain Uniform Quality',
        description:
          'Ensure every individual student kit contains complete, undamaged supplies prior to field dispatch.',
        icon: 'book',
      },
      {
        id: 'obj-3',
        title: 'Mobilise Volunteer Teamwork',
        description:
          'Coordinate collective volunteer effort to streamline preparation ahead of school-level outreach.',
        icon: 'users',
      },
    ],
    implementation: {
      deliveryModel:
        'Volunteer-led stationery sorting, quality verification, and kit assembly session in Shahapur (kit preparation only; distribution documented separately)',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Educational kits assembled for 300 students on 20 June 2026 in Shahapur',
        'Each kit packed with notebooks, pencils, colours, rulers, pouches, and other learning materials',
        'Documents preparation and assembly stage only; Shahapur school distribution is recorded in a separate archive entry',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Behind Every Smooth Distribution Is Thoughtful Preparation',
      paragraphs: [
        'Kit assembly sessions highlight the unseen dedication of volunteers who inspect, count, and pack every item with care. Documenting assembly separately honours the logistical discipline that makes Mission Bharari reliable at scale.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Mission Bharari Phase 4 school kit assembly in Shahapur',
        caption:
          'Mission Bharari – Phase 4: School Kit Assembly (20 June 2026) — 300 student educational kits packed in Shahapur.',
        dateRecorded: '20 June 2026',
        locationRecorded: 'Shahapur, Maharashtra',
        visualMotif: 'education',
        placeholderLabel: 'Archival Slot · Shahapur Kit Assembly',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 20 June 2026.',
      },
    ],
    relatedActivitySlugs: [
      'mission-bharari-phase-4-shahapur-distribution',
      'mission-bharari-phase-4-prayagraj',
      'mission-bharari-phase-1',
    ],
  },

  // ---------------------------------------------------------------------------
  // 12. Mission Bharari – Phase 4: Shahapur Distribution (21 June 2026)
  //     NOTE: Strictly separate from #11 (kit assembly) and #14 (Prayagraj).
  // ---------------------------------------------------------------------------
  {
    id: 'activity-27',
    slug: 'mission-bharari-phase-4-shahapur-distribution',
    archiveNumber: 'GF-26-27',
    title: 'Mission Bharari – Phase 4: Empowering Dreams Through Education',
    subtitle: 'Educational Kit Distribution Across Six Schools in Shahapur Taluka',
    shortTitle: 'Mission Bharari Phase 4 · Shahapur',
    year: calculateFinancialYear('21 June 2026'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('21 June 2026')),
    date: '21 June 2026',
    cardDate: '21 June 2026',
    location: 'Shahapur Taluka, Maharashtra (6 Schools)',
    cardLocation: 'Shahapur Taluka, Maharashtra',
    category: 'Education',
    cardDescription:
      'Distribution of educational kits to 300 students across 6 schools in Shahapur Taluka covering Junvani, Sakadbav, Chilhar Wadi, Pachar Wadi, Veta, and Jambhulwad.',
    cardKeyStat: '300 Students · 6 Schools',
    cardStatIcon: 'graduation',
    introduction:
      'On 21 June 2026, under Mission Bharari – Phase 4, Garad Foundation carried out school-level educational kit distributions across six schools in Shahapur Taluka, reaching 300 students in Junvani, Sakadbav, Chilhar Wadi, Pachar Wadi, Veta, and Jambhulwad. This entry documents the 21 June 2026 field distribution across Shahapur Taluka, separate from the 20 June 2026 kit assembly session and the Prayagraj outreach.',
    seoTitle: 'Mission Bharari – Phase 4: Shahapur Distribution (2026) — Garad Foundation',
    seoDescription:
      'Archival report on Mission Bharari – Phase 4 educational kit distribution reaching 300 students across 6 schools in Shahapur Taluka on 21 June 2026.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Mission Bharari Phase 4 school distribution in Shahapur Taluka',
      caption:
        'Mission Bharari – Phase 4: Empowering Dreams Through Education (21 June 2026) — 300 students across 6 schools in Shahapur Taluka received educational kits.',
      dateRecorded: '21 June 2026',
      locationRecorded: 'Shahapur Taluka, Maharashtra',
      visualMotif: 'education',
      placeholderLabel: 'Archival Photograph Pending · Shahapur Schools',
      safeguardingNote:
        'Official event photographs for the 21 June 2026 Shahapur Taluka distribution are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Mission Bharari Phase 4 Shahapur distribution',
      caption: 'Educational kit distribution for 300 students across 6 schools in Shahapur Taluka.',
      dateRecorded: '21 June 2026',
      locationRecorded: 'Shahapur Taluka, Maharashtra',
      visualMotif: 'education',
      placeholderLabel: 'Shahapur · 300 Students · 6 Schools',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '21 June 2026',
        subtitle: 'FY 2026–2027',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Region',
        title: 'Shahapur Taluka',
        subtitle: '6 rural villages covered',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Students Reached',
        title: '300 Students',
        subtitle: 'Across 6 schools',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Initiative',
        title: 'Mission Bharari · Phase 4',
        subtitle: 'Shahapur school distribution',
        icon: 'book',
      },
    ],
    verifiedMetrics: [
      {
        value: '300',
        label: 'Students Reached',
        sublabel: 'Received educational kits across Shahapur Taluka',
        accent: 'forest',
      },
      {
        value: '6',
        label: 'Schools Covered',
        sublabel: 'Spanning six rural communities in Shahapur Taluka',
        accent: 'terracotta',
      },
      {
        value: '6',
        label: 'Villages Reached',
        sublabel: 'Junvani, Sakadbav, Chilhar Wadi, Pachar Wadi, Veta, Jambhulwad',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Reaching Rural Classrooms Across Dispersed Villages',
      paragraphs: [
        'In rural stretches of Shahapur Taluka, students attending village schools often face barriers in obtaining complete sets of stationery and notebooks at the beginning of their academic studies.',
        'Travelling directly to schools across six rural villages allowed Mission Bharari – Phase 4 to place essential learning resources directly into students’ hands without requiring families to travel long distances.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Direct Distribution Across Six Village Schools in Shahapur Taluka',
      paragraphs: [
        'Garad Foundation distributed educational kits to 300 students across six schools in Shahapur Taluka, reaching children in Junvani, Sakadbav, Chilhar Wadi, Pachar Wadi, Veta, and Jambhulwad.',
        'Delivered in school settings, the distribution ensured every participating child received educational materials to support active classroom learning and academic confidence.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Empowering Rural Students with Classroom Readiness',
    objectives: [
      {
        id: 'obj-1',
        title: 'Equip 300 Rural Students',
        description:
          'Deliver educational kits directly to students across six schools in Shahapur Taluka.',
        icon: 'graduation',
      },
      {
        id: 'obj-2',
        title: 'Reach Six Rural Communities',
        description:
          'Extend direct on-ground support to Junvani, Sakadbav, Chilhar Wadi, Pachar Wadi, Veta, and Jambhulwad.',
        icon: 'users',
      },
      {
        id: 'obj-3',
        title: 'Encourage Educational Continuity',
        description:
          'Strengthen student morale and relieve recurring stationery expenses for rural households.',
        icon: 'heart',
      },
    ],
    implementation: {
      deliveryModel:
        'School-based direct distribution across six rural schools in Shahapur Taluka (documented separately from kit assembly and Prayagraj outreach)',
    },
    participationDetails: {
      eyebrow: 'Villages Covered',
      heading: 'Six Communities Reached in Shahapur Taluka',
      paragraphs: [
        'On 21 June 2026, educational kits reached 300 students across six schools in the following villages of Shahapur Taluka: Junvani, Sakadbav, Chilhar Wadi, Pachar Wadi, Veta, and Jambhulwad.',
        'This field distribution record is documented separately from the 20 June 2026 Shahapur kit assembly session and the Prayagraj Phase 4 outreach.',
      ],
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        '300 students received educational kits across 6 schools in Shahapur Taluka on 21 June 2026',
        'Villages covered: Junvani, Sakadbav, Chilhar Wadi, Pachar Wadi, Veta, and Jambhulwad',
        'Documented separately from the Shahapur kit assembly session and the Prayagraj Phase 4 distribution',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Reaching Every Village Classroom Matters',
      paragraphs: [
        'Covering six distinct villages across Shahapur Taluka reinforced how direct school-level visits turn assembled supplies into real encouragement for students pursuing their education in rural settings.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Mission Bharari Phase 4 distribution in Shahapur Taluka',
        caption:
          'Mission Bharari – Phase 4 (Shahapur Taluka, 21 June 2026) — Educational kits delivered to 300 students across 6 schools.',
        dateRecorded: '21 June 2026',
        locationRecorded: 'Shahapur Taluka, Maharashtra',
        visualMotif: 'education',
        placeholderLabel: 'Archival Slot · Shahapur Distribution',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 21 June 2026.',
      },
    ],
    relatedActivitySlugs: [
      'mission-bharari-phase-4-kit-assembly',
      'mission-bharari-phase-4-prayagraj',
      'mission-bharari-phase-1',
    ],
  },

  // ---------------------------------------------------------------------------
  // 13. Eco-Friendly Ganpati Making Programme in Schools (September 2026)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-28',
    slug: 'eco-friendly-ganpati-making-schools-2026',
    archiveNumber: 'GF-26-28',
    title: 'Clay, Creativity and Culture – Eco-Friendly Ganpati Making Programme',
    subtitle: 'Weekly School-Based Shadu Clay Idol Making Sessions',
    shortTitle: 'School Eco-Ganpati Programme 2026',
    year: calculateFinancialYear('September 2026'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('September 2026')),
    date: 'September 2026',
    cardDate: 'September 2026',
    location: 'Location Not Specified (School-Based Sessions)',
    cardLocation: '',
    category: 'Environment',
    secondaryCategories: ['Education', 'Language & Culture'],
    cardDescription:
      'Weekly school-based eco-friendly Ganpati-making sessions in September 2026 engaging approximately 250 students across around three schools and two classes to sculpt approximately 250 natural Shadu clay idols.',
    cardKeyStat: '~250 Students · ~250 Clay Idols',
    cardStatIcon: 'leaf',
    introduction:
      'Throughout September 2026, Garad Foundation conducted weekly school-based sessions under the Clay, Creativity and Culture – Eco-Friendly Ganpati Making Programme. Approximately 250 students across around three schools and two classes crafted approximately 250 natural Shadu clay idols, uniting environmental awareness with hands-on cultural creativity.',
    seoTitle: 'Clay, Creativity and Culture – Eco-Friendly Ganpati Making Programme (2026) — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s September 2026 school-based Shadu clay Ganpati-making programme engaging approximately 250 students across around three schools.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Clay, Creativity and Culture eco-friendly Ganpati making programme',
      caption:
        'Clay, Creativity and Culture (September 2026) — Weekly school sessions in which approximately 250 students crafted approximately 250 Shadu clay idols.',
      dateRecorded: 'September 2026',
      locationRecorded: 'School names and city not specified in source report',
      visualMotif: 'environment',
      placeholderLabel: 'Archival Photograph Pending · School Clay Sessions',
      safeguardingNote:
        'Official event photographs and specific school names/locations are not specified in the source record.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for school eco-friendly Ganpati making programme',
      caption: 'Weekly school sessions crafting approximately 250 Shadu clay idols in September 2026.',
      dateRecorded: 'September 2026',
      visualMotif: 'environment',
      placeholderLabel: 'September 2026 · ~250 Clay Idols',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Timeline',
        title: 'September 2026',
        subtitle: 'Weekly school sessions · FY 2026–2027',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Not Specified',
        subtitle: 'Around 3 schools & 2 classes',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Participation',
        title: 'Approx. 250 Students',
        subtitle: 'Approx. 250 Shadu clay idols made',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Focus Area',
        title: 'Environment',
        subtitle: 'Youth eco-cultural learning',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '~250',
        label: 'Students Engaged',
        sublabel: 'Approximate student participation across weekly sessions',
        accent: 'forest',
      },
      {
        value: '~3 Schools',
        label: 'Settings Reached',
        sublabel: 'Around three schools and two classes (names not specified)',
        accent: 'terracotta',
      },
      {
        value: '~250',
        label: 'Shadu Clay Idols Crafted',
        sublabel: 'Approximate count of natural biodegradable idols shaped by students',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Instilling Eco-Conscious Festival Habits Early in School Life',
      paragraphs: [
        'Introducing children to environmentally responsible traditions during their school years builds lasting ecological sensitivity that carries naturally into their homes and families.',
        'Working with natural Shadu clay transforms environmental education from abstract classroom advice into a tactile, joyful creative activity.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Weekly Hands-On Shadu Clay Sessions Across Schools',
      paragraphs: [
        'During September 2026, Garad Foundation conducted weekly eco-friendly Ganpati-making sessions reaching approximately 250 students across around three schools and two classes.',
        'Guided through sculpting natural Shadu clay, participating students shaped approximately 250 eco-friendly idols while learning why biodegradable materials protect local waterways during festive immersions.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Blending Environmental Care with Student Creativity',
    objectives: [
      {
        id: 'obj-1',
        title: 'Teach Eco-Friendly Crafting',
        description:
          'Guide students in shaping natural Shadu clay idols as a sustainable festive practice.',
        icon: 'heart',
      },
      {
        id: 'obj-2',
        title: 'Nurture Hands-On Creativity',
        description:
          'Encourage patience, artistic focus, and cultural pride through tactile clay sculpting.',
        icon: 'sparkles',
      },
      {
        id: 'obj-3',
        title: 'Reach Students Through Weekly Sessions',
        description:
          'Deliver consistent, structured classroom engagement across participating schools and classes.',
        icon: 'graduation',
      },
    ],
    implementation: {
      deliveryModel: 'Weekly in-school hands-on Shadu clay sculpting sessions during September 2026',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Approximately 250 students participated across weekly sessions in September 2026',
        'Conducted across around three schools and two classes (specific school names and venue not specified)',
        'Approximately 250 natural Shadu clay idols crafted by students',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Young Hands Shape Greener Traditions',
      paragraphs: [
        'When children carry home an eco-friendly clay idol they sculpted themselves, sustainability conversations naturally spread to their entire family. Weekly school sessions multiplied both creative joy and environmental awareness.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for school eco-friendly Ganpati making programme in September 2026',
        caption:
          'Clay, Creativity and Culture (September 2026) — Approximately 250 students crafting Shadu clay idols across weekly school sessions.',
        dateRecorded: 'September 2026',
        visualMotif: 'environment',
        placeholderLabel: 'Archival Slot · School Clay Sessions',
        safeguardingNote:
          'Placeholder awaiting official event photographs; specific school names and city are unspecified in the source record.',
      },
    ],
    relatedActivitySlugs: [
      'eco-friendly-ganpati-making-workshop-2025',
      'selfie-with-bappa',
      'kolam-art-workshop-2026',
    ],
  },

  // ---------------------------------------------------------------------------
  // 14. Mission Bharari – Phase 4: Prayagraj (Date Unspecified)
  //     NOTE: Strictly separate from Shahapur kit assembly (#11) and distribution (#12).
  // ---------------------------------------------------------------------------
  {
    id: 'activity-29',
    slug: 'mission-bharari-phase-4-prayagraj',
    archiveNumber: 'GF-UN-29',
    title: 'Mission Bharari – Phase 4: Taking Educational Support to Prayagraj',
    subtitle: 'Educational Kit Distribution for 400 Students in Prayagraj, Uttar Pradesh',
    shortTitle: 'Mission Bharari Phase 4 · Prayagraj',
    year: 'unspecified',
    yearDisplay: 'Date Unspecified',
    date: 'Date Not Specified',
    cardDate: 'Date Unspecified',
    location: 'Prayagraj, Uttar Pradesh',
    cardLocation: 'Prayagraj, Uttar Pradesh',
    category: 'Education',
    cardDescription:
      'Expansion of Mission Bharari – Phase 4 to Prayagraj, Uttar Pradesh, providing 400 students with complete educational kits containing school bags, stationery, drawing materials, notebooks, and revision materials.',
    cardKeyStat: '400 Students Reached · Prayagraj',
    cardStatIcon: 'graduation',
    introduction:
      'Extending Mission Bharari – Phase 4 beyond Maharashtra, Garad Foundation reached 400 students in Prayagraj, Uttar Pradesh with comprehensive educational kits. Each kit included school bags, pens, pencils, drawing notebooks, crayons, rulers, notebooks, and revision materials to support everyday learning.',
    seoTitle: 'Mission Bharari – Phase 4: Prayagraj (Uttar Pradesh) — Garad Foundation',
    seoDescription:
      'Archival report on Mission Bharari – Phase 4 educational kit distribution reaching 400 students in Prayagraj, Uttar Pradesh.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Mission Bharari Phase 4 educational support in Prayagraj',
      caption:
        'Mission Bharari – Phase 4: Taking Educational Support to Prayagraj — 400 students in Prayagraj, Uttar Pradesh received complete educational kits.',
      dateRecorded: 'Date not specified in source report',
      locationRecorded: 'Prayagraj, Uttar Pradesh',
      visualMotif: 'education',
      placeholderLabel: 'Archival Photograph Pending · Prayagraj',
      safeguardingNote:
        'Official event photographs and exact distribution date are not specified in the source record.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Mission Bharari Phase 4 in Prayagraj',
      caption: 'Complete educational kits delivered to 400 students in Prayagraj, Uttar Pradesh.',
      locationRecorded: 'Prayagraj, Uttar Pradesh',
      visualMotif: 'education',
      placeholderLabel: 'Prayagraj, UP · 400 Students',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: 'Date Not Specified',
        subtitle: 'Not recorded in source report',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Prayagraj',
        subtitle: 'Uttar Pradesh',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Students Reached',
        title: '400 Students',
        subtitle: 'Complete learning & revision kits',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Initiative',
        title: 'Mission Bharari · Phase 4',
        subtitle: 'Inter-state educational outreach',
        icon: 'book',
      },
    ],
    verifiedMetrics: [
      {
        value: '400',
        label: 'Students Supported',
        sublabel: 'Received full educational kits in Prayagraj, Uttar Pradesh',
        accent: 'forest',
      },
      {
        value: '8 Types',
        label: 'Kit Components',
        sublabel: 'Bags, pens, pencils, drawing books, crayons, rulers, notebooks, revision materials',
        accent: 'terracotta',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Extending Mission Bharari’s Educational Reach Beyond Maharashtra',
      paragraphs: [
        'Access to well-rounded learning supplies—combining everyday notebooks, writing tools, creative drawing materials, and structured revision resources—plays a vital role in helping students stay prepared throughout the school year.',
        'Bringing Mission Bharari – Phase 4 to Prayagraj, Uttar Pradesh marked a meaningful expansion of Garad Foundation’s educational commitment to underserved learners outside its home state.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Comprehensive Educational Kits for 400 Students in Prayagraj',
      paragraphs: [
        'Garad Foundation distributed educational kits to 400 students in Prayagraj, Uttar Pradesh under Mission Bharari – Phase 4.',
        'Each student kit included school bags, pens, pencils, drawing notebooks, crayons, rulers, notebooks, and revision materials—equipping children for both daily coursework and creative expression.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Supporting Holistic Classroom and Creative Learning',
    objectives: [
      {
        id: 'obj-1',
        title: 'Equip 400 Students in Prayagraj',
        description:
          'Provide complete school bags, stationery, notebooks, and revision materials directly to students.',
        icon: 'graduation',
      },
      {
        id: 'obj-2',
        title: 'Support Academic & Creative Growth',
        description:
          'Pair core study notebooks and revision aids with drawing notebooks and crayons.',
        icon: 'book',
      },
      {
        id: 'obj-3',
        title: 'Expand Inter-State Educational Outreach',
        description:
          'Carry Mission Bharari’s student-centred mission to learners in Uttar Pradesh.',
        icon: 'sparkles',
      },
    ],
    implementation: {
      deliveryModel:
        'Direct educational kit distribution in Prayagraj, Uttar Pradesh (documented separately from Shahapur kit assembly and Shahapur distribution)',
    },
    participationDetails: {
      eyebrow: 'Kit Composition',
      heading: 'Materials Provided to Each Student',
      paragraphs: [
        'Educational kits delivered to 400 students in Prayagraj comprised school bags, pens, pencils, drawing notebooks, crayons, rulers, notebooks, and revision materials.',
        'Archival note: The exact distribution date was not specified in the source report and is preserved as unspecified.',
      ],
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        '400 students in Prayagraj, Uttar Pradesh received complete educational kits',
        'Kit contents: school bags, pens, pencils, drawing notebooks, crayons, rulers, notebooks, and revision materials',
        'Documented separately from Mission Bharari – Phase 4 activities in Shahapur',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Education Support Knows No State Boundaries',
      paragraphs: [
        'Reaching 400 students in Prayagraj illustrated how the core framework of Mission Bharari can travel effectively to new regions while maintaining focus on complete, student-ready educational supplies.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Mission Bharari Phase 4 distribution in Prayagraj',
        caption:
          'Mission Bharari – Phase 4 (Prayagraj, Uttar Pradesh) — 400 students equipped with school bags, stationery, and revision materials.',
        locationRecorded: 'Prayagraj, Uttar Pradesh',
        visualMotif: 'education',
        placeholderLabel: 'Archival Slot · Prayagraj Outreach',
        safeguardingNote:
          'Placeholder awaiting official event photographs; exact distribution date is unspecified in the source record.',
      },
    ],
    relatedActivitySlugs: [
      'mission-bharari-phase-4-shahapur-distribution',
      'mission-bharari-phase-4-kit-assembly',
      'mission-bharari-phase-1',
    ],
  },

  // ---------------------------------------------------------------------------
  // 15. Kolam Art Workshop (1 November 2026 — Location Unspecified)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-30',
    slug: 'kolam-art-workshop-2026',
    archiveNumber: 'GF-26-30',
    title: 'Kolam Art Workshop – Celebrating Tradition Through Creativity',
    subtitle: 'Hands-On Traditional South Indian Kolam Art Session Facilitated by Akash Kale',
    shortTitle: 'Kolam Art Workshop 2026',
    year: calculateFinancialYear('1 November 2026'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('1 November 2026')),
    date: '1 November 2026',
    cardDate: '1 November 2026',
    location: 'Location Not Specified',
    cardLocation: '',
    category: 'Language & Culture',
    cardDescription:
      'Cultural art workshop facilitated by Akash Kale on 1 November 2026, introducing approximately 25 participants to the traditional South Indian art of Kolam.',
    cardKeyStat: '~25 Participants · Akash Kale',
    cardStatIcon: 'award',
    introduction:
      'On 1 November 2026, Garad Foundation organised the Kolam Art Workshop – Celebrating Tradition Through Creativity, facilitated by Akash Kale. Approximately 25 participants explored the traditional South Indian geometric art form of Kolam through guided hands-on practice.',
    seoTitle: 'Kolam Art Workshop (2026) — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s Kolam Art Workshop on 1 November 2026 facilitated by Akash Kale with approximately 25 participants.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Kolam Art Workshop facilitated by Akash Kale',
      caption:
        'Kolam Art Workshop (1 November 2026) — Approximately 25 participants learning traditional South Indian Kolam art with facilitator Akash Kale.',
      dateRecorded: '1 November 2026',
      locationRecorded: 'Location not specified in source report',
      visualMotif: 'culture',
      placeholderLabel: 'Archival Photograph Pending · Kolam Workshop',
      safeguardingNote:
        'Official event photographs and venue location are not specified in the source record.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Kolam Art Workshop 2026',
      caption: 'Traditional South Indian Kolam art workshop facilitated by Akash Kale.',
      dateRecorded: '1 November 2026',
      visualMotif: 'culture',
      placeholderLabel: '1 Nov 2026 · ~25 Participants',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '1 November 2026',
        subtitle: 'FY 2026–2027',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Not Specified',
        subtitle: 'Venue not recorded in source',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Participants',
        title: 'Approx. 25 Learners',
        subtitle: 'Hands-on cultural session',
        icon: 'users',
      },
      {
        id: 'meta-facilitator',
        eyebrow: 'Facilitator',
        title: 'Akash Kale',
        subtitle: 'Traditional Kolam art guidance',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '~25',
        label: 'Participants',
        sublabel: 'Approximate cohort size recorded in source report',
        accent: 'forest',
      },
      {
        value: 'Akash Kale',
        label: 'Workshop Facilitator',
        sublabel: 'Guided hands-on South Indian Kolam practice',
        accent: 'terracotta',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Preserving Living Folk Art Forms Through Active Participation',
      paragraphs: [
        'Traditional Indian art forms such as South Indian Kolam carry centuries of mathematical symmetry, mindfulness, and cultural storytelling, yet urban routines offer few opportunities to learn them directly.',
        'Hosting an intimate, guided workshop allowed participants to appreciate cross-regional Indian heritage while engaging in calming, hands-on creative expression.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Guided Exploration of Traditional South Indian Kolam Art',
      paragraphs: [
        'On 1 November 2026, facilitator Akash Kale led approximately 25 participants through the foundational patterns, rhythm, and creative structure of traditional South Indian Kolam art.',
        'Participants practised designing balanced dot-and-line motifs by hand, discovering both the artistic elegance and the quiet concentration inherent in the tradition.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Celebrating Regional Heritage and Creative Mindfulness',
    objectives: [
      {
        id: 'obj-1',
        title: 'Introduce Traditional Kolam Art',
        description:
          'Familiarise participants with the heritage and craft of traditional South Indian Kolam.',
        icon: 'sparkles',
      },
      {
        id: 'obj-2',
        title: 'Encourage Hands-On Artistic Practice',
        description:
          'Provide direct, guided creation under facilitator Akash Kale in a small-group setting.',
        icon: 'award',
      },
      {
        id: 'obj-3',
        title: 'Foster Cross-Regional Cultural Appreciation',
        description:
          'Broaden community engagement with India’s diverse traditional visual art forms.',
        icon: 'heart',
      },
    ],
    implementation: {
      deliveryModel: 'Guided hands-on cultural art workshop facilitated by Akash Kale',
    },
    partners: [
      {
        name: 'Akash Kale',
        role: 'Workshop Facilitator — Traditional South Indian Kolam Art',
      },
    ],
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Approximately 25 participants engaged in traditional South Indian Kolam art on 1 November 2026',
        'Facilitated by Akash Kale',
        'Archival note: venue location was not specified in the source report',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Tradition Stays Alive When Practised Together',
      paragraphs: [
        'An attentive cohort of approximately 25 learners discovering Kolam together showed how traditional arts continue to resonate deeply when shared with warmth, patience, and skilled facilitation.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Kolam Art Workshop facilitated by Akash Kale',
        caption:
          'Kolam Art Workshop (1 November 2026) — Approximately 25 participants guided by Akash Kale.',
        dateRecorded: '1 November 2026',
        visualMotif: 'culture',
        placeholderLabel: 'Archival Slot · Kolam Art Workshop',
        safeguardingNote:
          'Placeholder awaiting official event photographs; venue location is unspecified in the source record.',
      },
    ],
    relatedActivitySlugs: [
      'abhivyakta-2026',
      'eco-friendly-ganpati-making-workshop-2025',
      'marathi-rajbhasha-divas-spardha',
    ],
  },

  // ---------------------------------------------------------------------------
  // 16. Youth Leadership Training Program (YLTP) 2026 — Thane West (15 November 2026)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-31',
    slug: 'youth-leadership-training-program-2026',
    archiveNumber: 'GF-26-31',
    title: 'Youth Leadership Training Program (YLTP) 2026 – Discover the Leader Within You',
    subtitle: 'Free Leadership, Communication and Decision-Making Programme for Ages 18–30 in Thane West',
    shortTitle: 'YLTP 2026 · Thane West',
    year: calculateFinancialYear('15 November 2026'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('15 November 2026')),
    date: '15 November 2026',
    cardDate: '15 November 2026',
    location: 'Wamanrao Oka Blood Centre Hall, Thane West, Maharashtra',
    cardLocation: 'Thane West, Maharashtra',
    category: 'Youth Development',
    cardDescription:
      'Free youth leadership training programme at Wamanrao Oka Blood Centre Hall, Thane West for approximately 25 young people aged 18–30, focusing on leadership, communication, confidence-building, and decision-making.',
    cardKeyStat: '~25 Youth (18–30 Yrs) · Free',
    cardStatIcon: 'award',
    introduction:
      'On 15 November 2026, Garad Foundation conducted the Youth Leadership Training Program (YLTP) 2026 – Discover the Leader Within You at Wamanrao Oka Blood Centre Hall, Thane West. Offered free of cost, the programme engaged approximately 25 young people aged 18 to 30 years in leadership, communication, confidence-building, and decision-making.',
    seoTitle: 'Youth Leadership Training Program (YLTP) 2026 — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s free Youth Leadership Training Program (YLTP) 2026 for approximately 25 young people aged 18–30 at Wamanrao Oka Blood Centre Hall, Thane West on 15 November 2026.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Youth Leadership Training Program (YLTP) 2026 in Thane West',
      caption:
        'Youth Leadership Training Program (YLTP) 2026 (15 November 2026) — Approximately 25 young adults (18–30 years) at Wamanrao Oka Blood Centre Hall, Thane West.',
      dateRecorded: '15 November 2026',
      locationRecorded: 'Wamanrao Oka Blood Centre Hall, Thane West, Maharashtra',
      visualMotif: 'culture',
      placeholderLabel: 'Archival Photograph Pending · YLTP 2026',
      safeguardingNote:
        'Official event photographs for YLTP 2026 (15 November 2026) are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for YLTP 2026 in Thane West',
      caption: 'Free leadership training programme for approximately 25 young people aged 18–30.',
      dateRecorded: '15 November 2026',
      locationRecorded: 'Thane West, Maharashtra',
      visualMotif: 'culture',
      placeholderLabel: 'Thane West · YLTP 2026',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '15 November 2026',
        subtitle: 'FY 2026–2027',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Venue',
        title: 'Wamanrao Oka Blood Centre Hall',
        subtitle: 'Thane West, Maharashtra',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Participants',
        title: 'Approx. 25 Youth',
        subtitle: 'Age group: 18–30 years',
        icon: 'users',
      },
      {
        id: 'meta-access',
        eyebrow: 'Access Model',
        title: 'Free Programme',
        subtitle: 'Open youth development training',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '~25',
        label: 'Young Adults Trained',
        sublabel: 'Approximate cohort aged 18–30 years',
        accent: 'forest',
      },
      {
        value: '18–30 Yrs',
        label: 'Participant Age Group',
        sublabel: 'Students, early professionals, and young changemakers',
        accent: 'terracotta',
      },
      {
        value: 'Free',
        label: 'Participation Fee',
        sublabel: 'Accessible leadership development without cost barriers',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Helping Young Adults Navigate Pivotal Early-Career and Civic Years',
      paragraphs: [
        'Between the ages of 18 and 30, young people make formative academic, career, and civic choices that demand clear communication, self-belief, and thoughtful decision-making.',
        'By keeping YLTP 2026 completely free of charge, Garad Foundation ensured that motivated young people could access structured leadership mentorship regardless of financial background.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Focused Cohort Training in Leadership and Decision-Making',
      paragraphs: [
        'Hosted at Wamanrao Oka Blood Centre Hall in Thane West on 15 November 2026, YLTP 2026 convened approximately 25 participants aged 18 to 30 years.',
        'The programme centred on four practical capacities: discovering personal leadership potential, communicating with clarity, building grounded self-confidence, and making sound, responsible decisions.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Unlocking Personal Potential in Young Adults',
    objectives: [
      {
        id: 'obj-1',
        title: 'Build Personal Leadership',
        description:
          'Encourage participants aged 18–30 to recognise and exercise everyday leadership in work and community life.',
        icon: 'award',
      },
      {
        id: 'obj-2',
        title: 'Strengthen Communication & Confidence',
        description:
          'Develop clear expression and self-assurance through interactive cohort learning.',
        icon: 'mic',
      },
      {
        id: 'obj-3',
        title: 'Improve Practical Decision-Making',
        description:
          'Equip young adults with grounded habits for evaluating choices and taking ownership.',
        icon: 'check',
      },
    ],
    implementation: {
      fundingModel: 'Free programme offered at zero cost to participants',
      deliveryModel: 'In-person youth training cohort at Wamanrao Oka Blood Centre Hall, Thane West',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Approximately 25 young people (aged 18–30 years) participated on 15 November 2026',
        'Offered completely free of charge at Wamanrao Oka Blood Centre Hall, Thane West',
        'Core focus areas: leadership, communication, confidence-building, and decision-making',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Accessible Leadership Training Multiplies Civic Energy',
      paragraphs: [
        'Continuing Garad Foundation’s youth leadership series into 2026 showed strong interest among young adults seeking reflective, practical spaces to build confidence and leadership readiness without financial barriers.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for YLTP 2026 at Wamanrao Oka Blood Centre Hall, Thane West',
        caption:
          'Youth Leadership Training Program (YLTP) 2026 (15 November 2026) — Approximately 25 young adults (18–30 years) in Thane West.',
        dateRecorded: '15 November 2026',
        locationRecorded: 'Wamanrao Oka Blood Centre Hall, Thane West',
        visualMotif: 'culture',
        placeholderLabel: 'Archival Slot · YLTP 2026',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 15 November 2026.',
      },
    ],
    relatedActivitySlugs: [
      'youth-leadership-development-workshop-2025',
      'communication-skills-training-field-facilitators-pali',
      'time-management-self-discipline-session',
    ],
  },

  // ---------------------------------------------------------------------------
  // 17. Communication Skills Training for Field Facilitators — Pali (Date Unspecified)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-32',
    slug: 'communication-skills-training-field-facilitators-pali',
    archiveNumber: 'GF-UN-32',
    title: 'Strengthening the Changemakers – Communication Skills Training for Field Facilitators',
    subtitle: 'Train-the-Trainer Workshop Under Kishori Vikas Prakalp, Seva Sahayog Foundation in Pali',
    shortTitle: 'Field Facilitator Training, Pali',
    year: 'unspecified',
    yearDisplay: 'Date Unspecified',
    date: 'Date Not Specified',
    cardDate: 'Date Unspecified',
    location: 'Pali, Maharashtra',
    cardLocation: 'Pali, Maharashtra',
    category: 'Youth Development',
    secondaryCategories: ['Education'],
    cardDescription:
      'Train-the-Trainer communication workshop in Pali, Maharashtra under Seva Sahayog Foundation’s Kishori Vikas Prakalp, equipping more than 60 field facilitators in effective communication, active listening, and adolescent engagement.',
    cardKeyStat: '>60 Field Facilitators Trained',
    cardStatIcon: 'users',
    introduction:
      'In Pali, Maharashtra, Garad Foundation conducted Strengthening the Changemakers—a Train-the-Trainer communication skills workshop under the Kishori Vikas Prakalp of Seva Sahayog Foundation. More than 60 field facilitators participated in strengthening effective communication, confident expression, active listening, and meaningful connection with adolescents.',
    seoTitle: 'Strengthening the Changemakers — Field Facilitator Training, Pali — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s Train-the-Trainer communication skills workshop for more than 60 field facilitators in Pali, Maharashtra under Kishori Vikas Prakalp, Seva Sahayog Foundation.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Communication Skills Training for Field Facilitators in Pali',
      caption:
        'Strengthening the Changemakers (Pali, Maharashtra) — More than 60 field facilitators trained under Kishori Vikas Prakalp, Seva Sahayog Foundation.',
      dateRecorded: 'Date not specified in source report',
      locationRecorded: 'Pali, Maharashtra',
      visualMotif: 'education',
      placeholderLabel: 'Archival Photograph Pending · Pali Training',
      safeguardingNote:
        'Official event photographs and exact training date are not specified in the source record.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for field facilitator communication training in Pali',
      caption: 'Train-the-Trainer communication workshop for more than 60 field facilitators in Pali.',
      locationRecorded: 'Pali, Maharashtra',
      visualMotif: 'education',
      placeholderLabel: 'Pali · >60 Field Facilitators',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: 'Date Not Specified',
        subtitle: 'Not recorded in source report',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Pali, Maharashtra',
        subtitle: 'Train-the-Trainer setting',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Participants',
        title: 'More than 60',
        subtitle: 'Field facilitators trained',
        icon: 'users',
      },
      {
        id: 'meta-partner',
        eyebrow: 'Programme Context',
        title: 'Kishori Vikas Prakalp',
        subtitle: 'Seva Sahayog Foundation',
        icon: 'heart',
      },
    ],
    verifiedMetrics: [
      {
        value: '60+',
        label: 'Field Facilitators Trained',
        sublabel: 'More than 60 frontline facilitators engaged in Pali',
        accent: 'forest',
      },
      {
        value: 'ToT',
        label: 'Training Model',
        sublabel: 'Train-the-Trainer capacity building for adolescent outreach',
        accent: 'terracotta',
      },
      {
        value: '4 Skills',
        label: 'Communication Pillars',
        sublabel: 'Effective expression, confidence, active listening, adolescent rapport',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Investing in Frontline Facilitators Multiplies Grassroots Impact',
      paragraphs: [
        'Field facilitators working closely with adolescent girls serve as trusted mentors, listeners, and guides in their communities. The quality of their communication directly shapes how safely and openly adolescents engage in development programmes.',
        'Through a Train-the-Trainer approach under Seva Sahayog Foundation’s Kishori Vikas Prakalp, strengthening over 60 facilitators created a ripple effect extending to every adolescent group they guide.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Train-the-Trainer Communication Skills Workshop in Pali',
      paragraphs: [
        'Conducted in Pali, Maharashtra under the Kishori Vikas Prakalp of Seva Sahayog Foundation, the training brought together more than 60 field facilitators.',
        'The workshop focused on four practical competencies: effective communication, confident expression, active listening, and building genuine, trusting connections with adolescents in field settings.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Equipping Mentors Who Guide Adolescents Every Day',
    objectives: [
      {
        id: 'obj-1',
        title: 'Enhance Effective Communication',
        description:
          'Sharpen clarity and confident expression for facilitators leading community and adolescent sessions.',
        icon: 'mic',
      },
      {
        id: 'obj-2',
        title: 'Deepen Active Listening',
        description:
          'Strengthen empathetic, attentive listening skills essential when working with adolescents.',
        icon: 'heart',
      },
      {
        id: 'obj-3',
        title: 'Build Meaningful Adolescent Connections',
        description:
          'Support facilitators in fostering safe, respectful rapport under Kishori Vikas Prakalp.',
        icon: 'users',
      },
    ],
    implementation: {
      deliveryModel:
        'Train-the-Trainer communication workshop in Pali, Maharashtra under Kishori Vikas Prakalp, Seva Sahayog Foundation',
    },
    partners: [
      {
        name: 'Seva Sahayog Foundation (Kishori Vikas Prakalp)',
        role: 'Programme partner for the Train-the-Trainer workshop in Pali, Maharashtra',
      },
    ],
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'More than 60 field facilitators trained in Pali, Maharashtra',
        'Conducted as a Train-the-Trainer workshop under Kishori Vikas Prakalp, Seva Sahayog Foundation',
        'Focused on effective communication, confident expression, active listening, and building meaningful connections with adolescents',
        'Archival note: exact training date was not specified in the source report',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Empowering Facilitators Strengthens Entire Communities',
      paragraphs: [
        'Supporting frontline facilitators who already carry deep community trust is one of the highest-leverage ways to strengthen youth work. Active listening and confident expression equip these changemakers to create safer, more responsive spaces for adolescents.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Communication Skills Training for Field Facilitators in Pali',
        caption:
          'Strengthening the Changemakers (Pali, Maharashtra) — Train-the-Trainer communication workshop for more than 60 field facilitators.',
        locationRecorded: 'Pali, Maharashtra',
        visualMotif: 'education',
        placeholderLabel: 'Archival Slot · Pali Facilitator Training',
        safeguardingNote:
          'Placeholder awaiting official event photographs; exact training date is unspecified in the source record.',
      },
    ],
    relatedActivitySlugs: [
      'communication-skills-public-speaking-workshop',
      'time-management-self-discipline-session',
      'shivshala-panvel',
    ],
  },

  // ---------------------------------------------------------------------------
  // 18. Time Management & Self-Discipline Session (Date & Location Unspecified)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-33',
    slug: 'time-management-self-discipline-session',
    archiveNumber: 'GF-UN-33',
    title: 'Building Better Habits – Time Management and Self-Discipline Session',
    subtitle: 'Practical Life-Skills Session for Approximately 80 Adolescent Girls',
    shortTitle: 'Time Management & Self-Discipline',
    year: 'unspecified',
    yearDisplay: 'Date Unspecified',
    date: 'Date Not Specified',
    cardDate: 'Date Unspecified',
    location: 'Location Not Specified',
    cardLocation: '',
    category: 'Youth Development',
    secondaryCategories: ['Women & Health Awareness'],
    cardDescription:
      'Focused life-skills session engaging approximately 80 adolescent girls in practical time management, setting priorities, daily consistency, and building self-discipline.',
    cardKeyStat: '~80 Adolescent Girls',
    cardStatIcon: 'users',
    introduction:
      'Building Better Habits brought together approximately 80 adolescent girls for an interactive session centred on time management and self-discipline. Participants explored how setting clear priorities, practising daily consistency, and building steady personal routines support both academic progress and personal growth.',
    seoTitle: 'Building Better Habits — Time Management & Self-Discipline Session — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s life-skills session on time management and self-discipline for approximately 80 adolescent girls.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Building Better Habits time management and self-discipline session',
      caption:
        'Building Better Habits — Time management and self-discipline session engaging approximately 80 adolescent girls.',
      dateRecorded: 'Date not specified in source report',
      locationRecorded: 'Location not specified in source report',
      visualMotif: 'education',
      placeholderLabel: 'Archival Photograph Pending · Life-Skills Session',
      safeguardingNote:
        'Official event photographs, exact date, and venue are not specified in the source record.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for time management and self-discipline session',
      caption: 'Life-skills session for approximately 80 adolescent girls.',
      visualMotif: 'education',
      placeholderLabel: 'Youth Development · ~80 Adolescent Girls',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: 'Date Not Specified',
        subtitle: 'Not recorded in source report',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Not Specified',
        subtitle: 'Venue not recorded in source',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Participants',
        title: 'Approx. 80 Girls',
        subtitle: 'Adolescent life-skills cohort',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Focus Area',
        title: 'Youth Development',
        subtitle: 'Time management & discipline',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '~80',
        label: 'Adolescent Girls Reached',
        sublabel: 'Approximate participation recorded in source report',
        accent: 'forest',
      },
      {
        value: '4 Habits',
        label: 'Core Focus Areas',
        sublabel: 'Time management, priorities, consistency, self-discipline',
        accent: 'terracotta',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Practical Daily Structure Supports Adolescent Confidence',
      paragraphs: [
        'Adolescent girls often balance school studies, family responsibilities, and personal aspirations while navigating limited structured guidance on organising their time effectively.',
        'Learning practical methods to set priorities and sustain small, consistent habits helps young learners stay focused, reduce everyday stress, and move steadily toward their goals.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'Guided Reflection on Priorities, Consistency and Self-Discipline',
      paragraphs: [
        'Approximately 80 adolescent girls took part in the interactive session exploring how everyday routines shape long-term outcomes.',
        'Discussions focused on practical time management, distinguishing urgent and important priorities, building sustainable daily consistency, and strengthening self-discipline in studies and personal life.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Cultivating Steady, Empowering Personal Routines',
    objectives: [
      {
        id: 'obj-1',
        title: 'Practise Intentional Time Management',
        description:
          'Introduce clear, relatable approaches for planning study and daily responsibilities.',
        icon: 'check',
      },
      {
        id: 'obj-2',
        title: 'Clarify Personal Priorities',
        description:
          'Help adolescent girls identify what matters most and allocate focus deliberately.',
        icon: 'sparkles',
      },
      {
        id: 'obj-3',
        title: 'Encourage Consistency & Self-Discipline',
        description:
          'Highlight how small, regular daily habits build lasting confidence and progress.',
        icon: 'heart',
      },
    ],
    implementation: {
      deliveryModel:
        'Interactive adolescent life-skills session focused on time management, prioritisation, consistency, and self-discipline',
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Approximately 80 adolescent girls participated in the session',
        'Focused on time management, setting priorities, consistency, and self-discipline',
        'Archival note: exact date and venue were not specified in the source report',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Small Daily Habits Build Long-Term Independence',
      paragraphs: [
        'When self-discipline is framed as an empowering tool rather than a rigid rule, adolescent learners engage with curiosity and practical motivation—translating simple prioritisation habits into calmer, more purposeful daily routines.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Building Better Habits time management and self-discipline session',
        caption:
          'Building Better Habits — Time management and self-discipline session for approximately 80 adolescent girls.',
        visualMotif: 'education',
        placeholderLabel: 'Archival Slot · Habits & Discipline Session',
        safeguardingNote:
          'Placeholder awaiting official event photographs; date and venue are unspecified in the source record.',
      },
    ],
    relatedActivitySlugs: [
      'communication-skills-training-field-facilitators-pali',
      'youth-leadership-development-workshop-2025',
      'menstrual-hygiene-awareness',
    ],
  },

  // ---------------------------------------------------------------------------
  // 19. Shivshala — Panvel (Date Unspecified)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-34',
    slug: 'shivshala-panvel',
    archiveNumber: 'GF-UN-34',
    title: 'Shivshala – Learning Leadership Through the Wisdom of Chhatrapati Shivaji Maharaj',
    subtitle: 'Experiential Youth Leadership Session in Panvel in Collaboration with Seva Sahayog',
    shortTitle: 'Shivshala, Panvel',
    year: 'unspecified',
    yearDisplay: 'Date Unspecified',
    date: 'Date Not Specified',
    cardDate: 'Date Unspecified',
    location: 'Panvel, Maharashtra',
    cardLocation: 'Panvel, Maharashtra',
    category: 'Youth Development',
    secondaryCategories: ['Education'],
    cardDescription:
      'Interactive Shivshala session in Panvel in collaboration with Seva Sahayog, engaging approximately 160 students through the "Save the Team" activity to build self-leadership, ownership, strategic thinking, teamwork, and decision-making.',
    cardKeyStat: '~160 Students · Seva Sahayog',
    cardStatIcon: 'award',
    introduction:
      'In Panvel, Maharashtra, Garad Foundation collaborated with Seva Sahayog to conduct Shivshala for approximately 160 students. Anchored in leadership lessons from the life and wisdom of Chhatrapati Shivaji Maharaj, the interactive session featured the experiential "Save the Team" activity to cultivate self-leadership, ownership, strategic thinking, teamwork, and decision-making.',
    seoTitle: 'Shivshala – Panvel Leadership Session — Garad Foundation',
    seoDescription:
      'Archival report on Garad Foundation’s Shivshala leadership session in Panvel for approximately 160 students in collaboration with Seva Sahayog.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Shivshala leadership session in Panvel',
      caption:
        'Shivshala in Panvel — Approximately 160 students exploring leadership and teamwork through the "Save the Team" activity in collaboration with Seva Sahayog.',
      dateRecorded: 'Date not specified in source report',
      locationRecorded: 'Panvel, Maharashtra',
      visualMotif: 'culture',
      placeholderLabel: 'Archival Photograph Pending · Shivshala Panvel',
      safeguardingNote:
        'Official event photographs and exact session date are not specified in the source record.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Shivshala in Panvel',
      caption: 'Experiential leadership session for approximately 160 students in Panvel.',
      locationRecorded: 'Panvel, Maharashtra',
      visualMotif: 'culture',
      placeholderLabel: 'Panvel · ~160 Students',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: 'Date Not Specified',
        subtitle: 'Not recorded in source report',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Panvel, Maharashtra',
        subtitle: 'In-person student session',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Participants',
        title: 'Approx. 160 Students',
        subtitle: 'Featured "Save the Team" exercise',
        icon: 'users',
      },
      {
        id: 'meta-partner',
        eyebrow: 'Collaboration',
        title: 'Seva Sahayog',
        subtitle: 'Joint youth leadership session',
        icon: 'heart',
      },
    ],
    verifiedMetrics: [
      {
        value: '~160',
        label: 'Students Engaged',
        sublabel: 'Approximate student cohort in Panvel',
        accent: 'forest',
      },
      {
        value: 'Save the Team',
        label: 'Signature Activity',
        sublabel: 'Experiential challenge building strategy and teamwork',
        accent: 'terracotta',
      },
      {
        value: '5 Capacities',
        label: 'Leadership Skills',
        sublabel: 'Self-leadership, ownership, strategy, teamwork, decision-making',
        accent: 'forest',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Need & Rationale',
      heading: 'Experiencing Strategic Leadership Through Team Problem-Solving',
      paragraphs: [
        'Leadership principles become genuinely memorable for students when they are tested through collaborative problem-solving rather than presented solely as theory.',
        'Drawing inspiration from the strategic foresight and collective ethos of Chhatrapati Shivaji Maharaj, Shivshala creates hands-on simulations where students practice ownership, calm judgement, and mutual trust.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'The "Save the Team" Challenge and Leadership Reflection in Panvel',
      paragraphs: [
        'Organised in Panvel in collaboration with Seva Sahayog, the Shivshala session engaged approximately 160 students in participatory leadership learning.',
        'Through the interactive "Save the Team" activity and debriefing discussions, students explored self-leadership, taking ownership, strategic thinking, collaborative teamwork, and timely decision-making inspired by the wisdom of Chhatrapati Shivaji Maharaj.',
      ],
    },
    objectivesSectionEyebrow: 'Core Objectives',
    objectivesSectionHeading: 'Translating Historical Wisdom into Practical Student Leadership',
    objectives: [
      {
        id: 'obj-1',
        title: 'Build Self-Leadership & Ownership',
        description:
          'Encourage students to take personal responsibility for their choices and contributions within a group.',
        icon: 'sparkles',
      },
      {
        id: 'obj-2',
        title: 'Strengthen Strategic Thinking & Decisions',
        description:
          'Use the "Save the Team" exercise to practise clear thinking and decision-making under challenge.',
        icon: 'award',
      },
      {
        id: 'obj-3',
        title: 'Deepen Collaborative Teamwork',
        description:
          'Demonstrate how mutual support and coordinated effort overcome shared obstacles.',
        icon: 'users',
      },
    ],
    implementation: {
      deliveryModel:
        'Experiential leadership session featuring the "Save the Team" activity, delivered in Panvel in collaboration with Seva Sahayog',
    },
    partners: [
      {
        name: 'Seva Sahayog',
        role: 'Collaborating organisation for Shivshala in Panvel',
      },
    ],
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Approximately 160 students participated in Shivshala in Panvel',
        'Featured the experiential "Save the Team" activity building self-leadership, ownership, strategic thinking, teamwork, and decision-making',
        'Delivered in collaboration with Seva Sahayog',
        'Archival note: exact session date was not specified in the source report',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Leadership Lessons Come Alive in Shared Challenges',
      paragraphs: [
        'Watching approximately 160 students collaborate through "Save the Team" showed how experiential exercises quickly reveal the value of listening, ownership, and calm strategy—bringing the leadership wisdom of Chhatrapati Shivaji Maharaj into direct, relatable focus.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Shivshala leadership session in Panvel',
        caption:
          'Shivshala (Panvel) — Approximately 160 students participating in the "Save the Team" leadership activity with Seva Sahayog.',
        locationRecorded: 'Panvel, Maharashtra',
        visualMotif: 'culture',
        placeholderLabel: 'Archival Slot · Shivshala Panvel',
        safeguardingNote:
          'Placeholder awaiting official event photographs; exact session date is unspecified in the source record.',
      },
    ],
    relatedActivitySlugs: [
      'shivshala-bahadoli',
      'youth-leadership-training-program-2026',
      'communication-skills-training-field-facilitators-pali',
    ],
  },

  // ---------------------------------------------------------------------------
  // 20. Project Urja – Portable Solar Light Initiative (10 October 2025 — Mhasroli, Maharashtra)
  // ---------------------------------------------------------------------------
  {
    id: 'activity-35',
    slug: 'project-urja-portable-solar-light-initiative',
    archiveNumber: 'GF-25-35',
    title: 'Project Urja – Bringing Safe, Sustainable Solar Lighting to Tribal Communities',
    subtitle: 'Project Urja – Portable Solar Light Initiative',
    shortTitle: 'Project Urja – Portable Solar Light',
    year: calculateFinancialYear('10 October 2025'),
    yearDisplay: formatFinancialYearLabel(calculateFinancialYear('10 October 2025')),
    date: '10 October 2025',
    cardDate: '10 October 2025',
    location: 'Mhasroli, Maharashtra',
    cardLocation: 'Mhasroli, Maharashtra',
    category: 'Community Welfare',
    secondaryCategories: ['Education', 'Environment'],
    categoryDisplayLabel: 'Project / Community Development / Renewable Energy',
    cardDescription:
      'Youth-led renewable energy and community development project introducing compact, portable solar lighting systems and energy awareness across tribal areas, reaching 1,040 students across 20 schools.',
    cardKeyStat: '1,040 Students · 20 Schools',
    cardStatIcon: 'leaf',
    introduction:
      'In many tribal and rural communities, reliable electricity and safe evening lighting remain everyday challenges that affect both household wellbeing and children’s ability to study after sunset. Through Project Urja – Portable Solar Light Initiative, Garad Foundation introduced practical, portable solar lighting solutions and solar energy awareness in tribal communities, reaching 1,040 students across 20 schools.',
    seoTitle: 'Project Urja – Portable Solar Light Initiative (2025) — Garad Foundation',
    seoDescription:
      'Archival project report on Garad Foundation’s Project Urja – Portable Solar Light Initiative on 10 October 2025 in Mhasroli, Maharashtra, bringing safe, sustainable solar lighting and energy awareness to 1,040 students across 20 schools.',
    heroImage: {
      imagePath: null,
      alt: 'Archival placeholder for Project Urja – Portable Solar Light Initiative in Mhasroli, Maharashtra',
      caption:
        'Project Urja – Bringing Safe, Sustainable Solar Lighting to Tribal Communities (10 October 2025, Mhasroli, Maharashtra) — 1,040 students reached across 20 schools.',
      dateRecorded: '10 October 2025',
      locationRecorded: 'Mhasroli, Maharashtra',
      visualMotif: 'environment',
      placeholderLabel: 'Archival Photograph Pending · Project Urja',
      safeguardingNote:
        'Official event photographs for Project Urja (10 October 2025, Mhasroli, Maharashtra) are awaiting archival upload.',
    },
    cardImage: {
      imagePath: null,
      alt: 'Archival card placeholder for Project Urja portable solar light initiative',
      caption: 'Portable solar lighting and clean energy awareness reaching 1,040 students across 20 schools.',
      dateRecorded: '10 October 2025',
      locationRecorded: 'Mhasroli, Maharashtra',
      visualMotif: 'environment',
      placeholderLabel: 'Mhasroli · 1,040 Students · 20 Schools',
    },
    metadataCards: [
      {
        id: 'meta-date',
        eyebrow: 'Date',
        title: '10 October 2025',
        subtitle: 'FY 2025–2026',
        icon: 'calendar',
      },
      {
        id: 'meta-location',
        eyebrow: 'Location',
        title: 'Mhasroli, Maharashtra',
        subtitle: 'Tribal and rural communities covered',
        icon: 'map-pin',
      },
      {
        id: 'meta-reach',
        eyebrow: 'Verified Reach',
        title: '1,040 Students',
        subtitle: 'Across 20 schools',
        icon: 'users',
      },
      {
        id: 'meta-category',
        eyebrow: 'Focus Area',
        title: 'Community & Renewable Energy',
        subtitle: 'Portable solar lighting initiative',
        icon: 'award',
      },
    ],
    verifiedMetrics: [
      {
        value: '1,040',
        label: 'Students Reached',
        sublabel: 'Engaged across tribal and rural school communities',
        accent: 'forest',
      },
      {
        value: '20',
        label: 'Schools Covered',
        sublabel: 'Participated in solar light and clean-energy outreach',
        accent: 'terracotta',
      },
    ],
    needAndRationale: {
      id: 'need-and-rationale',
      eyebrow: 'Bringing Light Through Innovation',
      heading: 'Why Safe Evening Lighting Matters for Tribal and Rural Families',
      paragraphs: [
        'In many tribal and rural communities, lack of access to reliable electricity makes daily life difficult, especially after dark. Without dependable lighting, children struggle to study safely at night and families often depend on traditional methods that are both unsafe and unhealthy.',
        'Garad Foundation initiated Project Urja to create a meaningful change—making safe, clean, and sustainable lighting accessible to communities in need.',
      ],
    },
    whatWeDid: {
      id: 'what-we-did',
      eyebrow: 'Programme Delivery',
      heading: 'A Practical Solution for Local Needs',
      paragraphs: [
        'Working closely with young volunteers, the Foundation designed a simple, practical portable solar lighting system tailored to real ground realities. Rather than introducing complicated devices that could easily break down or remain unused, volunteers focused on modifying existing solar solutions into compact, lightweight, and durable units suited for local conditions.',
        'Each unit is easy to carry, easy to use, and dependable in areas with limited power supply. Alongside making these solar systems available, Project Urja conducted energy awareness sessions in communities and across 20 schools—reaching 1,040 students—so learners and families understood the benefits of solar energy and how to charge and care for their devices properly.',
      ],
    },
    objectivesSectionEyebrow: 'Key Highlights',
    objectivesSectionHeading: 'Practical Innovation, Clean Energy and Youth Ownership',
    objectives: [
      {
        id: 'obj-1',
        title: 'Customised Solar Devices',
        description:
          'Existing solar solutions were modified to make them compact, durable, and well suited for local tribal community use.',
        icon: 'sparkles',
      },
      {
        id: 'obj-2',
        title: 'Portable and Easy to Use',
        description:
          'Lightweight lights were designed for easy carrying and everyday usability in areas with limited power supply.',
        icon: 'check',
      },
      {
        id: 'obj-3',
        title: 'Energy Awareness',
        description:
          'Community and school sessions helped recipients understand solar energy benefits alongside proper charging and maintenance.',
        icon: 'book',
      },
      {
        id: 'obj-4',
        title: 'Youth-Led Innovation',
        description:
          'Young volunteers were actively involved in adapting, developing, and implementing practical solutions on the ground.',
        icon: 'users',
      },
    ],
    implementation: {
      deliveryModel:
        'Youth-led adaptation of portable solar lighting systems paired with clean-energy and maintenance awareness across 20 schools',
    },
    participationDetails: {
      eyebrow: 'Creating a Meaningful Impact',
      heading: 'Education Support, Healthier Homes and Community Empowerment',
      paragraphs: [
        'For many students across the 20 participating schools, a reliable solar light provides brighter, safer evening study conditions, supporting continuity in learning without straining eyes in dim or smoky rooms.',
        'Reducing dependence on harmful traditional lighting fuels also contributes to healthier living conditions inside rural homes, while showing how community-driven problem solving can nurture confidence, clean-energy habits, and lasting self-reliance.',
      ],
    },
    outputs: {
      sidebarTitle: 'Documented Outputs',
      items: [
        'Conducted on 10 October 2025 in Mhasroli, Maharashtra',
        '1,040 students reached across 20 schools',
        'Customised existing solar solutions into compact, lightweight, durable portable lights for tribal communities',
        'Conducted awareness sessions on solar energy benefits, proper charging, and care',
        'Engaged youth volunteers directly in modifying and implementing local clean-energy solutions',
      ],
    },
    reflection: {
      eyebrow: 'Field Reflection',
      heading: 'Innovation That Makes a Difference',
      paragraphs: [
        'Project Urja stands as an example of how simple, thoughtful ideas can solve real problems on the ground. It proves that innovation does not need to be complicated—just practical, purposeful, and driven by a genuine commitment to making a difference.',
      ],
    },
    gallery: [
      {
        imagePath: null,
        alt: 'Archival slot for Project Urja portable solar light initiative in Mhasroli, Maharashtra',
        caption:
          'Project Urja – Portable Solar Light Initiative (10 October 2025, Mhasroli, Maharashtra) — Bringing safe, sustainable solar lighting and energy awareness to 1,040 students across 20 schools.',
        dateRecorded: '10 October 2025',
        locationRecorded: 'Mhasroli, Maharashtra',
        visualMotif: 'environment',
        placeholderLabel: 'Archival Slot · Project Urja',
        safeguardingNote:
          'Placeholder awaiting official event photographs from 10 October 2025 in Mhasroli, Maharashtra.',
      },
    ],
    relatedActivitySlugs: [
      'mission-bharari-phase-4-shahapur-distribution',
      'raincoat-distribution-kev-vikramgad',
      'eco-friendly-ganpati-making-schools-2026',
    ],
  },
];
