

// Cookie Consent Banner
(function () {
  const STORAGE_KEY = "jkmaini_cookie_consent";

  function createCookieBanner() {
    if (document.getElementById("cookieConsentBanner")) {
      return document.getElementById("cookieConsentBanner");
    }

    const banner = document.createElement("div");
    banner.id = "cookieConsentBanner";
    banner.className = "cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookie Consent");

    banner.innerHTML = `
      <div class="cookie-banner__content">
        <p class="cookie-banner__text">
          <strong>We respect the privacy of our online visitors.</strong> JK Maini Group and its subsidiaries, and third-party service providers use cookies to improve your experience on our website. The website uses cookies to improve its functionality and performance. By clicking &ldquo;Accept all cookies,&rdquo; you give consent to our cookies.
          <a href="cookie-policy.html">Cookie notice</a>
        </p>
        <div class="cookie-banner__actions">
          <button type="button" class="cookie-btn cookie-btn--accept" id="cookieAcceptAll">Accept all cookies</button>
          <button type="button" class="cookie-btn cookie-btn--decline" id="cookieDeclineAll">Decline all cookies</button>
          <button type="button" class="cookie-btn cookie-btn--manage" id="cookieManageBtn">Manage my cookies</button>
        </div>
      </div>
      <div class="cookie-banner__prefs" id="cookiePrefsPanel">
        <div class="cookie-prefs-grid">
          <div class="cookie-pref-item">
            <input type="checkbox" id="cookieEssential" checked disabled>
            <label for="cookieEssential">
              <strong>Strictly Necessary</strong>
              <small>Always active for core site security and navigation.</small>
            </label>
          </div>
          <div class="cookie-pref-item">
            <input type="checkbox" id="cookieFunctional" checked>
            <label for="cookieFunctional">
              <strong>Functional</strong>
              <small>Remembers your preferences and settings.</small>
            </label>
          </div>
          <div class="cookie-pref-item">
            <input type="checkbox" id="cookiePerformance" checked>
            <label for="cookiePerformance">
              <strong>Performance / Analytical</strong>
              <small>Helps us measure and improve website performance.</small>
            </label>
          </div>
          <div class="cookie-pref-item">
            <input type="checkbox" id="cookieMarketing">
            <label for="cookieMarketing">
              <strong>Marketing / Tracking</strong>
              <small>Used for relevant offers and third-party insights.</small>
            </label>
          </div>
        </div>
        <div class="d-flex justify-content-end gap-2">
          <button type="button" class="cookie-btn cookie-btn--accept" id="cookieSavePrefs">Save preferences</button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    const prefsPanel = document.getElementById("cookiePrefsPanel");

    function saveConsent(preferences) {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            ...preferences,
            updatedAt: new Date().toISOString()
          })
        );
      } catch (e) {}
      banner.classList.remove("show");
      prefsPanel.classList.remove("show");
    }

    document.getElementById("cookieAcceptAll").addEventListener("click", function () {
      saveConsent({
        essential: true,
        functional: true,
        performance: true,
        marketing: true
      });
    });

    document.getElementById("cookieDeclineAll").addEventListener("click", function () {
      saveConsent({
        essential: true,
        functional: false,
        performance: false,
        marketing: false
      });
    });

    document.getElementById("cookieManageBtn").addEventListener("click", function () {
      prefsPanel.classList.toggle("show");
    });

    document.getElementById("cookieSavePrefs").addEventListener("click", function () {
      saveConsent({
        essential: true,
        functional: document.getElementById("cookieFunctional").checked,
        performance: document.getElementById("cookiePerformance").checked,
        marketing: document.getElementById("cookieMarketing").checked
      });
    });

    return banner;
  }

  function initCookieBanner() {
    const banner = createCookieBanner();
    let hasConsent = false;
    try {
      hasConsent = Boolean(localStorage.getItem(STORAGE_KEY));
    } catch (e) {}
    if (!hasConsent && banner) {
      banner.classList.add("show");
    }
  }

  window.openCookieBanner = function () {
    const banner = createCookieBanner();
    if (banner) {
      banner.classList.add("show");
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCookieBanner);
  } else {
    initCookieBanner();
  }
})();

const navbar = document.getElementById("navbar");
let lastScrollTop = 0;

// ✅ Ensure correct class on initial load
window.addEventListener("DOMContentLoaded", () => {
  if (window.scrollY === 0) {
    navbar.classList.add("transparent");
    navbar.classList.remove("solid", "hidden");
  }
});

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;

  if (scrollTop === 0) {
    navbar.classList.add("transparent");
    navbar.classList.remove("solid", "hidden");
  } else {
    if (scrollTop > lastScrollTop) {
      // Scrolling down
      navbar.classList.add("hidden");
    } else {
      // Scrolling up
      navbar.classList.remove("hidden");
      navbar.classList.remove("transparent");
      navbar.classList.add("solid");
    }
  }

  lastScrollTop = scrollTop;
});


var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  effect: "fade",
  loop: true,
  autoplay: {
    delay: 21000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});


function toggleMegaMenu(event) {
  if (window.innerWidth < 992) {
    event.preventDefault();
    const megaMenu = event.currentTarget.nextElementSibling;
    megaMenu.classList.toggle('show');
    const plusIcon = event.currentTarget.querySelector('span');
    plusIcon.textContent = megaMenu.classList.contains('show') ? '-' : '+';
  }
}

function toggleAccordion(header) {
  if (window.innerWidth < 992) {
    const ul = header.nextElementSibling;
    if (!ul) return; // Guard clause if ul doesn't exist

    const isActive = header.classList.contains('active');

    // Close all other accordions in the same mega-menu
    const parentMegaMenu = header.closest('.mega-menu');
    const allHeaders = parentMegaMenu.querySelectorAll('h4');
    const allUls = parentMegaMenu.querySelectorAll('ul');

    allHeaders.forEach(h => h.classList.remove('active'));
    allUls.forEach(u => u.classList.remove('active'));

    if (!isActive) {
      header.classList.add('active');
      ul.classList.add('active');
    }
  }
}

function openPopup() {
  document.getElementById("popupOverlay").style.display = "flex";
}

function closePopup() {
  document.getElementById("popupOverlay").style.display = "none";
}

window.onclick = function (event) {
  const popup = document.getElementById("popupOverlay");
  if (event.target == popup) {
    popup.style.display = "none";
  }
}

// Initialize Lenis
const lenis = new Lenis({
  autoRaf: true,
});

// Listen for the scroll event and log the event data
lenis.on('scroll', (e) => {
  // console.log(e);
});


// the js code for email SMtp integration for enquiry form


function customEncodeURI(str) {
  return str.replace(/[@]/g, '%40')
    .replace(/[:]/g, '%3A')
    .replace(/[?]/g, '%3F')
    .replace(/[/]/g, '%2F')
    .replace(/[#]/g, '%23')
    .replace(/[&]/g, '%26')
    .replace(/[=]/g, '%3D')
    .replace(/[+]/g, '%2B')
    .replace(/[ ]/g, '%20');
}

document.getElementById('contact-form').addEventListener("submit", function (e) {
  debugger
  e.preventDefault();
  console.log('Form submitted');
  const toEmail = document.getElementById('EmailAddress').value;
  const firstname = document.getElementById('FirstName').value;
  const lastname = document.getElementById('LastName').value;
  const company = document.getElementById('Company').value;
  const phoneno = document.getElementById('PhoneNo').value;
  const industry = document.getElementById('Industry').value;
  const email = document.getElementById('EmailAddress').value; // Same as toEmail
  const inquiry = document.getElementById('Inquiry').value;
  const resumeInput = document.getElementById('Attachment');

  const subject = "";
  const htmlContent = "";
  const messageDiv = document.getElementById('message');
  const errorDiv = document.getElementById('error');
  let resume = null;
  messageDiv.style.display = 'none';
  errorDiv.style.display = 'none';
  messageDiv.innerHTML = '';
  errorDiv.innerHTML = '';
  if (resumeInput != null) {
      resume = resumeInput.files[0];

  }

  if (resume) {
      console.log('Resume file:', resume.name, resume.size, resume.type);
      const allowedTypes = [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      const allowedExtensions = ['.pdf', '.doc', '.docx'];
      const fileExtension = resume.name.substring(resume.name.lastIndexOf('.')).toLowerCase();
      if (!allowedTypes.includes(resume.type) || !allowedExtensions.includes(fileExtension)) {
          errorDiv.textContent = 'Invalid file type. Please upload a PDF, DOC, or DOCX file.';
          console.error('Invalid file type:', resume.type, fileExtension);
          return;
      }
  }
  const formData = new FormData();
  formData.append('firstname', firstname);
  formData.append('lastname', lastname);
  formData.append('company', company);
  formData.append('phoneno', phoneno);
  formData.append('industry', industry);
  formData.append('email', email);
  formData.append('inquiry', inquiry);
  formData.append('resume', resume);

  //const url = 'http://172.21.4.191:80/api/email/sendemail?toEmail=' + customEncodeURI(toEmail) + //testing 

  const url = 'https://api.jkmaini.com/api/email/sendemail';

  fetch(url, {
      method: 'POST',
      body: formData
  })

      .then(function (response) {
          debugger
          console.log('Response status:', response.status);
          console.log('Response headers:', [...response.headers.entries()]);
          console.log('Response ok:', response.ok);
          return Promise.all([response.json(), response.ok, response.status]);
      })
      .then(function ([jsonData, ok, status]) {
          debugger
          console.log('Response data:', jsonData);

          if (ok) {
              debugger
              messageDiv.style.display = 'block';
              messageDiv.innerHTML = `<p>${jsonData.message || 'Response submitted successfully.'}</p>`;
              errorDiv.style.display = 'none';
              errorDiv.innerHTML = '';
          } else {
              debugger
              errorDiv.style.display = 'block';
              errorDiv.innerHTML = `<p>${jsonData.error || 'Responce not Submitted.'}</p>`;
              messageDiv.style.display = 'none';
              messageDiv.innerHTML = '';
          }
      })
      .catch(function (error) {
          debugger
          console.error('Fetch error:', error);
          // errorDiv.textContent = `Error: ${error.message}`;
          errorDiv.style.display = 'block';
          errorDiv.innerHTML = `<p>Error: ${error.message}</p>`;
          messageDiv.style.display = 'none';
          messageDiv.innerHTML = '';
      })
      .finally(function () {
          debugger
          document.getElementById('contact-form').reset();
          console.log('Form cleared');
      });
});


document.getElementById('contact-formAttachment').addEventListener("submit", function (e) {
  debugger
  e.preventDefault();
  console.log('Form submitted');
  const toEmail = document.getElementById('txtEmailAddress').value;
  const firstname = document.getElementById('txtFirstName').value;
  const lastname = document.getElementById('txtLastName').value;
  const company = document.getElementById('txtCompany').value;
  const phoneno = document.getElementById('txtPhoneNo').value;
  const industry = document.getElementById('ddlIndustry').value;
  const email = document.getElementById('txtEmailAddress').value; // Same as toEmail
  const inquiry = document.getElementById('txtInquiry').value;
  const resumeInput = document.getElementById('fileAttachment');

  const subject = "";
  const htmlContent = "";
  const messageDiv = document.getElementById('txtmessage');
  const errorDiv = document.getElementById('txterror');
  let resume = null;
  messageDiv.style.display = 'none';
  errorDiv.style.display = 'none';
  messageDiv.innerHTML = '';
  errorDiv.innerHTML = '';
  if (resumeInput != null) {
      resume = resumeInput.files[0];

  }

  if (resume) {
      console.log('Resume file:', resume.name, resume.size, resume.type);
      const allowedTypes = [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      const allowedExtensions = ['.pdf', '.doc', '.docx'];
      const fileExtension = resume.name.substring(resume.name.lastIndexOf('.')).toLowerCase();
      if (!allowedTypes.includes(resume.type) || !allowedExtensions.includes(fileExtension)) {
          errorDiv.textContent = 'Invalid file type. Please upload a PDF, DOC, or DOCX file.';
          console.error('Invalid file type:', resume.type, fileExtension);
          return;
      }
  }
  const formData = new FormData();
  formData.append('firstname', firstname);
  formData.append('lastname', lastname);
  formData.append('company', company);
  formData.append('phoneno', phoneno);
  formData.append('industry', industry);
  formData.append('email', email);
  formData.append('inquiry', inquiry);
  formData.append('resume', resume);

  //const url = 'http://172.21.4.191:80/api/email/sendemail?toEmail=' + customEncodeURI(toEmail) + //testing 

  const url = 'https://api.jkmaini.com/api/email/sendemail';

  fetch(url, {
      method: 'POST',
      body: formData
  })

      .then(function (response) {
          debugger
          console.log('Response status:', response.status);
          console.log('Response headers:', [...response.headers.entries()]);
          console.log('Response ok:', response.ok);
          return Promise.all([response.json(), response.ok, response.status]);
      })
      .then(function ([jsonData, ok, status]) {
          debugger
          console.log('Response data:', jsonData);

          if (ok) {
              debugger
              messageDiv.style.display = 'block';
              messageDiv.innerHTML = `<p>${jsonData.message || 'Response submitted successfully.'}</p>`;
              errorDiv.style.display = 'none';
              errorDiv.innerHTML = '';
          } else {
              debugger
              errorDiv.style.display = 'block';
              errorDiv.innerHTML = `<p>${jsonData.error || 'Responce not Submitted.'}</p>`;
              messageDiv.style.display = 'none';
              messageDiv.innerHTML = '';
          }
      })
      .catch(function (error) {
          debugger
          console.error('Fetch error:', error);
          // errorDiv.textContent = `Error: ${error.message}`;
          errorDiv.style.display = 'block';
          errorDiv.innerHTML = `<p>Error: ${error.message}</p>`;
          messageDiv.style.display = 'none';
          messageDiv.innerHTML = '';
      })
      .finally(function () {
          debugger
          document.getElementById('contact-formAttachment').reset();
          console.log('Form cleared');
      });
});




// back to top button js 
// Show/hide button on scroll
window.addEventListener('scroll', function () {
  var btn = document.getElementById('backToTopBtn');
  if (window.scrollY > 200) {
    btn.style.display = 'block';
  } else {
    btn.style.display = 'none';
  }
});

// Scroll to top on click
document.getElementById('backToTopBtn').addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});



// =====================
// GSAP Animations
// =====================
gsap.registerPlugin(ScrollTrigger, TextPlugin, SplitText);

// 🔄 Ensure ScrollTrigger recalculates after everything is ready
window.addEventListener("load", () => {
  ScrollTrigger.refresh();
});

// ✅ Utility: Prevent re-splitting the same element
function safeSplit(selector, options) {
  document.querySelectorAll(selector).forEach(el => {
    if (!el.dataset.split) {
      new SplitType(el, options);
      el.dataset.split = "true";
    }
  });
}

// =====================
// Heading animations
// =====================

// Typewriter-style heading (.heading-animation-1)
document.querySelectorAll('.heading-animation-1').forEach((el) => {
  const originalText = el.textContent;
  el.textContent = "";
  gsap.to(el, {
    duration: 2,
    text: originalText,
    ease: "power1.inOut",
    scrollTrigger: {
      trigger: el,
      start: "top 90%",
      toggleActions: "play none none none",
      once: true
    }
  });
});

// Line-by-line reveal (.heading-animate)
document.querySelectorAll(".heading-animate").forEach(el => {
  let split = new SplitText(el, { type: "lines" });
  gsap.from(split.lines, {
    opacity: 0,
    y: 50,
    stagger: 0.15,
    duration: 1.2,
    ease: "back.out(1.7)",
    scrollTrigger: {
      trigger: el,
      start: "top 95%",
      toggleActions: "play none none reset"
    }
  });
});

// Fade paragraphs (.fade-para)
document.querySelectorAll('.fade-para').forEach(el => {
  gsap.from(el, {
    opacity: 0,
    y: 30,
    duration: 1.5,
    delay: 0.2,
    ease: "power2.out",
    scrollTrigger: {
      trigger: el,
      start: "top 90%",
      once: true
    }
  });
});

// Scale + blur reveal (.scale-blur-heading)
document.querySelectorAll(".scale-blur-heading").forEach(el => {
  gsap.fromTo(el, {
    scale: 1.3,
    filter: "blur(8px)",
    opacity: 0
  }, {
    scale: 1,
    filter: "blur(0px)",
    opacity: 1,
    duration: 1.5,
    ease: "power4.out",
    scrollTrigger: {
      trigger: el,
      start: "top 95%",
      scrub: true
    }
  });
});

// Clip reveal (.heading-clip-reveal span)
document.querySelectorAll('.heading-clip-reveal span').forEach(el => {
  gsap.to(el, {
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      start: "top 98%",
      scrub: true
    }
  });
});

// Expand heading (.heading-expand)
document.querySelectorAll('.heading-expand').forEach(el => {
  gsap.fromTo(el, {
    opacity: 0,
    letterSpacing: "0.5em"
  }, {
    opacity: 1,
    letterSpacing: "normal",
    duration: 1.2,
    ease: "power2.out",
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      once: true
    }
  });
});

// Skew + rise heading (.heading-skew)
document.querySelectorAll('.heading-skew').forEach(el => {
  gsap.from(el, {
    opacity: 0,
    y: 30,
    skewY: 5,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: el,
      start: "top 80%",
      scrub: true
    }
  });
});

// =====================
// SplitType word animations
// =====================
safeSplit("[animate]", { types: "lines, words, chars", tagName: "span" });
gsap.from("[animate] .word", {
  y: "100%",
  opacity: 0,
  duration: 0.5,
  ease: "back.out",
  stagger: 0.1,
  scrollTrigger: { trigger: "[animate]", start: "top 85%", toggleActions: "play none none reset" }
});

safeSplit("[animate-2]", { types: "lines, words, chars", tagName: "span" });
gsap.from("[animate-2] .word", {
  y: "100%",
  opacity: 0,
  duration: 0.5,
  ease: "back.out",
  stagger: 0.1,
  scrollTrigger: { trigger: "[animate-2]", start: "top 85%", toggleActions: "play none none reset" }
});

safeSplit("[animate-3]", { types: "lines, words, chars", tagName: "span" });
gsap.from("[animate-3] .word", {
  y: "100%",
  opacity: 0,
  duration: 0.5,
  ease: "back.out",
  stagger: 0.1,
  scrollTrigger: { trigger: "[animate-3]", start: "top 85%", toggleActions: "play none none reset" }
});

safeSplit("[vmv]", { types: "lines, words, chars", tagName: "span" });
gsap.from("[vmv] .word", {
  y: "100%",
  opacity: 0,
  duration: 0.5,
  ease: "back.out",
  stagger: 0.1,
  scrollTrigger: { trigger: "[vmv]", start: "top 85%", toggleActions: "play none none reset" }
});

safeSplit("[animate-name]", { types: "lines, words, chars", tagName: "span" });
gsap.from("[animate-name] .word", {
  y: "100%",
  opacity: 0,
  duration: 0.5,
  ease: "power1.out",
  stagger: 0.03,
  scrollTrigger: { trigger: "[animate-name]", start: "top 90%", toggleActions: "play reset play reset" }
});

safeSplit("[animate-name-2]", { types: "lines, words, chars", tagName: "span" });
gsap.from("[animate-name-2] .word", {
  y: "100%",
  opacity: 0,
  duration: 0.5,
  ease: "power1.out",
  stagger: 0.03,
  scrollTrigger: { trigger: "[animate-name-2]", start: "top 95%", toggleActions: "play reset play reset" }
});

safeSplit("[letter-fade]", { types: "lines, words, chars", tagName: "span" });
gsap.fromTo("[letter-fade] .char", 
  { y: "50%", opacity: 0 },
  { y: "0%", opacity: 1, duration: 0.5, ease: "power1.out", stagger: 0.08,
    scrollTrigger: { trigger: "[letter-fade]", start: "top 90%", toggleActions: "play reset play reset" }
  }
);

// =====================
// Other element animations
// =====================

// Logos blur in (.logos)
gsap.set('.logos', { filter: 'blur(8px)', opacity: 0.5 });
gsap.to('.logos', {
  filter: 'blur(0px)',
  opacity: 1,
  duration: 1,
  ease: 'power2.out',
  scrollTrigger: { trigger: '.logos', start: 'top 95%', end: 'top 90%', scrub: true }
});

// CTA buttons (.cta-btn)
gsap.from('.cta-btn', {
  y: 50,
  opacity: 0,
  scale: 0.6,
  duration: 0.8,
  ease: 'back.out(1.7)',
  stagger: 0.15,
  scrollTrigger: { trigger: '.cta-btn', start: 'top 90%', toggleActions: 'play none none none' }
});

// Certificates grid (.cert-grid .cert)
function animateCerts() {
  gsap.from(".cert-grid .cert", {
    scale: 0.7,
    opacity: 0,
    y: 40,
    duration: 0.7,
    ease: "back.out(1.7)",
    stagger: 0.15,
    scrollTrigger: { trigger: ".cert-grid", start: "top 90%", toggleActions: "play none none none" }
  });
}
const certGrid = document.querySelector('.cert-grid');
if (certGrid) {
  const images = certGrid.querySelectorAll('img');
  let loaded = 0;
  if (images.length === 0) {
    animateCerts();
  } else {
    images.forEach(img => {
      if (img.complete) {
        loaded++;
        if (loaded === images.length) animateCerts();
      } else {
        img.addEventListener("load", () => {
          loaded++;
          if (loaded === images.length) animateCerts();
        });
        img.addEventListener("error", () => {
          loaded++;
          if (loaded === images.length) animateCerts();
        });
      }
    });
  }
}

// Page title (.page-title)
document.addEventListener("DOMContentLoaded", function () {
  const pageTitle = document.querySelector('.page-title');
  if (pageTitle) {
    if (typeof SplitType !== "undefined") {
      const split = new SplitType(pageTitle, { types: 'words' });
      gsap.from(split.words, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out"
      });
    } else {
      gsap.from(pageTitle, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power2.out"
      });
    }
  }
});

// Page title on scroll (.page-title-animate)
document.querySelectorAll('.page-title-animate').forEach((el) => {
  if (typeof SplitType !== "undefined") {
    const split = new SplitType(el, { types: 'words' });
    gsap.from(split.words, {
      opacity: 0,
      y: 30,
      duration: 0.7,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play reset play reset" }
    });
  } else {
    gsap.from(el, {
      opacity: 0,
      y: 30,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play reset play reset" }
    });
  }
});

// Number cards (.number-card)
document.addEventListener("DOMContentLoaded", function () {
  const numberCards = document.querySelectorAll('.number-card');
  if (numberCards.length > 0) {
    const row = numberCards[0].closest('.row');
    gsap.from(numberCards, {
      opacity: 0,
      y: 50,
      scale: 0.85,
      duration: 0.7,
      stagger: 0.18,
      ease: "power3.out",
      scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play reset play reset" }
    });
    gsap.from(document.querySelectorAll('.number-card img'), {
      opacity: 0,
      y: 30,
      scale: 0.8,
      duration: 0.5,
      stagger: 0.15,
      ease: "back.out(1.7)",
      scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play reset play reset" }
    });
    gsap.from(document.querySelectorAll('.number-card h2'), {
      opacity: 0,
      y: 20,
      scale: 1.2,
      duration: 0.5,
      stagger: 0.18,
      delay: 0.2,
      ease: "power2.out",
      scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play reset play reset" }
    });
  }
});


