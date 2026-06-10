/* ============================================================
   Sayuni Perera — Portfolio JavaScript
   ============================================================

   HOW TO ADD YOUR REAL IMAGES & LINKS:
   ─────────────────────────────────────
   1. Create a folder called "images/" next to index.html
   2. Add your image files there (e.g. images/post1.jpg)
   3. Update the relevant data objects below

   ──────────────────────────────────────────────────────────
   SECTION 1 ─ SOCIAL MEDIA POST DATA
   Set "imageSrc" to your image path, e.g. "images/post1.jpg"
   Leave null to show a placeholder.
   ──────────────────────────────────────────────────────────
*/
const postData = {
  s1: { title: 'ENVOY Volume III - Issue 1',     imageSrc: "1st Issue Flyer.png" },
  s2: { title: 'ENVOY Volume III - Issue 2',     imageSrc: "2nd Issue Flyer.png" },
  s3: { title: 'ENVOY Volume III - Issue 3',     imageSrc: "3rd Issue Flyer.png" },
  s4: { title: 'ENVOY Volume III - Issue 4',     imageSrc: "4th Issue Flyer.png" },
  s5: { title: 'Nature Post I',         imageSrc: "NATURE.jpg" },
  s6: { title: 'Nature Post II',   imageSrc: "hummingbird.jpg" },
};

/* ──────────────────────────────────────────────────────────
   SECTION 2 ─ CERTIFICATION LIGHTBOX DATA
   Set "imageSrc" to the cert image path, e.g. "images/cert-ibm.jpg"
   Set "link" to the certificate URL.
   ────────────────────────────────────────────────────────── */
const lbData = {
  'cert-ibm':    { title: 'IBM Data Analyst Professional Certificate', desc: 'Issued by IBM. Currently in progress.',            imageSrc: null, link: '#' },
  'cert-google': { title: 'Google AI Essentials',                      desc: 'Issued by Google.',                              imageSrc: "google.jpeg", link: 'https://www.coursera.org/account/accomplishments/specialization/UKBLDII4H8SY' },
  'cert-ai':     { title: 'Introduction to Artificial Intelligence',   desc: 'Issued by SimpliLearn.',                         imageSrc: "AI.jpeg", link: 'https://simpli-web.app.link/e/jKPX6kKHaWb' },
  'cert-python': { title: 'Python for Beginners',                      desc: 'Issued by SimpliLearn.',                         imageSrc: "Python.jpeg", link: 'https://simpli-web.app.link/e/eYqVuKG5cWb' },
  'cert-pm':     { title: 'Foundations of Project Management',         desc: 'Issued by University of Moratuwa.',              imageSrc: "PM.jpeg", link: 'https://open.uom.lk/lms/mod/customcert/verify_certificate.php' },
  /* Digital Marketing Suite — individual certs */
  dm1: { title: 'Basics of Digital Marketing',          desc: 'Issued by UniAthena.', imageSrc: "DM1.jpeg", link: 'https://uniathena.com/verify/certificate?certID=8707-9210-3938' },
  dm2: { title: 'Basics of Digital Marketing Analytics',desc: 'Issued by UniAthena.', imageSrc: "DM2.jpeg", link: 'https://uniathena.com/verify/certificate?certID=6859-2300-8013' },
  dm3: { title: 'Basics of Social Media Marketing',     desc: 'Issued by UniAthena.', imageSrc: "DM3.jpeg", link: 'https://uniathena.com/verify/certificate?certID=7303-8303-4282' },
  dm4: { title: 'Basics of Content Marketing',          desc: 'Issued by UniAthena.', imageSrc: "DM4.jpeg", link: 'https://uniathena.com/verify/certificate?certID=6822-7951-7400' },
  dm5: { title: 'Basics of Digital Marketing Trends',   desc: 'Issued by UniAthena.', imageSrc: "DM5.jpeg", link: 'https://uniathena.com/verify/certificate?certID=6749-4517-8419' },
};

/* ──────────────────────────────────────────────────────────
   SECTION 3 ─ MODAL DATA
   (Education, Leadership, Achievements, FYP)

   "images" — array of image paths, e.g. ["images/uni1.jpg", "images/uni2.jpg"]
              Leave as [] to show placeholders (imgCount controls how many).
   "imgCount" — number of placeholder slots shown when images[] is empty.
   "desc"    — description paragraph shown below images.
   ────────────────────────────────────────────────────────── */
const modalData = {

  /* ── FYP ── */
  'fyp-main': {
    title: 'E-Learning Platform for Problem Analysis and Program Design Guidance with Gamification and Personalized Feedback',
    sub: 'Final Year Research Project - Team Leader',
    images: ["Home Page.png", "NLP.png", "Feedback 1.png", "Feedback 2.png"],   /* e.g. ["images/fyp1.jpg","images/fyp2.jpg","images/fyp3.jpg","images/fyp4.jpg"] */
    imgCount: 4,
    desc: 'An AI-driven e-learning platform for beginner programmers. <br><br>Many beginner IT students struggle with programming not because they cannot write code, but because they often skip the most important stage before coding, understanding the problem, building logic, and designing the solution. <br>Our web-based e-learning platform allows students to enter a programming problem in natural language. The system then analyzes the problem and breaks it down into guided sub-questions, helping learners understand the logic step by step. After that, students write their own pseudocode. The system generates a reference pseudocode, compares it with the student’s solution, and provides personalized feedback to help them identify mistakes, improve their logic, and learn through reflection.<br><br>Led the overall project planning and cordinating activities, as the leader of the team.'
  },

  /* ── EDUCATION ── */
  edu1: {
    title: 'BSc. Information Technology',
    sub: 'Rajarata University of Sri Lanka',
    images: [],   /* e.g. ["images/uni1.jpg","images/uni2.jpg","images/uni3.jpg"] */
    imgCount: 3,
    desc: 'Final year Information Technology undergraduate with a strong interest in Data Analytics, Artificial Intelligence, Digital Marketing and Technology driven Business Management. '
  },
  edu2: {
    title: 'CIMA — Chartered Institute of Management Accountants',
    sub: 'Cert BA completed · Operational Level in progress',
    images: ["CIMA1.jpeg", "CIMA2.jpeg"],
    imgCount: 2,
    desc: 'Pursuing CIMA to build deep expertise in management accounting, finance, and business operations.'
  },
  edu3: {
    title: 'Diploma in Digital Marketing & Graphic Design',
    sub: 'Belmont Institute of Higher Education, Colombo',
    images: [],
    imgCount: 2,
    desc: 'Comprehensive diploma covering digital marketing strategies, graphic design principles, and creative content production for modern digital platforms.'
  },
  edu4: {
    title: 'G.C.E. Advanced Level',
    sub: 'Mahinda Rajapaksha College Homagama | 2020',
    images: ["AL.jpeg"],
    imgCount: 1,
    desc: 'Completed A/Ls in ICT (B), Accounting (C), and Economics (C) — a foundation that naturally bridges technology and finance.'
  },

  /* ── CERT SUITE (opens sub-list, no images needed here) ── */
  'cert-dm-suite': {
    title: 'Digital Marketing Suite',
    sub: 'UniAthena — 5 Certifications',
    isSuite: true
  },

  /* ── LEADERSHIP ── */
  lead1: {
    title: 'Editor in Chief',
    sub: 'Rotaract Club of Rajarata University of Sri Lanka | Term 25/26',
    images: ["BOD.jpeg", "editor1.jpg", "editor2.jpg", "editor3.jpg"],   /* e.g. ["images/rotaract-letter.jpg"] */
    imgCount: 4,
    desc: 'Leading the editorial team (which contains of the graphic designing team and the content writing team) as the Editor in Chief, overseeing content strategy, magazine production, and communications for the Rotaract Club. Previously served as Content Writer in Term 24/25.'
  },
  lead2: {
    title: 'Content Writer — WIE Affinity Group',
    sub: 'IEEE Student Branch, Rajarata University | 2024–2026',
    images: ["WIE SL.jpeg"],
    imgCount: 1,
    desc: 'Creating engaging content for the Women in Engineering affinity group, promoting gender inclusivity in STEM and showcasing achievements of women in technology.'
  },
  lead3: {
    title: 'Content Writer — Women in FOSS Community',
    sub: 'Rajarata University | 2024–2026',
    images: [],
    imgCount: 1,
    desc: 'Contributing content that promotes open source software participation among women, encouraging a more inclusive developer community.'
  },
  lead4: {
    title: 'Content Writer — ARICT',
    sub: 'Association of Rajarata ICT | Present',
    images: [],
    imgCount: 1,
    desc: 'Writing and curating content for the official ICT association of Rajarata University, covering tech events, news, and community updates.'
  },
  lead5: {
    title: 'Secretarial Team Member — MS Club',
    sub: 'Rajarata University | Present',
    images: ["MS1.jpg", "MS2.jpeg", ""],
    imgCount: 3,
    desc: 'Supporting secretarial operations, managing documentation, communications, and administrative coordination for the MS Club.'
  },
  lead6: {
    title: 'Senior Prefect & English Media Unit President',
    sub: 'Kottawa Dharmapala Maha Vidyalaya | 2016–2018',
    images: ["SP1.jpeg", "SP2.jpeg", "MU2.jpeg", "MU1.jpeg"],
    imgCount: 4,
    desc: 'Served as Senior Prefect from 2016–2018 and as President of the English Media Unit in 2017, leading school-level media and literary activities.'
  },

  /* ── ACHIEVEMENTS ── */
  ach1: {
    title: 'Sri Lanka University Games (SLUG) 2025 — Swimming',
    sub: 'Represented Rajarata University',
    images: ["slug1.jpeg", "slug2.jpeg", "slug3.jpeg"],
    imgCount: 3,
    desc: 'Proudly represented Rajarata University of Sri Lanka at the 15th Sri Lanka University Games 2025 as a member of the university swimming team. <br>Grateful for the support of my university, coaches and teammates, who made this experience possible. <br>Proud to compete, proud to represent.'
  },
  ach2: {
    title: 'Inter University Games (IUG) 2024 — Swimming',
    sub: 'Represented Rajarata University',
    images: ["IUG1.jpeg", "IUG2.jpeg", "IUG3.jpeg", "IUG4.jpeg"],
    imgCount: 4,
    desc: 'Represented Rajarata University at the Inter University Games 2024 as a member of the university swimming team.The Inter University swimming tournament was held at the University of Sri Jayawardenapura'
  },
  ach3: {
    title: "1st Runner's Up — 50m x 4 Freestyle & Medley Relay",
    sub: 'Inter Faculty Sports Tournament 2025',
    images: ["20251.jpeg", "20252.jpeg", "20253.jpeg", "20254.jpeg"],
    imgCount: 4,
    desc: "Achieved 1st Runner's Up in both the 50m x 4 Freestyle Relay and 50m x 4 Medley Relay (women) at the Inter Faculty Sports Tournament 2025."
  },
  ach4: {
    title: 'Championship — 50m x 4 Freestyle Relay',
    sub: "University Fresher's Meet 2024",
    images: ["20245.jpeg", "20246.jpeg", "20247.jpeg", "20248.jpeg"],
    imgCount: 4,
    desc: "Won the championship in the 50m x 4 Freestyle Relay (women) at the University Fresher's Meet 2024."
  },
  ach5: {
    title: "2nd Runner's Up — 50m Backstroke & Breaststroke",
    sub: "University Fresher's Meet 2024",
    images: ["20241.jpeg", "20243.jpeg", "20242.jpeg", "20244.jpeg"],
    imgCount: 4,
    desc: "Achieved 2nd Runner's Up in both 50m Backstroke and 50m Breaststroke (women) at the University Fresher's Meet 2024."
  },
  ach6: {
    title: 'Badminton Championship',
    sub: "Fresher's Meet 2024",
    images: ["bd1.jpeg", "bd2.jpeg", "bd3.jpeg"],
    imgCount: 3,
    desc: "Won the Badminton Championship at the University Fresher's Meet 2024."
  },
  ach7: {
    title: 'All-island 1st Place — Group Singing Competition',
    sub: 'All Ceylon Buddhist Congress',
    images: ["singing.jpeg"],
    imgCount: 1,
    desc: 'Won the all-island 1st place in the group singing competition organized by the All Ceylon Buddhist Congress. It was a proud moment to represent my school and achieve this honor at a national level, showcasing our talent and dedication to music. <br>My heartiest gratitude to our music teacher Mr. Nalin Perera, without whom this achievement would not have been possible.'
  },
  ach8: {
    title: 'English Day Competition Placements',
    sub: 'Divisional to Zonal Level · 2012–2017',
    images: ["s1.jpeg", "s2.jpeg", "s3.jpeg", "s4.jpeg", "s5.jpeg", "s6.jpeg", "s7.jpeg", "s8.jpeg", "s9.jpeg", "s10.jpeg", "s11.jpeg", "s12.jpeg", "s13.jpeg", "s14.jpeg"],
    imgCount: 14,
    desc: 'Consecutively won placements in English Day competitions from divisional to zonal level over six years (2012-2017). <br>These include: <br> Creative Writing - Divisional to Zonal Level achievements <br> Dictation - Divisional to Zonal Level achievements <br>Group Singing - Divisional to Zonal Level achievements'
  },
};

/* ──────────────────────────────────────────────────────────
   SECTION 4 ─ DIGITAL MARKETING SUITE CERT LIST
   Update "link" for each cert with the actual certificate URL.
   ────────────────────────────────────────────────────────── */
const dmCerts = [
  { id: 'dm1', name: 'Basics of Digital Marketing',           org: 'UniAthena', link: '#' },
  { id: 'dm2', name: 'Basics of Digital Marketing Analytics', org: 'UniAthena', link: '#' },
  { id: 'dm3', name: 'Basics of Social Media Marketing',      org: 'UniAthena', link: '#' },
  { id: 'dm4', name: 'Basics of Content Marketing',           org: 'UniAthena', link: '#' },
  { id: 'dm5', name: 'Basics of Digital Marketing Trends',    org: 'UniAthena', link: '#' },
];

/* ══════════════════════════════════════
   MODAL FUNCTIONS
══════════════════════════════════════ */
function openModal(key) {
  const d = modalData[key];
  if (!d) return;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalSub').textContent   = d.sub || '';

  let body = '';

  if (d.isSuite) {
    /* Cert suite — show sub-list */
    body = '<div class="cert-sub-list">' +
      dmCerts.map(c =>
        `<div class="cert-sub-item" onclick="openLB('${c.id}')">
          <div>
            <div class="cert-sub-name">${c.name}</div>
            <div class="cert-sub-org">${c.org}</div>
          </div>
          <i class="ti ti-chevron-right" style="color:var(--accent);font-size:16px;"></i>
        </div>`
      ).join('') +
    '</div>';
  } else {
    /* Image grid */
    const count = d.images.length > 0 ? d.images.length : d.imgCount;
    if (count > 0) {
      body += '<div class="modal-img-grid">';
      for (let i = 0; i < count; i++) {
        if (d.images[i]) {
          body += `<div class="modal-img-slot"><img src="${d.images[i]}" alt="Photo ${i + 1}" /></div>`;
        } else {
          body += `<div class="modal-img-slot"><i class="ti ti-photo"></i></div>`;
        }
      }
      body += '</div>';
    }
    if (d.desc) body += `<div class="modal-desc">${d.desc}</div>`;
  }

  document.getElementById('modalBody').innerHTML = body;
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}
function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

/* ══════════════════════════════════════
   LIGHTBOX FUNCTIONS (Certifications)
══════════════════════════════════════ */
function openLB(key) {
  const d = lbData[key];
  if (!d) return;
  document.getElementById('lbTitle').textContent = d.title;

  const imgHtml = d.imageSrc
    ? `<img class="lb-img" src="${d.imageSrc}" alt="${d.title}" />`
    : `<div class="lb-img-ph"><i class="ti ti-certificate"></i></div>`;

  document.getElementById('lbContent').innerHTML =
    `<div class="lb-img-area">${imgHtml}</div>
     <div class="lb-body">
       <div class="lb-desc">${d.desc}</div>
       ${d.link ? `<a class="lb-link" href="${d.link}" target="_blank"><i class="ti ti-external-link"></i> View certificate</a>` : ''}
     </div>`;

  document.getElementById('lightbox').classList.add('open');
}

function closeLB() {
  document.getElementById('lightbox').classList.remove('open');
}
function closeLBOutside(e) {
  if (e.target === document.getElementById('lightbox')) closeLB();
}

/* ══════════════════════════════════════
   SOCIAL POST FULL-SCREEN VIEWER
══════════════════════════════════════ */
function openPost(key) {
  const d = postData[key];
  if (!d) return;
  document.getElementById('postViewerTitle').textContent = d.title;
  document.getElementById('postViewerImg').innerHTML = d.imageSrc
    ? `<img src="${d.imageSrc}" alt="${d.title}" />`
    : `<div class="post-viewer-ph"><i class="ti ti-photo"></i><span>Image placeholder — add your post image in script.js</span></div>`;
  document.getElementById('postViewer').classList.add('open');
}

function closePost() {
  document.getElementById('postViewer').classList.remove('open');
}
function closePostOutside(e) {
  if (e.target === document.getElementById('postViewer')) closePost();
}

/* ══════════════════════════════════════
   PROJECT FILTER
══════════════════════════════════════ */
function filterProjects(cat, event) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');

  const grid = document.getElementById('projectsGrid');
  grid.querySelectorAll('[data-cat]').forEach(card => {
    card.style.display = (card.dataset.cat === cat) ? '' : 'none';
  });

  /* Adjust grid columns per category */
  if (cat === 'magazine') {
    grid.style.gridTemplateColumns = 'repeat(4, 1fr)';
  } else if (cat === 'fyp') {
    grid.style.gridTemplateColumns = '1fr';
  } else {
    grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
  }
}
