/* Zolid website concept: content. Copy is the English master from "Zolid — Before & After, version 05".
   Figures are provisional until Augusto confirms them. */
const IMG = '../img/';

const FIGURES = [
  ['13+', 'Years of experience'],
  ['2,100+', 'Projects'],
  ['350+', 'Clients'],
  ['80+', 'Industries']
];

const CAPS = [
  {
    k: 'product-development', n: 'Product Development', short: 'Product development',
    line: 'From early concepts to functional products ready for testing and further development.',
    h1: 'Develop a product around the requirements that matter.',
    intro: 'We combine industrial design, mechanical engineering and the relevant technical disciplines to turn concepts into functional prototypes.',
    support: ['Concept development', 'Engineering', 'Prototyping and testing', 'Preparation for manufacturing, where agreed'],
    ex: ['masi', 'esda'], proof: ['esda', 'phone', 'masi'], cta: 'Book a call',
    seo: 'Industrial Product Development | Zolid'
  },
  {
    k: 'custom-engineering', n: 'Custom Engineering Solutions', short: 'Custom engineering',
    line: 'Specialised machines and systems developed around your technical requirements.',
    h1: 'When off-the-shelf equipment is not suitable, we develop custom machines and systems around your operational constraints.',
    intro: '',
    support: ['Requirements assessment', 'Mechanical and electromechanical development', 'Integration and testing', 'Implementation, where required'],
    ex: ['rack', 'rebar-counter'], proof: ['rack', 'rebar-counter'], cta: 'Discuss your engineering challenge',
    seo: 'Custom Machine & System Development | Zolid'
  },
  {
    k: 'technology-integration', n: 'Technology Integration', short: 'Technology integration',
    line: 'Functional solutions that bring mechanics, electronics and software together.',
    h1: 'Bring your technology into a functional system or demonstrator.',
    intro: 'We combine mechanics, electronics and software according to the project requirements.',
    support: ['Interactive demonstrators', 'System integration', 'Functional testing'],
    ex: ['tech-simulator', 'tech-display'], proof: ['tech-display', 'tech-simulator'], cta: 'Book a call',
    seo: 'Technology Integration & Demonstrators | Zolid'
  },
  {
    k: 'research-development', n: 'Research & Development', short: 'Research and development',
    line: 'Experimentation, prototyping and validation for new technical challenges.',
    h1: 'Explore and validate new technical possibilities.',
    intro: 'We develop physical prototypes and specialised testing setups to evaluate performance against agreed requirements.',
    support: ['Proof-of-concept development', 'Test equipment', 'Iteration and validation, within the agreed scope'],
    ex: ['miru', 'totem'], proof: ['miru', 'totem'], cta: 'Book a call',
    seo: 'Engineering Research & Development | Zolid'
  }
];

/* projects: k, name, capability, group (filter), card line, lead, credit, images, selected-case fields */
const PROJECTS = [
  {
    k: 'masi', n: 'MASI', cap: 'product-development', sel: true,
    metric: ['10 days', 'to a working ventilator prototype'],
    card: 'Ventilator development and manufacturing during COVID-19 in Peru. Zolid contributed to a collaborative effort; 275 ventilators were delivered to the Peruvian government.',
    line: 'Ventilator development and manufacturing during COVID-19.',
    credit: 'Collaborative project',
    challenge: 'During COVID-19 in Peru, the MASI team needed to develop a ventilator under urgent time and manufacturing constraints.',
    solution: 'Zolid contributed to the multidisciplinary development and manufacturing effort.',
    results: [['10 days', 'to a working prototype'], ['275', 'ventilators delivered by the project team']],
    img: ['masi-1', 'masi-0', 'masi-2', 'masi-3', 'masi-5'], pos: ['50% 50%', '50% 45%']
  },
  {
    k: 'miru', n: 'MIRU', cap: 'research-development', sel: true,
    metric: ['10% to 90%', 'satisfactory yield'],
    card: 'Development of electrochromic glass technology: yield rose from 10% to 90%, assembly time fell by 43% and particle count by 67%.',
    line: 'Development of new electrochromic technology.',
    challenge: 'Develop and optimise electrochromic glass technology. Initial assembly took 53 minutes and satisfactory yield was 10%.',
    solution: 'Zolid developed the glass technology and built a portable laboratory to adapt to the working environment and support the project.',
    results: [['10% to 90%', 'satisfactory yield'], ['−43%', 'assembly time, 53 to 30 minutes'], ['−67%', 'particle count, 12 to 4 in a 30 × 30 cm test area']],
    img: ['miru-0', 'miru-2', 'miru-1', 'miru-3', 'miru-4'], pos: ['50% 42%', '50% 50%']
  },
  {
    k: 'rack', n: 'Electromechanical Rack System', cap: 'custom-engineering', sel: true,
    metric: ['2 months', 'from concept to operational system'],
    card: 'A custom electromechanical rack for a bank’s 19th-floor LED screen in a seismically active country, engineered for a 600 kg design load with 11 safety sensors.',
    line: 'Custom-built system developed in a two-month sprint.',
    challenge: 'A bank needed an LED screen rack for the 19th floor of its headquarters, in a seismic region.',
    solution: 'Zolid developed the rack for the specified load and integrated 11 safety sensors.',
    results: [['2 months', 'to an operational system'], ['600 kg', 'design load'], ['11', 'safety sensors']],
    img: ['rack-0', 'rack-1', 'rack-4', 'rack-2', 'rack-3'], pos: ['50% 50%', '50% 40%']
  },
  { k: 'tech-simulator', n: 'Tech Simulator', cap: 'technology-integration', grp: 'technology',
    line: 'Portable aluminium cabin showcasing automotive glass technologies.',
    lead: 'A portable aluminium cabin for demonstrating automotive glass technologies, including switchable glass, head-up displays and ambient lighting.',
    img: ['tech-simulator-0', 'tech-simulator-1', 'tech-simulator-2', 'tech-simulator-3', 'tech-simulator-4'] },
  { k: 'tech-display', n: 'Tech Display V1', cap: 'technology-integration', grp: 'technology',
    line: 'Portable wireless display for switchable glass technology.',
    lead: 'A portable wireless display showcasing switchable glass technology, with a simple on and off interface and a detachable module.',
    img: ['tech-display-0', 'tech-display-1', 'tech-display-2', 'tech-display-3', 'tech-display-4'] },
  { k: 'rebar-counter', n: 'Rebar Counter', cap: 'custom-engineering', grp: 'engineering',
    line: 'Image-capture device for automatically counting bundles of construction rebars.',
    lead: 'A device that uses image capture to count bundles of construction rebars automatically and integrates with warehouse management software.',
    img: ['rebar-counter-0', 'rebar-counter-1', 'rebar-counter-2', 'rebar-counter-3'] },
  { k: 'totem', n: 'Totem Tech Display', cap: 'research-development', grp: 'technology',
    line: 'Portable integrated platform for benchmarking and demonstrating glass technologies.',
    lead: 'A portable all-in-one platform for benchmarking and demonstrating glass technologies, with multi-voltage capability.',
    img: ['totem-0', 'totem-1', 'totem-2', 'totem-3'] },
  { k: 'esda', n: 'Esda', cap: 'product-development', grp: 'product', credit: 'By Lorenzo Bouroncle',
    line: 'Customisable electric violin with interchangeable bridge materials.',
    lead: 'A customisable electric violin with a replaceable bridge for exploring different sound characteristics.',
    img: ['esda-0', 'esda-1', 'esda-2', 'esda-3'] },
  { k: 'phone', n: 'Conceptual Phone', cap: 'product-development', grp: 'product', concept: true,
    line: 'Wired phone concept encouraging more deliberate listening and speaking.',
    lead: 'A wired phone concept that encourages more deliberate conversations, through one-at-a-time listening or speaking.',
    img: ['phone-0', 'phone-1', 'phone-2', 'phone-3'] },
  { k: 'layo', n: 'Layo Mall Mascot', cap: '', grp: 'artistic', credit: 'With Jaime Álvarez',
    line: 'Sculptural project for Real Plaza Puruchuco.',
    lead: 'A sculptural project for Real Plaza Puruchuco, in collaboration with Jaime Álvarez.',
    img: ['layo-0', 'layo-1', 'layo-2'] },
  { k: 'dress', n: '3D Printed Dress', cap: '', grp: 'artistic', credit: 'With Genaro Rivas',
    line: 'Modular 3D-printed garment combining fashion and digital fabrication.',
    lead: 'A modular 3D-printed garment combining fashion and digital fabrication, in collaboration with Genaro Rivas.',
    img: ['dress-0', 'dress-1', 'dress-2', 'dress-3'] }
];
const OTHER_ORDER = ['tech-simulator', 'tech-display', 'rebar-counter', 'totem', 'esda', 'phone', 'layo', 'dress'];
const GROUPS = [['all', 'All'], ['technology', 'Technology'], ['engineering', 'Engineering'], ['product', 'Product'], ['artistic', 'Artistic']];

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
  ['rack-2.jpg', 'The electromechanical rack installed on site']
];
