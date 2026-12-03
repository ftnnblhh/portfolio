document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. FILTER PROJEK (projects.html)
     Interaction Style: Instructing & Visual Feedback
     ========================================= */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Tukar warna butang yang sedang aktif
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* =========================================
     2. PENUKAR PAPARAN MULTIMEDIA (spotlight.html)
     Interaction Style: Exploring & Direct Feedback
     ========================================= */
  const mediaTabs = document.querySelectorAll('.media-tab');
  const mediaPanels = document.querySelectorAll('.media-panel');

  mediaTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      // Tukar status tab aktif
      mediaTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const targetId = tab.getAttribute('data-target');

      mediaPanels.forEach((panel) => {
        panel.style.display = panel.id === targetId ? 'block' : 'none';
      });
    });
  });

  /* =========================================
     3. VALIDASI BORANG CONTACT (contact.html)
     Design Principles: Constraints & Feedback
     ========================================= */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const nameInput = document.getElementById('senderName');
    const emailInput = document.getElementById('senderEmail');
    const msgInput = document.getElementById('senderMessage');

    const nameErr = document.getElementById('nameError');
    const emailErr = document.getElementById('emailError');
    const msgErr = document.getElementById('msgError');
    const successBox = document.getElementById('successBanner');

    // Hilangkan mesej ralat secara automatik apabila pengguna mula membetulkan input
    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim().length >= 2) nameErr.style.display = 'none';
    });

    emailInput.addEventListener('input', () => {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailPattern.test(emailInput.value.trim())) emailErr.style.display = 'none';
    });

    msgInput.addEventListener('input', () => {
      if (msgInput.value.trim().length >= 10) msgErr.style.display = 'none';
    });

    // Semak semua syarat (Constraints) semasa butang Send ditekan
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      nameErr.style.display = 'none';
      emailErr.style.display = 'none';
      msgErr.style.display = 'none';
      successBox.style.display = 'none';

      // Constraint 1: Nama minimum 2 aksara
      if (nameInput.value.trim().length < 2) {
        nameErr.style.display = 'block';
        isValid = false;
      }

      // Constraint 2: Format e-mel mesti mengandungi '@' dan domain
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        emailErr.style.display = 'block';
        isValid = false;
      }

      // Constraint 3: Mesej minimum 10 aksara
      if (msgInput.value.trim().length < 10) {
        msgErr.style.display = 'block';
        isValid = false;
      }

      // Feedback jika semua syarat dipatuhi
      if (isValid) {
        successBox.style.display = 'block';
        contactForm.reset();
      }
    });
  }
});

/* =========================================
   4. MODAL POP-UP BUTIRAN PROJEK (projects.html)
   Diletakkan di luar DOMContentLoaded supaya boleh dipanggil oleh onclick
   ========================================= */
const projectDetails = {
  catstay: {
    title: "CatStay — Pet Boarding Management System",
    subtitle: "Workshop I Project | Universiti Teknikal Malaysia Melaka (UTeM)",
    note: "Tech Stack: C++, MySQL (XAMPP/MariaDB), Visual Studio 2022",
    heading: "Key System Modules:",
    items: [
      "Customer & Pet Registration: CRUD operations linked directly to relational tables in catstay_db.",
      "Cage Allocation & Check-In/Out: Tracks real-time cage occupancy and boarding duration.",
      "Automated Billing Summary: Calculates total boarding charges based on stay duration and service tier."
    ]
  },
  mbpg: {
    title: "Sistem Arkib Digital & Industrial Training",
    subtitle: "Internship Experience | Majlis Bandaraya Pasir Gudang (MBPG)",
    note: "Status: Internal/Local Server System (Live preview unavailable due to intranet access)",
    heading: "Key Contributions & Internship Activities:",
    items: [
      "Sistem Arkib Development: Designed database tables and web interfaces to digitize, categorize, and search archived departmental records.",
      "Requirement Gathering & Testing: Collaborated with MBPG staff to map document workflows and verify record retrieval accuracy.",
      "IT & Technical Support: Assisted in workstation troubleshooting, network connectivity checks, and hardware/software maintenance across departments.",
      "Administrative & Event Support: Participated in official council technical setups, data entry verification, and ICT documentation."
    ]
  },
  skta: {
    title: "Sistem Pelawat SKTA",
    subtitle: "Final Year Project (FYP) | Diploma in Information Technology (Digital Technology)",
    note: "Status: Archived Academic Project (Hosting expired post-graduation)",
    heading: "Key System Modules:",
    items: [
      "Digital Visitor Check-In/Out: Replaced manual guardhouse logbooks with structured form validation and automatic timestamps.",
      "Purpose & Destination Tracking: Categorized visitors (parents, contractors, official guests) for school security monitoring.",
      "Admin Dashboard & Reporting: Allowed school administrators to filter daily visitor logs and export attendance records."
    ]
  },
  roadhub: {
    title: "roadHUB — Travel Booking Mobile Wireframe",
    subtitle: "Human-Computer Interaction (BITM 2313) | UTeM",
    note: "Focus Area: Trip Search, Operator Listing, Sort & Filter Flows",
    heading: "HCI Principles Applied:",
    items: [
      "Consistency & Standards: Standardized status bars, iconography, and 5-tab bottom navigation across all 4 team members.",
      "Recognition Rather Than Recall: Displayed quick route history, clear seat availability counts, and visual filter pills.",
      "Flexibility & Efficiency of Use: Added one-tap origin/destination swap buttons and multi-criteria sorting."
    ]
  }
};

function openModal(key) {
  const data = projectDetails[key];
  if (!data) return;

  const listItems = data.items.map(item => `<li>${item}</li>`).join('');
  document.getElementById('modalContent').innerHTML = `
    <span class="hero-tag">${data.subtitle}</span>
    <h2 style="margin: 0.4rem 0 0.6rem; font-size: 1.5rem;">${data.title}</h2>
    <p style="font-size: 0.85rem; color: var(--accent); margin-bottom: 1rem;">${data.note}</p>
    <h4 style="margin-bottom: 0.4rem;">${data.heading}</h4>
    <ul class="modal-list">${listItems}</ul>
  `;
  document.getElementById('projectModal').style.display = 'flex';
}

function closeModal(event) {
  if (event.target.id === 'projectModal') {
    document.getElementById('projectModal').style.display = 'none';
  }
}

function forceCloseModal() {
  document.getElementById('projectModal').style.display = 'none';
}