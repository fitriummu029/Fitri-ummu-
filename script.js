// Smooth scrolling for nav links
document.querySelectorAll("nav .nav-links a").forEach(link => {
  link.addEventListener('click', function(e) {
    // Only smooth scroll for hash links
    if(this.hash) {
      e.preventDefault();
      const target = document.querySelector(this.hash);
      if(target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Set active class
        document.querySelectorAll("nav .nav-links a").forEach(a => a.classList.remove('active'));
        this.classList.add('active');
      }
    }
  });
});

// Skills progress bar, animate on scroll into view
function animateProgressBars() {
  const bars = document.querySelectorAll('.progress-bar .progress');
  const section = document.querySelector('.skills-section');
  if(!section) return;
  const sectionTop = section.getBoundingClientRect().top;
  const sectionVisible = window.innerHeight - 100 > sectionTop;
  bars.forEach(bar => {
    if(sectionVisible) {
      const width = bar.getAttribute('style').match(/width:\s*([0-9]+)%/);
      if(width) {
        bar.style.width = width[1] + '%';
        bar.classList.add('animated');
      }
    } else {
      bar.style.width = '0';
      bar.classList.remove('animated');
    }
  });
}
window.addEventListener('scroll', animateProgressBars);
window.addEventListener('load', animateProgressBars);

// Project filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.getAttribute('data-filter');
    document.querySelectorAll('.project-card').forEach(card => {
      if(filter === "all" || card.dataset.category === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Project modal logic
const modal = document.getElementById('modal');
const modalDetail = document.getElementById('modal-detail');
document.querySelectorAll('.project-card .detail-btn').forEach((btn, idx) => {
  btn.addEventListener('click', function() {
    // Data project bisa lebih lengkap, diedit pada modalDetail.innerHTML berikut
    const card = btn.closest('.project-card');
    modalDetail.innerHTML = `
      <h3>${card.querySelector('h3').textContent}</h3>
      <img src="${card.querySelector('img').src}" alt="">
      <p><strong>Kategori:</strong> ${card.dataset.category}</p>
      <p>Deskripsi singkat tentang projek ini. Anda bisa menggantinya sesuai kebutuhan.</p>
    `;
    modal.style.display = 'block';
  });
});
document.querySelector('.modal .close').onclick = function() {
  modal.style.display = 'none';
};
window.onclick = function(e) {
  if(e.target == modal) modal.style.display = 'none';
};

// Contact form validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;

  const name = this.name;
  const email = this.email;
  const message = this.message;

  document.querySelectorAll('.error-msg').forEach(msg => msg.style.display = 'none');

  if(!name.value.trim()) {
    showError(name, "Nama wajib diisi");
    valid = false;
  }
  if(!email.value.trim()) {
    showError(email, "Email wajib diisi");
    valid = false;
  } else if(!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email.value.trim())) {
    showError(email, "Format email tidak valid");
    valid = false;
  }
  if(!message.value.trim()) {
    showError(message, "Pesan wajib diisi");
    valid = false;
  }

  if(valid) {
    alert("Terima kasih! Pesan Anda terkirim.");
    this.reset();
  }
});

function showError(input, message) {
  const errorMsg = input.parentElement.querySelector('.error-msg');
  if(errorMsg) {
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
  }
}
