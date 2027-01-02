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

/* Projects. The first three are the selected ones (comments of 24 Dec 2026), in the client's order; <b> marks the figures inside the text of their cards.
   sel: a selected project. with: its label. ref: its pictures are references, and say so. k: the page address. img: card picture. hero: page picture [file, ratio, alt].
   card: caption on the card. sm: the short description under the name on its page; without it, the card's text. facts: label and value.
   Every project page follows the client's article format (30 Dec 2026): name and short description, the challenge, what we built, project gallery, featured in, book a call.
   ch: the challenge, one string per paragraph. made: what we built, as blocks:
     { h, p: [] }        text, with an optional heading
     { h, list: [[t, x]] } named parts under one heading
     { results: [] }     [before, after, label] or [figure, label]
     { h, explore: [] }  the parts of the cabin
   gal: rows of pictures at one shared height: [file, ratio, caption, alt]. A part that is missing is left out of the page.
   links: press, [source, title, url]. */
const PROJECTS = [
  {
    k: 'electrochromic-glass-demonstrator', n: 'Electrochromic Glass Assembly System', sel: true, with: 'Working with scientists',
    img: 'glass-sq', alt: 'Two people inspecting a backlit panel of electrochromic glass in a dark room', hero: ['glass-sq', 1],
    sm: 'Assembly equipment developed with scientists working on smart glass.',
    brief: 'Assembly time fell <b>from 53 to 30 minutes</b> and units passing inspection rose <b>from 10% to 90%</b>.', card: 'We developed assembly equipment with scientists working on smart glass. Assembly time dropped <b>from 53 to 30 minutes</b>, and the share of units passing inspection rose <b>from 10% to 90%</b>.',
    facts: [['Glass technology', 'Developed by the team of scientists']],
    ch: ['A team of scientists was developing glass that changes transparency when an electrical signal is applied. Assembling each demonstrator took 53 minutes, and only one in ten met the team’s quality standards.'],
    made: [
      { p: ['We spent time with the scientists and technicians to understand how the glass behaved and where they were running into difficulties during assembly. Having worked with automotive glass, we could share what we’d learned about handling and assembling it.', 'We developed equipment for their process and built a portable laboratory to create the working conditions they needed in the space available.', 'By the end, each assembly took 30 minutes and nine out of ten met the required standards. The particle count dropped from 12 to 4 in a 30 × 30 cm test area.'] },
      { results: [['53', '30', 'minutes per assembly'], ['10%', '90%', 'satisfactory yield'], ['12', '4', 'particles in a 30 × 30 cm test area']] }
    ],
    gal: [
      [['glass-rig', 1.3333, 'Assembly equipment', 'Wheeled aluminium stand with an angled support for glass and a black tray underneath'],
       ['glass-assembly', 1.3333, 'The equipment in use', 'Technician in a face shield working on a glass panel held on the stand']],
      [['glass-panel', 1.3333, 'Electrochromic glass demonstrator', 'Electrochromic glass panel lit from its edges in the dark'],
       ['glass-sample', 1.3333, 'Glass panel in the workshop', 'Large glass panel lying on a metal rack'],
       ['glass-dark', 0.75, 'Inspection in the dark', 'Two people inspecting a lit glass panel in a dark room']]
    ]
  },
  {
    k: 'masi-mechanical-ventilator', n: 'MASI Mechanical Ventilator', sel: true, with: 'Working with medical professionals',
    img: 'masi-sq', alt: 'Production hall with long rows of tables holding finished MASI ventilators', hero: ['masi-sq', 1],
    sm: 'A mechanical ventilator developed and manufactured in Peru during the COVID-19 emergency.',
    brief: 'Joint project during COVID-19: a prototype in <b>10 days</b> and <b>275 ventilators</b> delivered in Peru.', card: 'During Peru’s COVID-19 emergency, we helped develop and manufacture MASI. The joint team built a working prototype in <b>10 days</b> and delivered <b>275 ventilators</b> to the Peruvian government.',
    facts: [['Results', 'Achieved by the whole project team']],
    ch: ['During the COVID-19 pandemic, Peru faced a shortage of mechanical ventilators. Hospitals needed equipment urgently, and importing it was difficult.',
      'The circumstances influenced decisions right down to the enclosure, the screen and the controls. The enclosure had to be simple to make, the screen easy to install and the controls robust.'],
    made: [
      { p: ['We joined medical professionals, researchers, engineers and other companies working to produce ventilators locally.', 'We contributed to development and manufacturing from the first working prototype through to series production. Together, the project team produced a working prototype in 10 days and delivered 275 ventilators to the Peruvian government.', 'MASI is one of the projects we’re most proud to have been part of.'] },
      { results: [['10 days', 'to a working prototype'], ['275', 'ventilators delivered to the Peruvian government']], by: 'Results achieved by the whole project team.' }
    ],
    gal: [
      [['masi-sketch', 1.3333, 'Sketch', 'Pen sketch of a ventilator with a screen, knobs and a power cable'],
       ['masi-design', 1, 'Enclosure model', 'Computer render of the MASI enclosure with its screen and controls'],
       ['masi-first', 0.6777, 'First enclosure', 'Stainless steel ventilator enclosure with a handle, standing on its column']],
      [['masi-inside', 1.7766, 'Inside the prototype', 'Open prototype showing the blue air bag, the motor and the power supply'],
       ['masi-boards', 1.4993, 'Electronics', 'Two open units with their circuit boards, and a technician behind them']],
      [['masi-assembly', 1.3333, 'Assembling the enclosure', 'Two people fitting the controls of a ventilator on a workbench'],
       ['masi-production', 1.7773, 'Assembling the units', 'Technician in a mask assembling MASI ventilators on a long workbench']],
      [['masi-units', 1.7778, 'Ventilators in production', 'Two stainless steel MASI ventilators in front of a long row of units'],
       ['masi-table', 1.7778, 'Finished ventilators', 'Two MASI ventilators on a workshop table']],
      [['masi-delivery', 1.5103, 'Delivery', 'Team member in a hard hat and mask holding a MASI box beside rows of packed ventilators'],
       ['masi-flight', 1.5103, 'Shipping by air', 'MASI boxes going up a conveyor belt into a plane']],
      [['masi-team', 1.7778, 'Part of the project team', 'Ten people around a working MASI prototype in a workshop']]
    ],
    links: [
      ['ReVista, Harvard', 'MASI: the Peruvian ventilator', 'https://revista.drclas.harvard.edu/masi-the-peruvian-ventilator'],
      ['PUCP Repository', 'MASI project record, with Zolid among the partners', 'https://repositorio.pucp.edu.pe/index/handle/123456789/186930'],
      ['Andina', 'MASI mechanical ventilator receives authorisation for manufacturing and use', 'https://andina.pe/ingles/noticia-coronavirus-ventilador-mecanico-masi-obtiene-autorizacion-fabricacion-y-uso-802160.aspx'],
      ['RPP', 'The delivery of the 275 MASI ventilators to the Ministry of Health', 'https://rpp.pe/peru/actualidad/coronavirus-en-peru-proyecto-masi-burocracia-y-crisis-politica-causaron-que-el-minsa-tardara-en-recoger-ventiladores-mecanicos-noticia-1313373'],
      ['PUCP Punto Edu', 'PUCP researchers publish an article about MASI in an Elsevier journal', 'https://puntoedu.pucp.edu.pe/en/pucp-pride/masi-ventilators-pucp-researchers-publish-an-article-about-this-project-in-a-journal-by-elsevier/']
    ]
  },
  {
    k: 'retractable-led-screen-mount', n: 'Retractable LED Screen Mount', sel: true, at: '50% 68%', with: 'Working with architects',
    img: 'led-sq', alt: 'Large LED screen showing the Zolid logo, lowered in front of a curved timber wall', hero: ['led-sq', 1],
    sm: 'A mount that lowers a large LED screen to a comfortable viewing height, and takes it back up.',
    brief: 'Built and installed in <b>two months</b>, with <b>11 safety sensors</b> and engineered for <b>600 kg</b>.', card: 'In <b>two months</b>, we built and installed a retractable screen mount in a bank’s 19th-floor meeting room. The system has <b>11 safety sensors</b> and is engineered for a load of <b>600 kg</b>.',
    ch: ['Once the LED screen was on the wall, the bank realised that people in the front row had to tilt their heads back to see it.',
      'The architects had just finished the room, and the client wanted to keep the wall finishes intact. The meeting room was on the 19th floor in a seismically active area, so we also had to account for that in the engineering.'],
    made: [
      { p: ['We assessed the structure, the space behind the wall finishes and the weight the mechanism would need to support. Then we built a scale model to show how the screen would move.', 'We developed a custom electromechanical rack that lowered the screen into a comfortable viewing position. It was engineered for a load of 600 kg and incorporated 11 safety sensors.', 'Two months later, the system was operational. We trained the bank’s team to use it.'] },
      { results: [['600 kg', 'load it was engineered for'], ['11', 'safety sensors'], ['2 months', 'to operation']] }
    ],
    gal: [
      [['led-model', 0.74, '3D model', '3D model of the frame for the screen, its arms and the rail on the wall'],
       ['led-scale', 0.58, 'Scale model', 'Black scale model of the mount on a desk, with a small white plate for the screen'],
       ['led-milling', 0.75, 'Milling the parts', 'Milling tool cutting a part, with the Zolid logo above it']],
      [['led-arms', 0.75, 'The arms and the rail', 'Steel arms and rail of the mount laid out on a workshop floor'],
       ['led-frame', 1.3333, 'Raising the frame', 'Team in helmets and harnesses raising the frame for the screen']],
      [['led-install', 0.75, 'Installation', 'Technician in a harness working on the mount behind the screen'],
       ['led-scaffold', 1.3333, 'Fixing the frame on site', 'Two technicians on scaffolding fixing the frame in front of the wall']],
      [['led-mechanism', 0.75, 'Detail of the mechanism', 'Zolid engineer in a hard hat adjusting the motor and frame of the mount'],
       ['led-side', 1.3333, 'The arms that hold the screen', 'Side view of the screen held away from the wall by two steel arms'],
       ['led-panel', 0.75, 'Control panel', 'Steel control panel with an emergency stop, position buttons and a key']],
      [['led-room', 1.7621, 'The meeting room on the 19th floor', 'Wide meeting room with a curved timber wall and the LED screen playing a concert video'],
       ['led-front', 1.3333, 'Screen lowered to viewing height', 'LED screen with the Zolid logo, lowered in front of a curved timber wall']],
      [['led-wide', 1.3333, 'The screen, lowered', 'Large LED screen with the Zolid logo hanging in front of a timber wall']]
    ]
  },
  {
    k: 'agp-interactive-showrooms', n: 'AGP Interactive Showrooms', with: 'Showroom automation and personalized demonstrations',
    img: 'showroom-card', alt: 'White showroom with a row of lit glass samples', ref: true, hero: ['showroom-wide', 2.0177],
    card: 'We connected the lighting, video and smart glass to a single tablet so AGP’s team could tailor each demonstration to the visitor’s interests.',
    ch: ['AGP’s team wanted to tailor each demonstration to the visitor’s interests. In the showroom, visitors could choose what to explore. In each of the three technology rooms, sales representatives could plan the demonstration around a particular customer.'],
    made: [
      { p: ['A visitor interested in solar glass could see the relevant panel light up as the presenter selected it on a tablet. We integrated the lighting, electronics and presentation controls so the team could prepare each visit in advance.', 'A softer light marked the next panel. The presenter could play a video or repeat a demonstration, and our team could update the sequence remotely before the meeting.'] }
    ],
    gal: [
      [['showroom-light', 1.0536, 'Light and glass', 'Silhouette of a visitor pointing at a dark glass panel in orange light'],
       ['showroom-hall', 1.0792, 'Entrance hall', 'White entrance hall with a green glass counter and a curved staircase'],
       ['showroom-model', 1.5796, '3D view of a room', 'Grey 3D view of a room with glass samples on stands']]
    ]
  },
  {
    k: 'portable-glass-testing-laboratory', n: 'Portable Glass Testing Laboratory', with: 'Portable testing and live demonstrations',
    img: 'lab-card', alt: 'Black testing tower made of stacked modules', hero: ['lab-card', 1.5],
    card: 'We built a modular lab that lets AGP compare glass samples live at trade fairs, showing how each handles heat, wireless signals and impact.',
    ch: ['How much heat gets through this glass? Will it affect a phone signal? What happens when something strikes it?',
      'AGP’s representatives wanted to answer those questions in a meeting or at a trade fair.'],
    made: [
      { p: ['We built a testing platform they could pack, transport and reassemble at their destination.', 'Depending on the visit, the team could set up comparisons of heat and signal transmission, impact resistance, reflections and optical performance. Customers could watch different samples go through the same test.'] }
    ],
    gal: [
      [['lab-set', 4.3243, 'The assembled platform and its modules', 'The assembled tower beside four of its test modules']],
      [['lab-optics', 1.9255, 'Optical module', 'Camera lens pointing at an inclined glass sample on a black base'],
       ['lab-module', 1.4191, 'A single module, closed', 'Closed black module with a row of controls']],
      [['lab-samples', 1.5, 'Three samples side by side', 'Open black module with three glass samples in a row'],
       ['lab-tube', 0.7059, 'Module with a vertical tube', 'Tall clear tube standing on a black base']],
      [['lab-above', 0.5626, 'Optical module from above', 'Black module seen from above, with its tray pulled out'],
       ['lab-open', 1.5, 'Module with its door open', 'Black module with a sliding tray and an open side door']]
    ]
  },
  {
    k: 'tech-display', n: 'Tech Display', with: 'Product development and portability',
    img: 'display-card', alt: 'Curved black glass sample standing upright in its controller', hero: ['display-sq', 1],
    card: 'We reworked AGP’s portable display so sales teams could demonstrate up to six interchangeable glass samples with one controller. The entire kit fits in a carry-on.',
    ch: ['AGP’s sales representatives needed something they could take into a meeting, place on a table and use to demonstrate how their glass worked. It also had to fit in their hand luggage.'],
    made: [
      { p: ['Developed around the opening of an AGP facility in Belgium, the first version had two buttons. Each controlled one half of the glass, so visitors could change its transparency and compare both sides at a glance.', 'As AGP introduced more technologies, the team had more samples to present. The original glass was fixed to its electronic unit, so each sample needed its own display.', 'For the second version, we changed the way the glass attached to the electronics. Representatives could now travel with a single unit and up to six interchangeable samples. The presenter could swap samples like cartridges or hold a button to start an automatic demonstration.'] }
    ],
    gal: [
      [['display-v1', 0.8702, 'V1', 'Tall curved glass in a frame with two round buttons on its base'],
       ['display-v2', 0.8702, 'V2', 'Curved glass sample held upright on a slim electronic unit']],
      [['display-swap', 0.9053, 'Changing the sample', 'Hand lifting a glass sample away from its controller'],
       ['display-glass', 0.8921, 'One controller for every sample', 'Glass sample held above the controller'],
       ['display-control', 0.7496, 'Changing the transparency', 'Hand turning the knob on the controller']],
      [['display-milling', 1.3333, 'Milling the housing', 'Black housing part being milled'],
       ['display-housings', 1.3333, 'Housings', 'Rows of black housings with their connectors'],
       ['display-row', 1.3333, 'Series production', 'Two long rows of controllers being wired on a table']],
      [['display-base', 1.1482, 'Base', 'The base with its two supports, under the controller'],
       ['display-side', 1.1482, 'Side view', 'Display leaning on its base, seen from the side'],
       ['display-back', 1.1482, 'Back view', 'Back of the display resting on its base']]
    ]
  },
  {
    k: 'automotive-tech-simulator', n: 'Automotive Tech Simulator', with: 'Immersive technology and modular engineering',
    img: 'sim-card', alt: 'Finished simulator cabin with blue headlights', viewer: true,
    card: 'We built a modular cabin where visitors can sit in the driver’s seat, adjust the roof’s tint and see driving information projected onto the windshield.',
    ch: ['It’s one thing to see a piece of glass change its transparency on a stand. It’s another to sit under it and watch the light change around you. AGP wanted to give car makers that experience before the car existed.'],
    made: [
      { p: ['We built a modular aluminium cabin. The structure could be lengthened or shortened and individual components changed to fit different glass dimensions.', 'Before a meeting, the sales team could configure the cabin around the visitor’s interests. Once everyone was inside, the representative could run the demonstration from a tablet.', 'AGP also used the simulator at its Technology Center in Germany for meetings with automotive clients.'] },
      { h: 'Inside the cabin', explore: [
        ['Head-up display', 'As visitors watched a simulated drive, the speed appeared on the windshield. When the car accelerated on screen, the projected speed changed with it.', 'hud'],
        ['Solar glass', 'Visitors could sit inside and see what the pattern of solar cells in the roof looked like from the driver’s or passenger’s seat.', 'solar'],
        ['Switchable glass', 'By adjusting the lighting and the transparency of the roof, the representative could show how much light each type of glass let into the cabin.', 'tint'],
        ['Ambient lighting', 'Under simulated night conditions, visitors could see lighting patterns in the glass and compare different intensities.', 'light'],
        ['Driving simulation', 'The projected surroundings brought the demonstrations together so visitors could experience the technologies during the same journey.', 'drive']
      ] }
    ],
    gal: [
      [['sim-inside', 1.6, 'Interior', 'View from inside the cabin through the windshield to a projected beach']],
      [['sim-roof', 1.6, 'Roof and side structure', 'The built cabin from the side, with its open roof frame'],
       ['sim-front', 1.6, 'Dashboard and windshield frame', 'The built cabin from the front, with its dashboard and windshield frame']]
    ]
  },
  {
    k: 'electric-violin', n: 'Electric Violin', img: 'violin-card', alt: 'Musician playing a faceted black electric violin', hero: ['violin-card', 1.4981],
    card: 'How does a violin sound with a different bridge?',
    facts: [['Concept and 3D model', 'Lorenzo Bouroncle']],
    ch: ['Lorenzo Bouroncle wanted to hear how changing the material of a violin’s bridge would affect its sound. He wanted to try several materials on the same instrument, and we had three weeks to build it.'],
    made: [
      { p: ['Lorenzo brought us his concept and a 3D model. We reviewed how to manufacture it and developed interchangeable bridges, one in wood and one in bronze. Each material changed the way the strings vibrated.', 'When we began milling the body, the wood changed shape. We adapted the model and 3D printed it instead. Then we built the instrument, integrated the electronics and completed the assembly and finishing.', 'The violin was later presented in Dubai.'] }
    ],
    gal: [
      [['violin-print', 1.8657, '3D printing the body', 'Violin body being 3D printed under purple light'],
       ['violin-head', 1.4977, 'Pegbox and strings', 'Hand tuning the pegs of the black violin']],
      [['violin-play', 1.4184, 'Finished violin', 'Musician holding the finished violin by the neck']]
    ],
    links: [['Prototypes for Humanity', 'ESDA violin, Dubai, 2016', 'https://www.prototypesforhumanity.com/project/esda-violin/']]
  },
  {
    k: '3d-printed-dress', n: '3D-Printed Dress', img: 'dress-card', alt: 'Model wearing the black, white and purple dress made of printed pieces', hero: ['dress-worn', 0.8639],
    card: 'A dress assembled from individually printed pieces and tiny connectors.',
    facts: [['Fashion', 'Genaro Rivas']],
    ch: ['When we worked on this dress with Genaro Rivas, we explored whether someone with a 3D printer could make a dress one piece at a time.'],
    made: [
      { p: ['We developed elongated hexagonal pieces and small connectors to join them together. Each joint had to move, hold under tension and stay closed while the model walked. We spent the first weeks testing how the pieces would connect.', 'Printing them individually meant we could try a new colour, texture or arrangement without reproducing the entire dress.'] }
    ],
    gal: [
      [['dress-pieces', 0.5594, 'Pieces and connectors', 'Printed pieces linked together over a dressmaker’s form'],
       ['dress-fitting', 0.6188, 'Assembly', 'Half-assembled dress on a dressmaker’s form marked with blue tape'],
       ['dress-garment', 0.6496, 'Finished garment', 'Model wearing the finished dress beside concrete columns']]
    ],
    links: [['El Comercio', 'Genaro Rivas presents a new futuristic collection (in Spanish)', 'https://elcomercio.pe/luces/moda/disenador-genaro-rivas-presenta-nueva-coleccion-futurista-noticia-479272-noticia']]
  },
  {
    k: 'layo-at-real-plaza', n: 'Layo at Real Plaza', img: 'layo-card', alt: 'Purple lion sculpture waving in front of the Real Plaza shopping centre', hero: ['layo-hero', 1.3333],
    card: 'Real Plaza’s digital mascot takes shape as a sculpture.',
    facts: [['Character', 'Jaime Álvarez']],
    ch: ['Artist Jaime Álvarez brought us his digital model of Real Plaza’s lion mascot. It had to become a sculpture without losing the proportions and features that made Layo recognizable.'],
    made: [
      { p: ['We worked from the digital model to produce a sculpture for Real Plaza Puruchuco.'] }
    ],
    gal: [
      [['layo-model', 0.5625, 'The model', 'Small purple model of the lion on a wooden base'],
       ['layo-plaza', 0.7505, 'The installation at Real Plaza Puruchuco', 'The finished sculpture on its base, with the Real Plaza sign behind it']]
    ]
  },
  {
    k: 'conceptual-phone', n: 'Conceptual Phone', tag: 'Concept', img: 'phone-card', alt: 'Wooden phone with white keys and a domed receiver', hero: ['phone-card', 1.4989],
    card: 'A wired phone that lets one person speak at a time.',
    facts: [['Status', 'Concept']],
    ch: ['While one person speaks, the other can only listen. To respond, they have to wait for the first person to finish.',
      'That simple rule was the idea behind a wired telephone concept we worked on with its creator.'],
    made: [
      { p: ['We helped translate it into a physical model, exploring the shape of the phone, its components and how it would come together.'] }
    ],
    gal: [
      [['phone-top', 0.8003, 'Controls', 'The phone from above, with its keypad and receiver'],
       ['phone-listen', 0.6676, 'Listening', 'Person holding the receiver to one ear']],
      [['phone-speak', 0.6676, 'Speaking', 'Person speaking into the receiver'],
       ['phone-receiver', 0.6676, 'The receiver', 'Hand holding up the receiver and its coiled cord']]
    ]
  },
  {
    k: 'smart-growing-system', n: 'Smart Growing System', img: 'growing-card', alt: 'Phone showing the plant’s readings beside a plant under purple light', hero: ['growing-phone', 1.3738],
    card: 'An indoor garden controlled from a phone.',
    ch: ['Our client wanted to grow plants in an apartment without affecting the neighbours.'],
    made: [
      { p: ['We built an enclosed garden that he could manage from his phone.'] },
      { h: 'Inside the enclosure', list: [
        ['Air', 'An activated carbon filter helped contain odours.'],
        ['Water', 'An automatic irrigation system watered the plants.'],
        ['Controls', 'The grower could adjust light, humidity and temperature remotely.']
      ] }
    ],
    gal: [
      [['growing-closed', 1.0745, 'The enclosure, closed', 'Tall black enclosure with a line of green light along its door'],
       ['growing-open', 1.7778, 'The enclosure, open', 'Enclosure with its door open and a plant under purple light']]
    ]
  },
  {
    k: 'telemedicine-device', n: 'Telemedicine Device', img: 'telemed-card', alt: 'Small stand with a phone showing live readings and sensor cables', hero: ['telemed-card', 1.5009],
    card: 'A way for patients to share readings with a clinician from home.',
    ch: ['When the nearest clinic is far away, regular check-ups can mean frequent journeys.'],
    made: [
      { p: ['This project explored how to collect readings at home and share them with a clinician between visits.', 'A clinician could then review the information and decide whether the patient needed an in-person visit.'] }
    ]
  },
  {
    k: 'fernando-de-szyszlo', n: 'Fernando de Szyszlo', img: 'szyszlo-card', alt: 'Two dark models of sculptures by Fernando de Szyszlo', hero: ['szyszlo-card', 1.4995],
    card: 'Wooden models for sculptures intended for sheet metal.',
    facts: [['Artist', 'Fernando de Szyszlo']],
    ch: ['Fernando de Szyszlo showed us small clay models of sculptures he intended to make from metal sheets. The clay’s soft curves made it difficult to see how the finished pieces would look.'],
    made: [
      { p: ['Working directly with him, we translated those forms into wooden models. Digital fabrication let us introduce the straighter surfaces and sharper edges he wanted to see before the sculptures were made.'] }
    ],
    gal: [
      [['szyszlo-milling', 0.5594, 'Milling the wood', 'CNC machine milling a block of laminated wood'],
       ['szyszlo-artist', 0.7306, 'Fernando de Szyszlo with one of the models', 'Fernando de Szyszlo seated beside one of the models']]
    ]
  },
  {
    k: 'portable-ultrasound-device', n: 'Portable Ultrasound Device', img: 'ultrasound-card', alt: 'Portable ultrasound device with its screen tilted on a stand', hero: ['ultrasound-sq', 1],
    card: 'A portable device for ultrasound research.',
    made: [
      { p: ['One of our earliest projects was a portable ultrasound device for a university research team in Peru.'] }
    ]
  },
  {
    k: 'glass-inspection-system', n: 'Glass Inspection System', img: 'inspection-card', alt: 'Front view of the fixture that holds glass samples for photography', hero: ['inspection-card', 1.4995],
    card: 'A tool for photographing glass samples before and after ageing tests.',
    ch: ['Researchers needed to document how glass changed during testing.'],
    made: [
      { p: ['We built a fixture for photographing the samples before and after each test so the team could compare the results.'] }
    ],
    gal: [
      [['inspection-guide', 1, 'Guide and roller', 'Close view of the sliding guide and its red roller'],
       ['inspection-light', 1, 'Light bar', 'Close view of the light bar along the edge of the fixture']]
    ]
  },
  {
    k: 'custom-fruit-processing-tools', n: 'Custom Fruit Processing Tools', img: 'fruit-card', alt: 'Corn tool with a steel chute on a stainless steel bench', hero: ['fruit-card', 1.5],
    card: 'Hand tools developed for a fruit processing team.',
    ch: ['A fruit processing company asked us to develop tools for tasks its operators performed by hand.'],
    made: [
      { p: ['We made several versions for the production team.'] }
    ],
    gal: [
      [['fruit-render', 1, '3D view of the tool', '3D view of the corn tool on its table'],
       ['fruit-top', 1, 'From above', 'The corn tool seen from above'],
       ['fruit-model', 1, 'Another version', '3D model of a tool with a row of red fruit']]
    ]
  },
  {
    k: 'swimming-starting-blocks', n: 'Swimming Starting Blocks', img: 'blocks-card', alt: 'Starting block at lane 8 of a swimming pool', hero: ['blocks-card', 1.5011],
    card: 'Custom platforms for competitive swimmers.',
    ch: ['A swimming pool needed a small batch of starting blocks.'],
    made: [
      { p: ['The project took us from manufacturing a single platform to reproducing it across the lanes.'] }
    ],
    gal: [
      [['blocks-lanes', 0.6905, 'One block per lane', 'Row of starting blocks along the edge of the pool'],
       ['blocks-pool', 1.7778, 'Beside the pool', 'Starting block with its footrest beside the pool']]
    ]
  },
  {
    k: 'coffee-caravan', n: 'Coffee Caravan', img: 'caravan-card', alt: 'White coffee caravan with its serving window open', hero: ['caravan-card', 1.5],
    card: 'A coffee shop on wheels for a brand event.',
    ch: ['A coffee brand wanted to serve its own coffee at an event.'],
    made: [
      { p: ['We adapted a caravan so the team could prepare drinks inside and serve visitors at the counter.'] }
    ]
  },
  {
    k: 'art-toys', n: 'Art Toys', img: 'toys-card', alt: 'Two skull art toys, one plain and one covered in drawings', hero: ['toys-card', 1.4995],
    card: 'Two sculptural characters, Mr. Cat and Skull Art Toy.',
    ch: ['A drawing shows a character from one angle. A collector can turn a figure in their hands. For Mr. Cat and Skull Art Toy, the challenge was to keep each character recognisable from every side.']
  }
];

/* Every project, by category: the Projects page shows them all. The order inside each category follows the client's reference (comments of 22 Dec 2026). */
const CATEGORIES = [
  ['Product Development', ['electrochromic-glass-demonstrator', 'masi-mechanical-ventilator', 'electric-violin', 'smart-growing-system', 'telemedicine-device', 'portable-ultrasound-device', 'conceptual-phone', 'glass-inspection-system', 'custom-fruit-processing-tools', 'swimming-starting-blocks']],
  ['Technology Showcase', ['agp-interactive-showrooms', 'portable-glass-testing-laboratory', 'tech-display', 'automotive-tech-simulator', 'retractable-led-screen-mount', 'coffee-caravan']],
  ['Art & Fashion', ['3d-printed-dress', 'fernando-de-szyszlo', 'layo-at-real-plaza', 'art-toys']]
];

/* Showcase & Events: a page to send as a link. k: project, img: [file, ratio, alt], see: what the visitor does, tech: what it combines, fact: [figure, label] */
const SHOWCASE = [
  { k: 'automotive-tech-simulator', img: ['sim-inside', '50% 50%', 'View from inside the cabin through the windshield to a projected beach'],
    see: 'Visitors sit in the driver’s seat, adjust the roof’s tint and watch driving information appear on the windshield.',
    tech: ['Head-up display', 'Switchable glass', 'Solar glass', 'Ambient lighting', 'Driving simulation'], fact: ['5', 'technologies in one modular cabin'] },
  { k: 'agp-interactive-showrooms', img: ['showroom-light', '50% 100%', 'Silhouette of a visitor pointing at a dark glass panel in orange light'],
    see: 'Light and video lead each visitor to the glass that interests them. The host can pause, skip or repeat any demonstration.',
    tech: ['Lighting', 'Video', 'Smart glass', 'Tablet control'], fact: ['1', 'tablet to run the whole visit'] },
  { k: 'portable-glass-testing-laboratory', img: ['lab-samples', '46% 50%', 'Open black module with three glass samples in a row'],
    see: 'Visitors watch different glass samples go through the same test, live and side by side.',
    tech: ['Heat', 'Wireless signals', 'Impact', 'Reflections', 'Optical performance'], techLabel: 'What it compares', fact: ['5', 'comparisons in one portable lab'] },
  { k: 'tech-display', img: ['display-swap-wide', '50% 50%', 'Hand lifting a glass sample away from its controller'],
    see: 'Visitors turn a knob and see the glass change in front of them. The next sample clicks into the same controller.',
    tech: ['Smart glass', 'Interchangeable samples', 'One controller'], fact: ['6', 'glass samples in one carry-on'] },
  { k: 'retractable-led-screen-mount', img: ['led-front', '50% 50%', 'LED screen with the Zolid logo, lowered in front of a curved timber wall'],
    see: 'A large LED screen comes down to a comfortable viewing height when the event starts and goes back up when it ends.',
    tech: ['Electromechanical rack', 'Programmable electronics', '11 safety sensors'], fact: ['600 kg', 'load it was engineered for, built and installed in two months'] }
];

/* Two versions of the home page, to be compared with people who do not know Zolid: "a", ours, and "b", the client's (request of 26 Dec 2026).
   The page says which one it is in <html data-home>. */
const HOME = document.documentElement.dataset.home === 'b' ? 'b' : 'a';

/* What we do, version a. Each sentence is told in beats: the words and how long they last. The 3D scene (what3d.js) reads the same beats, so picture and words go together. */
const WORK = [
  { n: 'Research & development', img: 'what-1', s: [['We visit your site,', 1], [' study how your team works', 1.2], [' and find what slows it down.', 1], [' Then we develop better equipment,', 1.5], [' test it with your team', 1.3], [' and get your process running faster.', 2]] },
  { n: 'Custom products', img: 'what-2', s: [['We take your idea,', 0.9], [' or a product you already have,', 1], [' and develop every part:', 0.9], [' mechanics,', 1.2], [' electronics,', 1.1], [' software', 1.2], [' and manufacturing.', 1.7]] },
  { n: 'Interactive spaces', img: 'what-3', s: [['We build showrooms,', 1.1], [' displays', 0.9], [' and simulators', 0.9], [' with controls anyone can use.', 1.1], [' One touch changes', 1.7], [' the screens,', 0.8], [' the lights', 0.8], [' and everything that moves.', 1.4]] }
];
/* How we work, version b: the client's five stages, one per layer of the object: title, one sentence, the plate that stands for it (draw.js) */
const ACTS = [
  ['Discovery & Understanding', 'We listen to your ideas, understand your challenges and get to know what matters to you.', 'idea'],
  ['Technical Assessment', 'We explore what’s possible, assess your requirements and visit your location when needed.', 'meas'],
  ['Prototyping & Testing', 'We build and test prototypes with you, making adjustments along the way.', 'proto'],
  ['Engineering for Production', 'We refine the product, select materials and work out how every component will be manufactured and assembled.', 'parts'],
  ['Manufacturing & Implementation', 'We build, assemble and deliver your solution, including installation and training when needed.', 'done']
];

/* Company figures: investor deck (Nov 2026), sales deck (7 Dec 2026) and the client's comment of 26 Dec 2026, which also gives 15 countries. */
const FIGURES = [['2,100+', 'projects completed'], ['350+', 'clients'], ['80+', 'industries'], ['15', 'countries'], ['13+', 'years of experience']];

/* a: title, text and, where there is one, a link to the proof (meeting of 2 Jan 2027). Listening comes first, as in the client's first stage; the founder, the team and the full attention are one point (request of 26 Dec 2026). b: the client's five. */
const WHY = HOME === 'a' ? [
  ['We listen before we build', 'We start by understanding your idea, your challenges and what matters most to you. Only then do we propose a solution.'],
  ['Founder-led projects', 'Our founder leads your project from the first call to delivery, chooses the right specialists for it and gives it full attention.', ['Meet our founder', '#about']],
  ['We deliver on time', 'We agree on a realistic delivery date with you and stick to it. We had two months to build and install a retractable screen mount, and the MASI team had a working ventilator prototype in 10 days.', ['See the screen mount', '#projects/retractable-led-screen-mount'], ['See MASI', '#projects/masi-mechanical-ventilator']],
  ['We work efficiently', 'We have our own prototyping lab, so we plan every part around the tools that will make it. That means fewer changes, less time and lower costs. When needed, we bring a portable lab to you.']
] : [
  ['Founder-led projects', 'Our founder leads your project from the first call to delivery.'],
  ['One project at a time', 'Your project has our full attention from start to finish.'],
  ['We deliver on time', 'We know a delay on our end can affect everything on yours. We agree on a realistic delivery date with you and stick to it.'],
  ['A team tailored to your project', 'We carefully select each specialist based on the skills and experience your project requires.'],
  ['Portable prototyping lab', 'We have our own prototyping facilities and, when needed, we can bring our portable lab to you.']
];

/* title and one sentence; the drawing of each step is in draw.js */
const STEPS = [
  ['Discovery', '& Assessment', 'We listen to your idea, visit you when needed and get to know your needs. Then we assess what’s possible.', 'idea'],
  ['Prototyping', '& Testing', 'We build prototypes, test them together with you and make adjustments along the way.', 'proto'],
  ['Engineering', 'for Production', 'We refine the product, select materials and plan how each part is made and assembled.', 'parts'],
  ['Manufacturing', '& Implementation', 'We build, assemble and deliver your solution, with installation and training when needed.', 'done']
];

/* n: name shown, r: role, d: the work that person handles */
const TEAM = [
  { n: 'Our founder', r: 'CEO / Engineering & Product Development', img: 'team-founder', alt: 'Portrait of Zolid’s founder', d: ['With over a decade of experience in engineering and product development, our founder has worked alongside scientists, architects, medical professionals, engineers and artists across 15 countries.',
    'His first project came while he was still at university, when he developed a protective enclosure to prevent vibrations from damaging onboard computers in a fleet of buses.',
    'In 2014, he founded Zolid. Today, he personally leads every project, from the first conversation to delivery.'] },
  { n: 'Javier Chang', r: 'Head of Electronics & Programming', img: 'team-javier', alt: 'Portrait of Javier Chang', d: ['With over 30 years of experience, Javier specialises in developing electronic systems and programming embedded devices for a wide range of industries.'] },
  { n: 'Felipe Ferrer', r: 'Head of Architecture & Environments', img: 'team-felipe', alt: 'Portrait of Felipe Ferrer', d: ['Columbia-trained architect with 20+ years of experience in architecture and digital fabrication, including work on Lincoln Center and the Hirshhorn Museum.'] },
  { n: 'Toshiro Tabuchi', r: 'Lead Mechanical Engineer', img: 'team-toshiro', alt: 'Portrait of Toshiro Tabuchi in a hard hat', d: ['Specialises in structural analysis, prototyping and the development of mechanical systems.'] },
  { n: 'Juan Pablo', r: 'AI & Machine Learning Engineer', img: 'team-juan-pablo', alt: 'Portrait of Juan Pablo', d: ['AI and machine learning engineer with a PhD who builds systems that help machines understand their surroundings and make decisions in real time.'] }
];

const FAQ = [
  ...(HOME === 'a' ? [] : [['Where is Zolid based?', 'We’re based in Barcelona, Spain, and work with clients internationally.']]), // version a already says it in Where we work
  ['Can you work on-site in another country?', 'Yes. Depending on the project, we can work remotely, travel to your facilities or combine both.'],
  HOME === 'a' ? ['Do you have your own lab?', 'Yes. We develop and test in our own prototyping lab. We can also set up a portable lab at your facilities, adapted to your space and project requirements.']
    : ['We don’t have a laboratory. Can you still work at our facilities?', 'Yes. We can set up a portable lab adapted to your space and project requirements.'],
  ['Do I need technical drawings to get started?', 'No. A sketch, a reference or simply a description of your idea is enough to start the conversation.'],
  ['Can you improve something we already have?', 'Yes. We can assess your existing product, equipment or system and identify what can be improved.'],
  HOME === 'a' ? ['Can you tell us whether our idea is possible before we commit to the project?', 'Yes. We start with a technical assessment to find out whether your idea can be built and how. The cost of this stage depends on the type of project.']
    : ['Can you develop a prototype before we commit to production?', 'Yes. We can build and test a prototype so you can evaluate its performance before moving forward.'],
  ['How do you determine the cost of a project?', 'After an initial assessment, we prepare a tailored proposal outlining the scope, timeline and estimated cost.']
];
