const projects = [
  {
    title: 'Otis Dynamics', category: 'ROBOTICS RESEARCH', anchor: 'otis-dynamics',
    description: 'An illustrative mobile manipulator showing the wheeled base, sensing head, team-built arm, and magnetic tactile-sensing research.',
    parts: [
      ['Mobile base', 'My main contributions cover low-level firmware, BLDC controller integration, and drivetrain bring-up before higher-level robotics integration.'],
      ['Perception', 'The team platform incorporates LiDAR, depth cameras, ROS 2 navigation research, and RViz visualization.'],
      ['Arm & hand', 'The team collaboratively developed the arm and hand. I assisted with development and integration. Primary design ownership belongs to other team members.'],
      ['Tactile research', 'I am investigating magnets and magnetic-field sensors within soft grippers to estimate grasp state and detect slip. Validation and robot integration remain outstanding.'],
    ],
    scene: '<path class="diagram-ground" d="M241 408h238M260 415h202"/>\
      <g class="diagram-part" data-part="0">\
      <rect class="wheel" x="258" y="337" width="34" height="65" rx="10"/><rect class="wheel" x="415" y="337" width="34" height="65" rx="10"/>\
      <path class="hardware" d="M281 333h145l17 40H266z"/><rect class="hardware-accent" x="302" y="347" width="103" height="33" rx="8"/>\
      <path class="hardware-detail" d="M320 355v17m16-17v17m17-17v17m17-17v17m17-17v17"/><path class="wire" d="M315 331v-28h38v-43"/>\
      <path class="connector" d="M224 350h31"/><rect class="callout" x="22" y="316" width="202" height="79" rx="10"/>\
      <text class="diagram-text" x="38" y="344">Mobile base</text><text class="diagram-small" x="38" y="369">Firmware + BLDC control</text></g>\
      <path class="hardware" d="M322 166h60v158h-60zM309 266h88v62h-88z"/><path class="hardware-detail" d="M332 181h40m-40 17h40m-40 17h40m-40 17h40"/>\
      <g class="diagram-part" data-part="1">\
      <rect class="hardware-accent" x="304" y="104" width="98" height="58" rx="15"/><circle class="lens" cx="331" cy="133" r="10"/><circle class="lens" cx="375" cy="133" r="10"/>\
      <path class="hardware-detail" d="M328 104V86h50v18"/><ellipse class="hardware-accent" cx="353" cy="84" rx="29" ry="9"/>\
      <path class="scan" d="M300 77q53-45 106 0m-118-11q65-59 130 0"/><path class="connector" d="M224 114h78"/>\
      <rect class="callout" x="22" y="77" width="202" height="77" rx="10"/><text class="diagram-text" x="38" y="106">Perception</text><text class="diagram-small" x="38" y="132">LiDAR + depth camera</text></g>\
      <g class="diagram-part" data-part="2">\
      <path class="arm-outline" d="M384 193l58 54 43-66"/><path class="arm-inner" d="M384 193l58 54 43-66"/>\
      <circle class="joint" cx="384" cy="193" r="15"/><circle class="joint" cx="442" cy="247" r="15"/><circle class="joint" cx="485" cy="181" r="12"/>\
      <path class="gripper" d="M485 170l-12-20 13-13m0 33 13-20-2-14"/><path class="connector" d="M457 247h37v-13h29"/>\
      <rect class="callout" x="523" y="202" width="176" height="78" rx="10"/><text class="diagram-text" x="539" y="231">Arm &amp; hand</text><text class="diagram-small" x="539" y="256">Team-developed</text></g>\
      <g class="diagram-part research" data-part="3"><path class="connector" d="M492 133l45-33"/>\
      <rect class="callout" x="523" y="39" width="176" height="79" rx="10"/><text class="diagram-text" x="539" y="67">Tactile sensing</text><text class="diagram-small" x="539" y="93">Ongoing research</text>\
      <circle class="research-zone" cx="486" cy="148" r="28"/></g>\
      <rect class="software-strip" x="171" y="435" width="378" height="31" rx="8"/><text class="diagram-small" text-anchor="middle" x="360" y="456">ROS 2 · Navigation research · RViz</text>',
  },
  {
    "title": "FulfillAI 2.0",
    "category": "RESEARCH INFRASTRUCTURE",
    "anchor": "fulfillai",
    "description": "Five independently usable research engines connect worlds and computational models through controlled interactions, reproducible experiments, and verified analysis. This is an illustrative architecture diagram.",
    "parts": [
        [
            "Environment Engine",
            "Define the world, observations, logical clock, and repeatable starting state. Environments include physical simulation, spatial tasks, and abstract causal rules."
        ],
        [
            "Model Engine",
            "Register an exact computational system version and expose its supported operations. Python, process, executable, and service adapters do not prescribe one learning architecture."
        ],
        [
            "Interaction Engine",
            "Control what each participant observes, when it runs, which actions it may take, and how feedback and checkpoints are coordinated."
        ],
        [
            "Experiment Engine",
            "Pin the protocol, dispatch independent trials, preserve interrupted attempts, and recover compatible checkpoints with traceable scientific evidence."
        ],
        [
            "Analytics Engine",
            "Analyze verified evidence snapshots with explicit trial and attempt selection, retained failures and missing data, comparisons, uncertainty estimates, and reproducible reports."
        ]
    ],
    "scene": "<path class=\"connector directed\" d=\"M175 174v25h105v16M545 174v25H440v16M280 309v23H175v18M440 309v23h105v18M315 396h90\"/>\n<g class=\"diagram-part\" data-part=\"0\"><rect class=\"callout\" x=\"35\" y=\"80\" width=\"280\" height=\"94\" rx=\"12\"/><text class=\"diagram-text\" x=\"55\" y=\"111\">Environment Engine</text><text class=\"diagram-small\" x=\"55\" y=\"139\">Worlds · sensors · logical time</text><text class=\"diagram-small\" x=\"55\" y=\"160\">Seeded reset and snapshots</text></g>\n<g class=\"diagram-part\" data-part=\"1\"><rect class=\"callout\" x=\"405\" y=\"80\" width=\"280\" height=\"94\" rx=\"12\"/><text class=\"diagram-text\" x=\"425\" y=\"111\">Model Engine</text><text class=\"diagram-small\" x=\"425\" y=\"139\">Versioned systems and workers</text><text class=\"diagram-small\" x=\"425\" y=\"160\">State · learning · operations</text></g>\n<g class=\"diagram-part\" data-part=\"2\"><rect class=\"callout\" x=\"220\" y=\"215\" width=\"280\" height=\"94\" rx=\"12\"/><text class=\"diagram-text\" x=\"240\" y=\"246\">Interaction Engine</text><text class=\"diagram-small\" x=\"240\" y=\"274\">Audience · timing · feedback</text><text class=\"diagram-small\" x=\"240\" y=\"295\">Permissions and checkpoints</text></g>\n<g class=\"diagram-part\" data-part=\"3\"><rect class=\"callout\" x=\"35\" y=\"350\" width=\"280\" height=\"94\" rx=\"12\"/><text class=\"diagram-text\" x=\"55\" y=\"381\">Experiment Engine</text><text class=\"diagram-small\" x=\"55\" y=\"409\">Pinned plans · independent trials</text><text class=\"diagram-small\" x=\"55\" y=\"430\">Recovery and sealed evidence</text></g>\n<g class=\"diagram-part\" data-part=\"4\"><rect class=\"callout\" x=\"405\" y=\"350\" width=\"280\" height=\"94\" rx=\"12\"/><text class=\"diagram-text\" x=\"425\" y=\"381\">Analytics Engine</text><text class=\"diagram-small\" x=\"425\" y=\"409\">Verified snapshots and comparisons</text><text class=\"diagram-small\" x=\"425\" y=\"430\">Reproducible research reports</text></g>\n<text class=\"diagram-small\" x=\"360\" y=\"42\" text-anchor=\"middle\">Agent CLI / SDK · human Research Workspace</text>"
},
  {
    title: 'AWD Electric Go-Kart', category: 'ELECTRONICS FUNCTIONAL', anchor: 'go-kart',
    description: 'An illustrative top view showing four independent wheel drives, four controllers, Teensy control signals, and power distribution. Dashed outlines identify pending work.',
    parts: [
      ['Four wheel drives', 'Four 6.5-inch hoverboard BLDC hub motors use four independent ZS-X11H controllers. Electronics function, while vehicle-level mechanical integration remains pending.'],
      ['Teensy 4.0', 'I independently developed and tested firmware for speed, direction, and electronic braking. Light lines show control relationships with the four controllers.'],
      ['36 V power', 'A 36 V lithium-ion power system supplies the motor controllers. Orange lines show power distribution schematically.'],
      ['Planned control', 'Steering sensing and mechanical integration are in development. Independent torque vectoring and a custom VCU PCB are planned, with vehicle-level validation still outstanding.'],
    ],
    scene: '<text class="diagram-small" text-anchor="middle" x="360" y="41">Top view · electrical architecture</text>\
      <path class="chassis-pending" d="M252 79h216l26 322H226z"/><path class="steering-pending" d="M315 106h90m-45 0v52"/>\
      <text class="diagram-small" text-anchor="middle" x="360" y="433">Chassis &amp; steering integration pending</text>\
      <g class="diagram-part" data-part="0">\
      <rect class="wheel" x="191" y="110" width="37" height="75" rx="12"/><rect class="wheel" x="492" y="110" width="37" height="75" rx="12"/>\
      <rect class="wheel" x="191" y="321" width="37" height="75" rx="12"/><rect class="wheel" x="492" y="321" width="37" height="75" rx="12"/>\
      <path class="axle" d="M228 148h39m186 0h39M228 358h39m186 0h39"/>\
      <rect class="controller" x="266" y="135" width="47" height="29" rx="5"/><rect class="controller" x="407" y="135" width="47" height="29" rx="5"/>\
      <rect class="controller" x="266" y="345" width="47" height="29" rx="5"/><rect class="controller" x="407" y="345" width="47" height="29" rx="5"/>\
      <path class="connector" d="M168 134h22"/><rect class="callout" x="15" y="93" width="153" height="83" rx="10"/>\
      <text class="diagram-text" x="29" y="121">4 wheel drives</text><text class="diagram-small" x="29" y="146">4 controllers</text><text class="diagram-small" x="29" y="165">ZS-X11H</text></g>\
      <g class="diagram-part" data-part="1"><path class="wire" d="M330 233h-41v-63m102 63h40v-63M330 250h-41v89m102-89h40v89"/>\
      <rect class="pcb" x="310" y="218" width="101" height="49" rx="7"/><rect class="chip" x="343" y="228" width="34" height="28" rx="3"/>\
      <path class="pcb-pins" d="M320 213v8m14-8v8m14-8v8m14-8v8m14-8v8m14-8v8M320 265v8m14-8v8m14-8v8m14-8v8m14-8v8m14-8v8"/>\
      <path class="connector" d="M418 243h118"/><rect class="callout" x="536" y="205" width="170" height="77" rx="10"/>\
      <text class="diagram-text" x="550" y="235">Teensy 4.0</text><text class="diagram-small" x="550" y="261">Motor commands</text></g>\
      <g class="diagram-part" data-part="2"><path class="power-wire" d="M325 318v-21h-65V185h29v-15m-29 127v42h29m107-21v-21h65V185h-30v-15m30 127v42h-30"/>\
      <rect class="battery" x="318" y="310" width="88" height="64" rx="8"/><path class="battery-mark" d="M345 325v12m-6-6h12m27 0h12"/>\
      <text class="diagram-text" text-anchor="middle" x="362" y="361">36 V</text><path class="connector" d="M170 281h70v58h70"/>\
      <rect class="callout" x="15" y="248" width="155" height="72" rx="10"/><text class="diagram-text" x="29" y="277">Power supply</text><text class="diagram-small" x="29" y="302">Lithium-ion · 36 V</text></g>\
      <g class="diagram-part research" data-part="3"><path class="connector" d="M536 358h-29v-69H409"/>\
      <rect class="callout" x="536" y="321" width="170" height="80" rx="10"/><text class="diagram-text" x="550" y="349">Torque vectoring</text><text class="diagram-small" x="550" y="376">Planned control</text></g>\
      <path class="wire" d="M28 462h32"/><text class="diagram-small" x="70" y="468">Control</text>\
      <path class="power-wire" d="M211 462h32"/><text class="diagram-small" x="253" y="468">Power</text>\
      <path class="chassis-pending" d="M402 462h32"/><text class="diagram-small" x="444" y="468">Pending work</text>',
  },
];

const walkthroughs = {
  'otis-dynamics': [
    [0, 'Bring up the mobile base', 'My low-level firmware and BLDC controller integration establish the physical drivetrain before higher-level robotics control is added.'],
    [1, 'Sense the environment', 'LiDAR and depth-camera inputs support the team’s perception and ROS 2 navigation research, with RViz used for visualization.'],
    [2, 'Integrate manipulation', 'The arm and hand are team-developed subsystems. My work includes assisting with their development and electromechanical integration.'],
    [3, 'Research tactile feedback', 'Magnetic sensing in soft grippers is an ongoing research workstream. Grasp-state estimation, slip detection, validation, and integration remain under investigation.'],
  ],
  fulfillai: [
    [
        0,
        "Define the experiment’s world",
        "Choose the environment, seed, sensors, and observation settings. Retain the initial state and configuration so comparisons can be repeated."
    ],
    [
        1,
        "Register the computational system",
        "Select the exact model package and the operations it supports. Learning and memory are capabilities to study, not assumptions imposed by the platform."
    ],
    [
        2,
        "Control the interaction",
        "Bind observation audiences, sampling rates, permissions, actions, and feedback while coordinating logical time across participants."
    ],
    [
        3,
        "Run independent trials and preserve evidence",
        "Pin the plan, dispatch trials, retain failed or interrupted attempts, and recover supported checkpoints without losing their provenance."
    ],
    [
        4,
        "Compare results and reproduce the report",
        "Use verified finalized evidence to compare conditions, retain missingness and failures, inspect uncertainty, and export the analysis."
    ]
],
  'go-kart': [
    [2, 'Distribute electrical power', 'The 36 V lithium-ion system supplies four independent ZS-X11H controllers. Orange traces illustrate the power connections.'],
    [1, 'Send motor commands', 'The Teensy 4.0 firmware sends speed, direction, and braking commands. Light traces illustrate these tested control relationships.'],
    [0, 'Control four wheel drives', 'Four hub motors have independent controllers. The electronics function, while chassis assembly and vehicle-level mechanical integration remain pending.'],
    [3, 'Develop the next control layer', 'Steering sensing and mechanical integration are active work. Torque vectoring, a custom VCU PCB, and vehicle-level validation are planned.'],
  ],
};

const viewer = document.querySelector('.viewer');
const model = viewer.querySelector('.model');
const scene = model.querySelector('.diagram-scene');
const picker = [...viewer.querySelectorAll('[data-model]')];
const parts = viewer.querySelector('.parts');
const note = viewer.querySelector('.part-note');
const caseLink = viewer.querySelector('.case-link');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const walkthroughControls = document.createElement('div');
walkthroughControls.className = 'walkthrough-controls';
walkthroughControls.innerHTML = '<button type="button" class="walkthrough-toggle" aria-pressed="false">Play walkthrough</button><button type="button" class="walkthrough-previous" hidden>Previous</button><span class="walkthrough-progress" hidden></span><button type="button" class="walkthrough-next" hidden>Next</button><button type="button" class="walkthrough-exit" hidden>Exit walkthrough</button>';
viewer.querySelector('.model-layout').before(walkthroughControls);
const stepTitle = document.createElement('p');
stepTitle.className = 'walkthrough-step';
stepTitle.hidden = true;
note.before(stepTitle);
const playButton = walkthroughControls.querySelector('.walkthrough-toggle');
const previousButton = walkthroughControls.querySelector('.walkthrough-previous');
const nextButton = walkthroughControls.querySelector('.walkthrough-next');
const exitButton = walkthroughControls.querySelector('.walkthrough-exit');
const progress = walkthroughControls.querySelector('.walkthrough-progress');
let project;
let selectedPart = 0;
let walkthroughStep = -1;
let walkthroughTimer = null;

function updateWalkthroughControls() {
  const playing = walkthroughTimer !== null;
  const active = walkthroughStep >= 0;
  viewer.classList.toggle('is-playing', playing);
  playButton.setAttribute('aria-pressed', String(playing));
  playButton.textContent = playing ? 'Pause walkthrough' : active ? 'Continue walkthrough' : 'Play walkthrough';
  for (const element of [previousButton, nextButton, exitButton, progress, stepTitle]) element.hidden = !active;
  note.setAttribute('aria-live', playing ? 'off' : 'polite');
  if (active) progress.textContent = (walkthroughStep + 1) + ' / ' + walkthroughs[project.anchor].length;
}

function pauseWalkthrough() {
  clearInterval(walkthroughTimer);
  walkthroughTimer = null;
  updateWalkthroughControls();
}

function resetWalkthrough() {
  clearInterval(walkthroughTimer);
  walkthroughTimer = null;
  walkthroughStep = -1;
  updateWalkthroughControls();
}

function showWalkthroughStep() {
  const [index, title, description] = walkthroughs[project.anchor][walkthroughStep];
  selectPart(index);
  stepTitle.textContent = title;
  note.textContent = description;
  updateWalkthroughControls();
}

function selectPart(index) {
  selectedPart = index;
  [...parts.children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  scene.querySelectorAll('[data-part]').forEach(group => group.setAttribute('aria-pressed', String(Number(group.dataset.part) === index)));
  note.textContent = project.parts[index][1];
  if (!reducedMotion.matches) {
    note.getAnimations().forEach(animation => animation.cancel());
    note.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 220, easing: 'ease-out' });
  }
}

function selectProject(index) {
  resetWalkthrough();
  project = projects[index];
  viewer.dataset.project = project.anchor;
  picker.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  viewer.querySelector('.model-heading').textContent = project.title;
  viewer.querySelector('.model-category').textContent = project.category;
  model.querySelector('title').textContent = project.title + ' system overview';
  model.querySelector('desc').textContent = project.description;
  scene.innerHTML = project.scene;
  caseLink.href = viewer.dataset.initialProject ? '#section-0' : 'projects/' + project.anchor + '.html';
  caseLink.textContent = viewer.dataset.initialProject ? 'Read project details' : 'Read the case study';
  parts.replaceChildren(...project.parts.map(([name], i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.addEventListener('click', () => {
      resetWalkthrough();
      selectPart(i);
    });
    return button;
  }));
  scene.querySelectorAll('[data-part]').forEach(group => {
    const index = Number(group.dataset.part);
    group.setAttribute('role', 'button');
    group.setAttribute('tabindex', '0');
    group.setAttribute('aria-label', project.parts[index][0]);
    group.addEventListener('click', () => {
      resetWalkthrough();
      selectPart(index);
    });
    group.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        resetWalkthrough();
        selectPart(index);
      }
    });
  });
  scene.querySelector('.warehouse-robot')?.classList.add('robot-travel');
  selectPart(0);
  if (!reducedMotion.matches) {
    scene.getAnimations().forEach(animation => animation.cancel());
    scene.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
  }
}

playButton.addEventListener('click', () => {
  if (walkthroughTimer !== null) {
    pauseWalkthrough();
    return;
  }
  if (walkthroughStep < 0) walkthroughStep = 0;
  walkthroughTimer = window.setInterval(() => {
    walkthroughStep = (walkthroughStep + 1) % walkthroughs[project.anchor].length;
    showWalkthroughStep();
  }, 5000);
  showWalkthroughStep();
});
previousButton.addEventListener('click', () => {
  pauseWalkthrough();
  walkthroughStep = (walkthroughStep + walkthroughs[project.anchor].length - 1) % walkthroughs[project.anchor].length;
  showWalkthroughStep();
});
nextButton.addEventListener('click', () => {
  pauseWalkthrough();
  walkthroughStep = (walkthroughStep + 1) % walkthroughs[project.anchor].length;
  showWalkthroughStep();
});
exitButton.addEventListener('click', () => {
  resetWalkthrough();
  selectPart(selectedPart);
  playButton.focus();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseWalkthrough();
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) {
    pauseWalkthrough();
    for (const element of [scene, note]) element.getAnimations().forEach(animation => animation.cancel());
  }
});
picker.forEach((button, index) => button.addEventListener('click', () => selectProject(index)));
viewer.hidden = false;
const initialProject = projects.findIndex(item => item.anchor === viewer.dataset.initialProject);
selectProject(Math.max(0, initialProject));
