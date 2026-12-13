/* Zolid website concept: content. Copy is the English master from "Zolid — Before & After, version 05",
   with the changes from "Adjustments_Zolid_Web" (Dec 2026). Figures are provisional until Augusto confirms them. */
const IMG = '../img/';

const FIGURES = [
  ['13+', 'Years of experience'],
  ['2,100+', 'Projects'],
  ['350+', 'Clients'],
  ['80+', 'Industries']
];
const STATS = [...FIGURES, ['15', 'Countries']];

const CAPS = [
  {
    k: 'product-development', n: 'Product Development', short: 'Product development', img: 'svc-product',
    line: 'From early concepts to functional products ready for testing and further development.',
    h1: 'Develop a product around the requirements that matter.',
    intro: 'We combine industrial design, mechanical engineering and the relevant technical disciplines to turn concepts into functional prototypes.',
    support: ['Concept development', 'Engineering', 'Prototyping and testing', 'Preparation for manufacturing, where agreed'],
    ex: ['masi', 'violin'], exl: [['masi', 'MASI'], ['violin', 'Electric Violin'], ['phone', 'Conceptual Phone']],
    cta: 'Book a call', seo: 'Industrial Product Development | Zolid',
    hero: ['pd-hero', 'The MASI ventilator taken apart into its enclosure, screen, electronics and pneumatic module'],
    relH: 'Selected product development projects.',
    rel: [
      { k: 'violin', n: 'Electric Violin', img: 'pd-violin', credit: 'By Lorenzo Bouroncle' },
      { k: 'phone', n: 'Conceptual Phone', img: 'pd-phone' },
      { k: 'masi', n: 'MASI', img: 'pd-masi', credit: 'Collaborative project' }
    ],
    proc: { h: 'From concept to production.', steps: [
      ['pd-1', 'Concept', 'Define requirements and feasibility.'],
      ['pd-2', 'Development', 'Develop the technical solution.'],
      ['pd-3', 'Validation', 'Prototype, test and refine.'],
      ['pd-4', 'Production', 'Prepare for manufacturing when required.']
    ] }
  },
  {
    k: 'custom-engineering', n: 'Custom Engineering Solutions', short: 'Custom engineering', img: 'svc-custom',
    line: 'Specialised machines and systems developed around your technical requirements.',
    h1: 'When off-the-shelf equipment is not suitable, we develop custom machines and systems around your operational constraints.',
    intro: '',
    support: ['Requirements assessment', 'Mechanical and electromechanical development', 'Integration and testing', 'Implementation, where required'],
    cols: [
      ['Requirements assessment', 'Understand the technical requirements, constraints and operating environment.'],
      ['Mechanical and electromechanical development', 'Develop the custom mechanism or system around the project requirements.'],
      ['Integration and testing', 'Bring the components together and verify the agreed functionality.'],
      ['Implementation', 'Support installation and commissioning when included in the scope.']
    ],
    ex: ['rack', 'rebar-counter'], exl: [['rack', 'Electromechanical Rack System'], ['rebar-counter', 'Rebar Counter'], ['', 'ECU #2']],
    cta: 'Discuss your engineering challenge', seo: 'Custom Machine & System Development | Zolid',
    hero: ['ce-hero', 'The retractable LED screen with the Zolid logo, lowered in a bank lobby', '50% 50%'],
    relH: 'Selected custom engineering projects.',
    rel: [
      { k: 'rack', n: 'Electromechanical Rack System', line: 'Custom retractable LED screen mechanism.', img: 'ce-rack' },
      { k: 'rebar-counter', n: 'Rebar Counter', line: 'Automated counting of construction rebars.', img: 'ce-rebar' },
      { n: 'Electronic Control Unit (ECU #2)', line: 'Control unit for automotive glass technologies.', img: 'ce-ecu' }
    ],
    proc: { h: 'From assembly to client training.', sub: 'Electromechanical Rack System', steps: [
      ['ce-1', 'Frame assembly', 'Assemble the supporting structure.'],
      ['ce-2', 'Installation', 'Install the mechanism on site.'],
      ['ce-3', 'Screen integration', 'Integrate the LED modules with the rack.'],
      ['ce-4', 'Implementation', 'Put the installed system into operation.'],
      ['ce-5', 'Client training', 'Guide users through safe operation.']
    ] },
    close: ['Looking for a custom engineering solution?', 'Book a 15-minute call with our founder to discuss your project.', 'Book a 15-minute call']
  },
  {
    k: 'technology-integration', n: 'Technology Integration', short: 'Technology integration', img: 'svc-tech',
    line: 'Functional solutions that bring mechanics, electronics and software together.',
    h1: 'Bring your technology into a functional system or demonstrator.',
    intro: 'We combine mechanics, electronics and software according to the project requirements.',
    support: ['Interactive demonstrators', 'System integration', 'Functional testing'],
    ex: ['tech-simulator', 'tech-display'], exl: [['tech-display', 'Tech Display V1'], ['', 'Tech Display V2'], ['tech-simulator', 'Cabin Tech Simulator']],
    cta: 'Book a call', seo: 'Technology Integration & Demonstrators | Zolid',
    hero: ['ti-hero', 'Five black technology demonstrators built by Zolid, lined up in a dark studio'],
    relH: 'Related projects.',
    rel: [
      { k: 'tech-display', n: 'Tech Display V1', line: 'Portable wireless display for switchable glass technology.', img: 'g-tech-display' },
      { k: 'tech-simulator', n: 'Tech Simulator', line: 'Portable aluminium cabin showcasing automotive glass technologies.', img: 'g-tech-simulator' },
      { k: 'totem', n: 'Totem Tech Display', line: 'Modular display platform for technology demonstrations and system integration.', img: 'g-totem' }
    ],
    proc: { h: 'From concept to final result.', sub: 'A structured process to turn your idea into a working demonstrator.', arrows: true, steps: [
      ['ti-1', 'Sketch', 'Exploring the idea, defining the architecture and key elements.'],
      ['ti-2', 'Concept', 'Translating the idea into a feasible concept and layout.'],
      ['ti-3', 'Prototype', 'Building and validating a functional prototype.'],
      ['ti-4', 'Final result', 'A refined, integrated demonstrator ready for testing, evaluation and use.']
    ] }
  },
  {
    k: 'research-development', n: 'Research & Development', short: 'Research and development', img: 'svc-rnd',
    line: 'Experimentation, prototyping and validation for new technical challenges.',
    h1: 'Explore and validate new technical possibilities.',
    intro: 'We develop physical prototypes and specialised testing setups to evaluate performance against agreed requirements.',
    support: ['Proof-of-concept development', 'Test equipment', 'Iteration and validation, within the agreed scope'],
    ex: ['miru', 'totem'], exl: [['miru', 'MIRU'], ['totem', 'Totem Tech Display'], ['', 'ECU #1']],
    cta: 'Book a call', seo: 'Engineering Research & Development | Zolid',
    hero: ['rd-hero', 'Two engineers inspecting an electrochromic glass panel lit from behind', '50% 40%'],
    relH: 'Related projects.',
    rel: [
      { k: 'miru', n: 'MIRU', line: 'Development and validation of electrochromic glass processes.', img: 'rd-miru' }
    ],
    proc: { h: 'From research to implementation.', sub: 'Understanding the challenge, testing possibilities and implementing solutions under real operating conditions.', steps: [
      ['rd-1', 'Research & assessment', 'Analyse the existing process and identify technical challenges.'],
      ['rd-2', 'Experimentation & testing', 'Conduct trials to understand defects and evaluate solutions.'],
      ['rd-3', 'Solution development', 'Develop and refine specialised equipment and technical solutions.'],
      ['rd-4', 'Implementation & validation', 'Integrate and validate changes under real operating conditions.']
    ] }
  }
];

/* projects: k, name, capability, group (filter), card line, lead, credit, images, selected-case fields.
   g = the grid picture (dark product masters, one tone); sel = the 4:5 card on the projects page */
const PROJECTS = [
  {
    k: 'masi', n: 'MASI', cap: 'product-development', sel: 'sel-masi',
    metric: ['10 days', 'To develop a working ventilator prototype.'],
    body: 'Ventilator development and manufacturing during COVID-19 in Peru. Zolid contributed to a collaborative effort that delivered <b>275 ventilators</b> to the Peruvian government.',
    card: 'Ventilator development and manufacturing during COVID-19 in Peru. Zolid contributed to a collaborative effort that delivered 275 ventilators to the Peruvian government.',
    line: 'Ventilator development and manufacturing during COVID-19.',
    credit: 'Collaborative project',
    challenge: 'During COVID-19 in Peru, the MASI team needed to develop a ventilator under urgent time and manufacturing constraints.',
    solution: 'Zolid contributed to the multidisciplinary development and manufacturing effort, from the first working prototype to series production.',
    results: [['10 days', 'to a working prototype'], ['275', 'ventilators delivered by the project team']],
    hero: 'cs-masi-hero', gal: ['masi-2', 'masi-3', 'cs-masi-parts', 'masi-0'],
    pubs: [
      ['ReVista, Harvard', 'MASI: the Peruvian ventilator', 'https://revista.drclas.harvard.edu/masi-the-peruvian-ventilator'],
      ['PUCP Repository', 'MASI project record, with Zolid Design among the partners', 'https://repositorio.pucp.edu.pe/index/handle/123456789/186930'],
      ['Andina', 'MASI mechanical ventilator receives authorisation for manufacturing and use', 'https://andina.pe/ingles/noticia-coronavirus-ventilador-mecanico-masi-obtiene-autorizacion-fabricacion-y-uso-802160.aspx'],
      ['RPP', 'The delivery of the 275 MASI ventilators to the Ministry of Health', 'https://rpp.pe/peru/actualidad/coronavirus-en-peru-proyecto-masi-burocracia-y-crisis-politica-causaron-que-el-minsa-tardara-en-recoger-ventiladores-mecanicos-noticia-1313373'],
      ['PUCP Punto Edu', 'PUCP researchers publish an article about MASI in an Elsevier journal', 'https://puntoedu.pucp.edu.pe/en/pucp-pride/masi-ventilators-pucp-researchers-publish-an-article-about-this-project-in-a-journal-by-elsevier/']
    ],
    img: ['masi-1', 'masi-0', 'masi-2', 'masi-3', 'masi-5'], pos: ['50% 50%', '50% 45%']
  },
  {
    k: 'miru', n: 'MIRU', cap: 'research-development', sel: 'sel-miru',
    metric: ['10% to 90%', 'Increase in satisfactory production yield.'],
    body: 'Development of electrochromic glass technology, reducing assembly time by <b>43%</b> and particle count by <b>67%</b>.',
    card: 'Development of electrochromic glass technology: yield rose from 10% to 90%, assembly time fell by 43% and particle count by 67%.',
    line: 'Development of new electrochromic technology.',
    challenge: 'Develop and optimise electrochromic glass technology. Initial assembly took 53 minutes and satisfactory yield was 10%.',
    solution: 'Zolid developed the glass technology and built a portable laboratory to adapt to the working environment and support the project.',
    results: [['10% to 90%', 'satisfactory yield'], ['−43%', 'assembly time, 53 to 30 minutes'], ['−67%', 'particle count, 12 to 4 in a 30 × 30 cm test area']],
    hero: 'miru-2', gal: ['miru-1', 'miru-3', 'miru-4', 'rd-2'],
    pubs: [
      ['Business Wire', 'Miru working to scale dynamic electrochromic window technology in collaboration with Glaston', 'https://www.businesswire.com/news/home/20250128718666/en/Miru-Working-to-Scale-Dynamic-Electrochromic-Window-Technology-in-Collaboration-with-Glaston'],
      ['Glass on Web', 'Glaston and Miru join forces to advance electrochromic window technology', 'https://www.glassonweb.com/news/glaston-and-miru-join-forces-advance-electrochromic-window-technology']
    ],
    img: ['miru-0', 'miru-2', 'miru-1', 'miru-3', 'miru-4'], pos: ['50% 42%', '50% 50%']
  },
  {
    k: 'rack', n: 'Electromechanical Rack System', cap: 'custom-engineering', sel: 'sel-rack',
    metric: ['2 months', 'From concept to operational system.'],
    body: 'A custom electromechanical rack for a bank’s 19th-floor LED screen in a seismically active country, engineered for a <b>600 kg design load</b> with <b>11 safety sensors</b>.',
    card: 'A custom electromechanical rack for a bank’s 19th-floor LED screen in a seismically active country, engineered for a 600 kg design load with 11 safety sensors.',
    line: 'Custom-built system developed in a two-month sprint.',
    challenge: 'A bank needed an LED screen rack for the 19th floor of its headquarters, in a seismic region.',
    solution: 'Zolid developed the rack for the specified load, integrated 11 safety sensors, installed it on site and trained the client’s team.',
    results: [['2 months', 'to an operational system'], ['600 kg', 'design load'], ['11', 'safety sensors']],
    hero: 'cs-rack-hero', gal: ['ce-1', 'ce-2', 'ce-3', 'ce-5'],
    pubs: [],
    img: ['rack-0', 'rack-1', 'rack-4', 'rack-2', 'rack-3'], pos: ['50% 50%', '50% 40%']
  },
  { k: 'tech-simulator', n: 'Tech Simulator', cap: 'technology-integration', grp: 'technology', g: 'g-tech-simulator',
    line: 'Portable aluminium cabin showcasing automotive glass technologies.',
    lead: 'A portable aluminium cabin for demonstrating automotive glass technologies, including switchable glass, head-up displays and ambient lighting.',
    img: ['tech-simulator-0', 'tech-simulator-1', 'tech-simulator-2', 'tech-simulator-3', 'tech-simulator-4'] },
  { k: 'violin', n: 'Electric Violin', cap: 'product-development', grp: 'product', credit: 'By Lorenzo Bouroncle', g: 'g-violin',
    line: 'Customisable electric violin with interchangeable bridge materials.',
    lead: 'A customisable electric violin with a replaceable bridge for exploring different sound characteristics.',
    img: ['esda-0', 'esda-1', 'esda-2', 'esda-3'] },
  { k: 'tech-display', n: 'Tech Display V1', cap: 'technology-integration', grp: 'technology', g: 'g-tech-display',
    line: 'Portable wireless display for switchable glass technology.',
    lead: 'A portable wireless display showcasing switchable glass technology, with a simple on and off interface and a detachable module.',
    img: ['tech-display-0', 'tech-display-1', 'tech-display-2', 'tech-display-3', 'tech-display-4'] },
  { k: 'rebar-counter', n: 'Rebar Counter', cap: 'custom-engineering', grp: 'engineering', g: 'g-rebar',
    line: 'Image-capture device for automatically counting bundles of construction rebars.',
    lead: 'A device that uses image capture to count bundles of construction rebars automatically and integrates with warehouse management software.',
    img: ['rebar-counter-0', 'rebar-counter-1', 'rebar-counter-2', 'rebar-counter-3'] },
  { k: 'totem', n: 'Totem Tech Display', cap: 'research-development', grp: 'technology', g: 'g-totem',
    line: 'Portable integrated platform for benchmarking and demonstrating glass technologies.',
    lead: 'A portable all-in-one platform for benchmarking and demonstrating glass technologies, with multi-voltage capability.',
    img: ['totem-0', 'totem-1', 'totem-2', 'totem-3'] },
  { k: 'phone', n: 'Conceptual Phone', cap: 'product-development', grp: 'product', concept: true, g: 'g-phone',
    line: 'Wired phone concept encouraging more deliberate listening and speaking.',
    lead: 'A wired phone concept that encourages more deliberate conversations, through one-at-a-time listening or speaking.',
    img: ['phone-0', 'phone-1', 'phone-2', 'phone-3'] },
  { k: 'layo', n: 'Layo Mall Mascot', cap: '', grp: 'artistic', credit: 'With Jaime Álvarez', g: 'g-layo',
    line: 'Sculptural project for Real Plaza Puruchuco.',
    lead: 'A sculptural project for Real Plaza Puruchuco, in collaboration with Jaime Álvarez.',
    img: ['layo-0', 'layo-1', 'layo-2'] },
  { k: 'dress', n: '3D Printed Dress', cap: '', grp: 'artistic', credit: 'With Genaro Rivas', g: 'g-dress', gpos: '50% 25%',
    line: 'Modular 3D-printed garment combining fashion and digital fabrication.',
    lead: 'A modular 3D-printed garment combining fashion and digital fabrication, in collaboration with Genaro Rivas.',
    img: ['dress-0', 'dress-1', 'dress-2', 'dress-3'] }
];
const OTHER_ORDER = ['tech-simulator', 'violin', 'tech-display', 'rebar-counter', 'totem', 'phone', 'layo', 'dress'];
const GROUPS = [['all', 'All'], ['technology', 'Technology'], ['engineering', 'Engineering'], ['product', 'Product'], ['artistic', 'Artistic']];

const TEAM = {
  founder: { n: 'Augusto Berg Acosta', r: 'Founder & CEO', d: 'Engineering & Product Development', y: '13+ years of experience', img: 'team-augusto' },
  crew: [
    { n: 'Javier Chang', r: 'Head of Electronics & Programming', y: '30+ years of experience', img: 'team-javier' },
    { n: 'Felipe Ferrer', r: 'Head of Architecture & Environments', y: '20+ years of experience', img: 'team-felipe' },
    { n: 'Toshiro Tabuchi', r: 'Lead Mechanical Engineer', y: '13+ years of experience', img: 'team-toshiro' },
    { n: 'Juan Manuel', r: 'Role to be confirmed', y: '', img: '' }
  ]
};

const ADV = [
  ['Personalized Solutions', 'Your requirements determine the solution, not an existing catalogue.'],
  ['Full Dedication', 'A dedicated team of specialists focused on your project’s specific technical needs.'],
  ['Founder Involvement', 'Work directly with the founder throughout the development process.'],
  ['Reliable Delivery Times', 'Clear milestones, agreed timelines and direct communication throughout your project.']
];

const STEPS = [
  ['Assess', 'Understand requirements, constraints and feasibility; agree on the scope and next step.'],
  ['Develop and validate', 'Combine the required disciplines, build prototypes and test against agreed requirements.'],
  ['Manufacture', 'Prepare and build the validated solution when manufacturing is in scope.', true],
  ['Implement', 'Integrate, install and verify the agreed functions when implementation is required.', true]
];
const STAGES = [
  ['Assessment', 'We assess the requirements, operating environment and feasibility to define the right scope.'],
  ['Development', 'We develop and test solutions through the relevant design and engineering disciplines.'],
  ['Manufacturing', 'When required, we coordinate agreed fabrication, assembly and integration.'],
  ['Implementation', 'When required, we support integration, installation and verification in the intended environment.']
];

const FAQ = [
  ['Do I need a finished design?', 'No. We can start with an idea, a defined problem or existing technical documentation.'],
  ['Can you improve an existing system?', 'Yes. We assess your existing product or machine and identify what needs to be improved.'],
  ['Can I hire Zolid for one stage?', 'Depending on the requirements, we can support a specific stage or a wider development scope.'],
  ['How much will my project cost?', 'We quote according to requirements, complexity and deliverables. If more assessment is needed, we agree on that step first.'],
  ['How long will it take?', 'We define a realistic timeline once we understand your requirements, scope and technical complexity.']
];

const FORM = {
  industry: ['Manufacturing', 'Automotive & mobility', 'Medical technology', 'Electronics & technology', 'Energy', 'Exhibitions & events', 'Other'],
  need: ['New product', 'Custom machine or system', 'Technology demonstrator', 'Prototype or testing system', 'Improve an existing solution', 'Not defined yet', 'Other'],
  stage: ['Early idea', 'Defined requirements', 'Existing design or prototype', 'Existing product or system', 'Not defined yet'],
  timeline: ['As soon as possible', 'Within 1–3 months', 'Within 3–6 months', 'Flexible', 'Not defined yet']
};
const EMAIL = 'info@zoliddesign.com';

/* The cabin, stage by stage: five aligned stills of the same cabin (Website/hero-codex). */
const CABIN = [
  { f: 'stage/s1-sketch.jpg', n: 'Concept sketch', s: 'Sketch' },
  { f: 'stage/s2-wire.jpg', n: 'Wireframe', s: 'Wireframe' },
  { f: 'stage/s3-cad.jpg', n: 'CAD model', s: 'CAD' },
  { f: 'stage/s4-proto.jpg', n: 'Prototype', s: 'Prototype' },
  { f: 'stage/s5-built.jpg', n: 'Built', s: 'Built' }
];
/* one picture per step of the method: the cabin as a sketch and taken apart, then two real projects */
const STEP_IMG = [
  ['stage/s1-sketch.jpg', 'The cabin as a first concept sketch'],
  ['stage/exploded.jpg', 'The cabin taken apart into its frame, panels and modules'],
  ['masi-1.jpg', 'MASI ventilators on the production line'],
  ['ce-3.jpg', 'Technicians integrating the LED modules with the rack on site']
];
