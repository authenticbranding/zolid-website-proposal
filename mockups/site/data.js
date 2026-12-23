/* Zolid website: content. English master copy from "Zolid_Website_Revised FINAL" (22 Dec 2026).
   Only approved, public projects live here. Pictures come from the client's Drive folder. */
const IMG = '../img/';
const EMAIL = 'info@zolid.pe';
const LINKEDIN = 'https://www.linkedin.com/company/zolid-design/';
const LANGS = [['en', 'EN', 'English'], ['es', 'ES', 'Spanish'], ['de', 'DE', 'German'], ['it', 'IT', 'Italian'], ['nl', 'NL', 'Dutch']];

/* Where we have worked: x and y are percentages of the map. s = side the label sits on, dy = a small vertical shift where labels are close. Peru lights up first. */
const PLACES = [
  ['Peru', 23.94, 65.69, 'l'], ['Bolivia', 27.48, 70.93, 'b'], ['Brazil', 32.64, 67.15, 'r'], ['Costa Rica', 21.17, 50.95, 'l'],
  ['Mexico', 16.14, 41.22, 'l'], ['USA', 18.59, 29.2, 'l'], ['Canada', 20.14, 16.88, 'l'], ['Spain', 46.11, 28.31, 'l', 2],
  ['France', 47.8, 23.71, 'l', 1], ['Belgium', 48.44, 20.5, 'l', -3], ['Germany', 49.99, 20.21, 'r', -5], ['Switzerland', 49.42, 23.55, 'r', -2],
  ['Italy', 50.7, 26.43, 'r', 2], ['Finland', 53.42, 11.53, 'r'], ['China', 77.72, 32.24, 'r']
];

/* The cabin film (transparent): img/cabin.webm. from and hold are seconds: where a stage starts to appear and where it is complete.
   f is the still of that stage, used with reduced motion and in browsers that cannot show a transparent film. */
const CABIN = [
  { f: 'cabin-drawing', n: 'Technical drawing', from: 0, hold: 0.8 },
  { f: 'cabin-model', n: '3D model', from: 1.35, hold: 3.3 },
  { f: 'cabin-built', n: 'Finished cabin', from: 3.9, hold: 8.4 }
];

/* Projects.
   sel: a selected project. k: the page address. img: card picture. hero: page picture [file, ratio, alt].
   card: caption on the card. facts: label and value. body: blocks of the page, in order.
     { h, p: [] }        text, with an optional heading
     { h, list: [[t, x]] } named parts under one heading
     { pair: [] }          two versions side by side: [title, [text], file, alt]
     { results: [] }     [before, after, label] or [figure, label]
     { row: [] }         pictures at one shared height: [file, ratio, caption, alt]; file '' reserves the place
   links: press, [source, title, url]; a string reserves the place. */
const PROJECTS = [
  {
    k: 'electrochromic-glass-demonstrator', n: 'Electrochromic Glass Demonstrator', sel: true, with: 'Working with scientists',
    img: 'glass-sq', alt: 'Two people inspecting a backlit panel of electrochromic glass in a dark room', hero: ['glass-sq', 1],
    card: 'The challenge was to assemble electrochromic glass faster without compromising quality. We developed custom equipment to improve both.',
    res: [['53 → 30', 'minutes per assembly'], ['10% → 90%', 'satisfactory yield']],
    facts: [['Glass technology', 'Developed by the team of scientists']],
    body: [
      { p: ['A team of scientists was developing glass that changes transparency when an electrical signal is applied. Assembling each demonstrator took 53 minutes, and only one in ten met the team’s quality standards.',
        'We spent time with the scientists and technicians to understand how the glass behaved and where they were running into difficulties during assembly. Having worked with automotive glass, we could share what we’d learned about handling and assembling it.'] },
      { row: [['glass-rig', 1.3333, 'Assembly equipment', 'Wheeled aluminium stand with an angled support for glass and a black tray underneath'], ['glass-assembly', 1.3333, 'The equipment in use', 'Technician in a face shield working on a glass panel held on the stand']] },
      { p: ['We developed equipment for their process and built a portable laboratory to create the working conditions they needed in the space available.',
        'By the end, each assembly took 30 minutes and nine out of ten met the required standards. The particle count dropped from 12 to 4 in a 30 × 30 cm test area.'] },
      { results: [['53', '30', 'minutes per assembly'], ['10%', '90%', 'satisfactory yield'], ['12', '4', 'particles in a 30 × 30 cm test area']] },
      { row: [['glass-panel', 1.3333, 'Electrochromic glass demonstrator', 'Electrochromic glass panel lit from its edges in the dark'], ['', 1.3333, 'Portable laboratory']] }
    ]
  },
  {
    k: 'masi-mechanical-ventilator', n: 'MASI Mechanical Ventilator', sel: true, with: 'Working with medical professionals',
    img: 'masi-sq', alt: 'Production hall with long rows of tables holding finished MASI ventilators', hero: ['masi-sq', 1],
    card: 'During the COVID-19 pandemic, we helped develop and manufacture ventilators locally to address Peru’s urgent shortage.',
    res: [['10 days', 'to a working prototype'], ['275', 'ventilators delivered to the Peruvian government']],
    facts: [['Results', 'Achieved by the whole project team']],
    body: [
      { p: ['During the COVID-19 pandemic, Peru faced a shortage of mechanical ventilators. Hospitals needed equipment urgently, and importing it was difficult.',
        'We joined medical professionals, researchers, engineers and other companies working to produce ventilators locally. The circumstances influenced decisions right down to the enclosure, the screen and the controls. The enclosure had to be simple to make, the screen easy to install and the controls robust.'] },
      { row: [['masi-units', 1.7778, 'Ventilators in production', 'Two stainless steel MASI ventilators in front of a long row of units'], ['masi-production', 1.7773, 'Assembling the units', 'Technician in a mask assembling MASI ventilators on a long workbench']] },
      { p: ['We contributed to development and manufacturing from the first working prototype through to series production. Together, the project team produced a working prototype in 10 days and delivered 275 ventilators to the Peruvian government.',
        'MASI is one of the projects we’re most proud to have been part of.'] },
      { results: [['10 days', 'to a working prototype'], ['275', 'ventilators delivered to the Peruvian government']], by: 'Results achieved by the whole project team.' },
      { row: [['masi-delivery', 1.5103, 'Delivery', 'Team member in a hard hat and mask holding a MASI box beside rows of packed ventilators'], ['masi-table', 1.7778, 'Finished ventilators', 'Two MASI ventilators on a workshop table']] }
    ],
    links: [
      ['ReVista, Harvard', 'MASI: the Peruvian ventilator', 'https://revista.drclas.harvard.edu/masi-the-peruvian-ventilator'],
      ['PUCP Repository', 'MASI project record, with Zolid Design among the partners', 'https://repositorio.pucp.edu.pe/index/handle/123456789/186930'],
      ['Andina', 'MASI mechanical ventilator receives authorisation for manufacturing and use', 'https://andina.pe/ingles/noticia-coronavirus-ventilador-mecanico-masi-obtiene-autorizacion-fabricacion-y-uso-802160.aspx'],
      ['RPP', 'The delivery of the 275 MASI ventilators to the Ministry of Health', 'https://rpp.pe/peru/actualidad/coronavirus-en-peru-proyecto-masi-burocracia-y-crisis-politica-causaron-que-el-minsa-tardara-en-recoger-ventiladores-mecanicos-noticia-1313373'],
      ['PUCP Punto Edu', 'PUCP researchers publish an article about MASI in an Elsevier journal', 'https://puntoedu.pucp.edu.pe/en/pucp-pride/masi-ventilators-pucp-researchers-publish-an-article-about-this-project-in-a-journal-by-elsevier/']
    ]
  },
  {
    k: 'retractable-led-screen-mount', n: 'Retractable LED Screen Mount', sel: true, with: 'Working with architects',
    img: 'led-sq', alt: 'Large LED screen showing the Zolid logo, lowered in front of a curved timber wall', hero: ['led-sq', 1],
    card: 'We developed a retractable screen mount for a bank’s 19th-floor meeting room, adapting to seismic risks and existing interiors.',
    res: [['600 kg', 'design load'], ['11', 'safety sensors'], ['2 months', 'to operation']],
    body: [
      { p: ['Once the LED screen was on the wall, the bank realised that people in the front row had to tilt their heads back to see it.',
        'The architects had just finished the room. The client wanted to keep the wall finishes intact.',
        'We assessed the structure, the space behind the wall finishes and the weight the mechanism would need to support. The meeting room was on the 19th floor in a seismically active area, so we also had to account for that in the engineering.'] },
      { row: [['', 1.3333, 'Screen raised'], ['led-lowered', 1.3333, 'Screen lowered to viewing height', 'LED screen switched on in blue with the Zolid logo, lowered in front of a timber wall']] },
      { p: ['We developed a custom electromechanical rack that lowered the screen into a comfortable viewing position. It had a design load of 600 kg and incorporated 11 safety sensors.',
        'Two months later, the system was operational. We trained the bank’s team to use it.'] },
      { results: [['600 kg', 'design load'], ['11', 'safety sensors'], ['2 months', 'to operation']] },
      { row: [['led-mechanism', 0.75, 'Detail of the mechanism', 'Zolid engineer in a hard hat adjusting the motor and frame of the mount'], ['led-side', 1.3333, 'The arms that hold the screen', 'Side view of the screen held away from the wall by two steel arms'], ['led-install', 0.75, 'Installation', 'Technician in a harness working on the mount behind the screen']] }
    ]
  },
  {
    k: 'automotive-tech-simulator', n: 'Automotive Tech Simulator', img: 'sim-card', alt: 'Finished simulator cabin with blue headlights', viewer: true,
    card: 'A single cabin with interchangeable glass roofs.',
    facts: [['Client', 'AGP']],
    body: [
      { p: ['AGP wanted automotive teams to experience different glass technologies from inside a vehicle. Taking a car to every exhibition would have been impractical, especially when the next client wanted to see a different roof or windshield.',
        'We built a modular aluminium cabin. The structure could be lengthened or shortened and individual components changed to fit different glass dimensions.',
        'Before a meeting, the sales team could configure the cabin around the visitor’s interests. Once everyone was inside, the representative could run the demonstration from a tablet.'] },
      { h: 'Inside the cabin', list: [
        ['Head-up display', 'As visitors watched a simulated drive, the speed appeared on the windshield. When the car accelerated on screen, the projected speed changed with it.'],
        ['Solar glass', 'Visitors could sit inside and see what the pattern of solar cells in the roof looked like from the driver’s or passenger’s seat.'],
        ['Switchable glass', 'By adjusting the lighting and the transparency of the roof, the representative could show how much light each type of glass let into the cabin.'],
        ['Ambient lighting', 'Under simulated night conditions, visitors could see lighting patterns in the glass and compare different intensities.'],
        ['Driving simulation', 'The projected surroundings brought the demonstrations together so visitors could experience the technologies during the same journey.']
      ] },
      { h: 'Where it was used', p: ['AGP also used the simulator at its Technology Center in Germany for meetings with automotive clients.'] },
      { grid: [['cabin-drawing', 1.25, 'Technical drawing', 'Line drawing of the cabin structure'], ['cabin-model', 1.25, '3D model', '3D model of the cabin in light grey'], ['cabin-built', 1.25, 'Finished cabin', 'Finished cabin with blue headlights'],
        ['', 1.25, 'Interior'], ['', 1.25, 'Tablet controls'], ['', 1.25, 'Demonstrations']] }
    ]
  },
  {
    k: 'electric-violin', n: 'Electric Violin', img: 'violin-card', alt: 'Musician playing a faceted black electric violin', hero: ['violin-card', 1.5],
    card: 'How does a violin sound with a different bridge?',
    facts: [['Concept and 3D model', 'Lorenzo Bouroncle']],
    body: [
      { p: ['Designer Lorenzo Bouroncle wanted to hear how changing the material of a violin’s bridge would affect its sound. He wanted to try several materials on the same instrument.',
        'Lorenzo brought us his concept and a 3D model. We reviewed how to manufacture it and developed a set of interchangeable bridges. Each material changed the way the strings vibrated. With electrical amplification, Lorenzo could experiment with materials that produced very subtle vibrations.'] },
      { row: [['violin-print', 1.8657, '3D printing the body', 'Violin body being 3D printed under purple light'], ['violin-head', 1.4977, 'Pegbox and strings', 'Hand tuning the pegs of the black violin']] },
      { p: ['We built the instrument, integrated the electronics and completed the assembly and finishing. The work took around three to four weeks. The violin was later presented in Dubai.'] },
      { row: [['violin-play', 1.4185, 'Finished violin', 'Musician holding the finished violin by the neck'], ['', 1.4185, 'Bridges and electronics']] }
    ],
    links: 'Dubai exhibition'
  },
  {
    k: 'tech-display', n: 'Tech Display', img: 'display-card', alt: 'Curved glass sample standing on a slim black electronic unit', hero: ['display-card', 1.4994],
    card: 'Six glass samples and one controller, all in a carry-on.',
    facts: [['Client', 'AGP']],
    body: [
      { p: ['AGP’s sales representatives needed something they could take into a meeting, place on a table and use to demonstrate how their glass worked. It also had to fit in their hand luggage.'] },
      { pair: [
        ['V1 / A display for the road', ['Developed around the opening of an AGP facility in Belgium, the first version had two buttons. Each controlled one half of the glass, so visitors could change its transparency and compare both sides at a glance.'], 'display-v1', 'Tall curved glass in a frame with two round buttons on its base'],
        ['V2 / One unit, up to six samples', ['As AGP introduced more technologies, the team had more samples to present. The original glass was fixed to its electronic unit, so each sample needed its own display.',
          'We changed the way the glass attached to the electronics. Representatives could now travel with a single unit and up to six interchangeable samples. They could decide which ones to show as the conversation unfolded.'], 'display-v2', 'Curved glass sample held upright on a slim electronic unit']
      ] },
      { row: [['', 1.3333, 'Changing the sample', '', 'video'], ['display-milling', 1.3333, 'Milling the housing', 'Black housing part being milled']] }
    ]
  },
  {
    k: 'portable-glass-testing-laboratory', n: 'Portable Glass Testing Laboratory', img: 'lab-card', alt: 'Black testing tower made of stacked modules', hero: ['lab-card', 1.5],
    card: 'A set of tests customers can watch side by side at an exhibition.',
    facts: [['Client', 'AGP']],
    body: [
      { p: ['How much heat gets through this glass? Will it affect a phone signal? What happens when something strikes it?',
        'AGP’s representatives wanted to answer those questions in a meeting or at a trade fair. We built a testing platform they could pack, transport and reassemble at their destination.'] },
      { row: [['lab-set', 4.3233, 'The assembled platform and its modules', 'The assembled tower beside four of its test modules']] },
      { p: ['Depending on the visit, the team could set up comparisons of heat and signal transmission, impact resistance, reflections and optical performance. Customers could watch different samples go through the same test.'] },
      { row: [['lab-optics', 1.9251, 'Optical module', 'Camera lens pointing at an inclined glass sample on a black base'], ['lab-module', 1.4191, 'A single module, closed', 'Closed black module with a row of controls']] },
      { row: [['', 2.4, 'Packed unit'], ['', 2.4, 'Comparative tests']] }
    ]
  },
  {
    k: '3d-printed-dress', n: '3D-Printed Dress', img: 'dress-card', alt: 'Model wearing the black, white and purple dress made of printed pieces', hero: ['dress-worn', 0.8639],
    card: 'A dress assembled from individually printed pieces and tiny connectors.',
    facts: [['Fashion designer', 'Genaro Rivas']],
    body: [
      { p: ['When we worked with fashion designer Genaro Rivas, we explored whether someone with a 3D printer could make a dress one piece at a time.',
        'We developed elongated geometric pieces and small connectors to join them together. Printing them individually meant we could try a new colour, texture or arrangement without reproducing the entire dress.'] },
      { row: [['dress-pieces', 0.5594, 'Pieces and connectors', 'Printed pieces linked together over a dressmaker’s form'], ['dress-fitting', 0.6187, 'Assembly', 'Half-assembled dress on a dressmaker’s form marked with blue tape'], ['dress-garment', 0.6496, 'Finished garment', 'Model wearing the finished dress beside concrete columns'], ['', 0.6496, 'Runway']] }
    ],
    links: 'In the press'
  },
  {
    k: 'layo-at-real-plaza', n: 'Layo at Real Plaza', img: 'layo-card', alt: 'Purple lion sculpture waving in front of the Real Plaza shopping centre', hero: ['layo-hero', 1.3333],
    card: 'Real Plaza’s digital mascot takes shape as a sculpture.',
    facts: [['Character design', 'Jaime Álvarez']],
    body: [
      { p: ['Artist Jaime Álvarez brought us his digital design for Real Plaza’s lion mascot. We worked from his model to produce a sculpture for Real Plaza Puruchuco, preserving the proportions and features that made Layo recognizable.'] },
      { row: [['layo-model', 0.5624, 'The model', 'Small purple model of the lion on a wooden base'], ['layo-plaza', 1.7763, 'The installation at Real Plaza Puruchuco', 'The finished sculpture in the shopping centre garden']] }
    ]
  },
  {
    k: 'conceptual-phone', n: 'Conceptual Phone', tag: 'Concept', img: 'phone-card', alt: 'Wooden phone with white keys and a domed receiver', hero: ['phone-card', 1.4989],
    card: 'A wired phone that lets one person speak at a time.',
    facts: [['Status', 'Concept']],
    body: [
      { p: ['While one person speaks, the other can only listen. To respond, they have to wait for the first person to finish.',
        'That simple rule was the idea behind a wired telephone concept we worked on with a designer. We helped translate it into a physical model, exploring the shape of the phone, its components and how it would come together.'] },
      { row: [['phone-top', 0.8003, 'Controls', 'The phone from above, with its keypad and receiver'], ['phone-listen', 0.6676, 'Listening', 'Person holding the receiver to one ear'], ['phone-speak', 0.6676, 'Speaking', 'Person speaking into the receiver'], ['phone-receiver', 0.6676, 'The receiver', 'Hand holding up the receiver and its coiled cord']] }
    ]
  },
  {
    k: 'smart-growing-system', n: 'Smart Growing System', img: '', icon: 'plant',
    card: 'An indoor garden controlled from a phone.',
    body: [
      { p: ['Our client wanted to grow plants in his apartment. He had limited space and wanted to manage temperature, humidity, light and odours without affecting the rest of his home.',
        'We built an enclosed unit with automatic irrigation, air filtration, adjustable lighting and environmental controls. He could check conditions and change the settings from his phone.'] },
      { row: [['', 1.3333, 'Enclosure'], ['', 1.3333, 'Controls'], ['', 1.3333, 'Phone interface']] }
    ]
  },
  {
    k: 'telemedicine-device', n: 'Telemedicine Device', img: '', icon: 'pulse',
    card: 'A way for patients to share readings with a clinician from home.',
    body: [
      { p: ['For someone who lives hours from the nearest clinic, a routine appointment can take an entire day. This project explored how patients who needed regular monitoring could collect health information at home and share it with a medical professional between visits.'] },
      { row: [['', 1.5, 'The device'], ['', 1.5, 'In use']] }
    ]
  },
  {
    k: 'fernando-de-szyszlo', n: 'Fernando de Szyszlo', img: '', icon: 'facet',
    card: 'Wooden models for sculptures intended for sheet metal.',
    facts: [['Artist', 'Fernando de Szyszlo']],
    body: [
      { p: ['Fernando de Szyszlo showed us small clay models of sculptures he intended to make from metal sheets. The clay’s soft curves made it difficult to see how the finished pieces would look.',
        'Working directly with him, we translated those forms into wooden models. Digital fabrication let us introduce the straighter surfaces and sharper edges he wanted to see before the sculptures were made.'] },
      { row: [['', 1.3333, 'Clay models'], ['', 1.3333, 'Digital work'], ['', 1.3333, 'Wooden models']] }
    ]
  }
];

/* Other Projects, by category and in the order of the client's reference (comments of 22 Dec 2026). */
const CATEGORIES = [
  ['Product Development', ['electric-violin', 'smart-growing-system', 'telemedicine-device', 'conceptual-phone']],
  ['Technology Showcase', ['automotive-tech-simulator', 'tech-display', 'portable-glass-testing-laboratory']],
  ['Art & Design', ['3d-printed-dress', 'fernando-de-szyszlo', 'layo-at-real-plaza']]
];

const WHY = [
  ['Founder-led projects', 'Our founder leads your project from the first call to delivery.'],
  ['One project at a time', 'Your project has our full attention from start to finish.'],
  ['We deliver on time', 'We know a delay on our end can affect everything on yours. We agree on a realistic delivery date with you and stick to it.'],
  ['A team tailored to your project', 'We carefully select each specialist based on the skills and experience your project requires.'],
  ['Portable prototyping lab', 'We have our own prototyping facilities and, when needed, we can bring our portable lab to you.']
];

const STEPS = [
  ['Initial conversation', 'Tell us what you want to achieve, what you have tried and any deadlines we should know about.'],
  ['Technical assessment & site visit', 'We check what is feasible and review your technical requirements. If we need to see the equipment or space in person, we arrange a site visit.'],
  ['Project proposal', 'You receive a written proposal with the scope, deliverables, timeline and cost.'],
  ['Engineering & development', 'We work out how the parts fit together, which materials to use and how to manufacture them.'],
  ['Prototyping & testing', 'We build a prototype, test it with you and make adjustments based on the results.'],
  ['Delivery & installation', 'We deliver the finished work, install it if needed and show your team how to use it.'],
  ['Ongoing support', 'For maintenance, technical support or changes later on, you can contact the people who built it.']
];

/* n: name shown, r: role, d: the work that person handles */
const TEAM = [
  { n: 'Our founder', r: 'CEO / Engineering & Product Development', d: 'Leads every project from the first call to delivery.', img: 'team-founder', alt: 'Portrait of Zolid’s founder' },
  { n: 'Javier Chang', r: 'Head of Electronics & Programming', d: 'Handles the electronics and the programming that make each project work.', img: 'team-javier', alt: 'Portrait of Javier Chang' },
  { n: 'Felipe Ferrer', r: 'Head of Architecture & Environments', d: 'Handles the architecture and the spaces our projects become part of.', img: 'team-felipe', alt: 'Portrait of Felipe Ferrer' },
  { n: 'Toshiro Tabuchi', r: 'Lead Mechanical Engineer', d: 'Handles the mechanical engineering: how the parts fit, move and hold together.', img: 'team-toshiro', alt: 'Portrait of Toshiro Tabuchi in a hard hat' },
  { n: 'Juan Pablo', r: 'Role to follow', d: '', img: '' }
];

const FAQ = [
  ['Where is Zolid based?', 'We’re based in Lima, Peru, and work with clients internationally.'],
  ['Can you work on-site in another country?', 'Yes. Depending on the project, we can work remotely, travel to your facilities or combine both.'],
  ['We don’t have a laboratory. Can you still work at our facilities?', 'Yes. We can set up a portable lab adapted to your space and project requirements.'],
  ['Do I need technical drawings to get started?', 'No. A sketch, a reference or simply a description of your idea is enough to start the conversation.'],
  ['Can you improve something we already have?', 'Yes. We can assess your existing product, equipment or system and identify what can be improved.'],
  ['Can you develop a prototype before we commit to production?', 'Yes. We can build and test a prototype so you can evaluate its performance before moving forward.'],
  ['How do you determine the cost of a project?', 'After an initial assessment, we prepare a tailored proposal outlining the scope, timeline and estimated cost.']
];
