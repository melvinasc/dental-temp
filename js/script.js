/* =========================================================
   DENTAL STAFFING AGENCY — MAIN SCRIPT
   Structure:
   1. Mobile Navigation Toggle
   2. Scroll Fade-In Animations
   3. Request Staff Form (index.html)
   4. Application Form (apply.html) + Conditional AHPRA field
========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. MOBILE NAVIGATION ----------
     Navigation now stays open/stacked on mobile at all times
     (no hamburger toggle), so no JS is needed here. The
     .hamburger button is hidden via CSS at the mobile
     breakpoint and left in the markup only as a harmless,
     unused fallback. */

  /* ---------- 2. SCROLL FADE-IN ANIMATIONS ---------- */
  const fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeEls.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: reveal everything immediately
    fadeEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ---------- 3. REQUEST STAFF FORM (index.html) ---------- */
  const requestForm = document.getElementById('request-staff-form');

  if (requestForm) {
    requestForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!requestForm.checkValidity()) {
        requestForm.reportValidity();
        return;
      }

      // ---------------------------------------------------
      // BACKEND INTEGRATION POINT (Google Apps Script)
      // ---------------------------------------------------
      // 1. Deploy a Google Apps Script Web App bound to a
      //    Google Sheet to receive clinic staffing requests.
      // 2. Paste the deployed Web App URL below.
      // 3. Uncomment the fetch() block to POST form data.
      //
      // const GOOGLE_SCRIPT_URL = "PASTE_APPS_SCRIPT_WEB_APP_URL_HERE";
      //
      // const formData = new FormData(requestForm);
      // fetch(GOOGLE_SCRIPT_URL, {
      //   method: "POST",
      //   body: formData
      // })
      //   .then(function (response) { return response.json(); })
      //   .then(function () {
      //     showSuccess(requestForm);
      //   })
      //   .catch(function (error) {
      //     console.error("Request Staff submission failed:", error);
      //   });
      // ---------------------------------------------------

      showSuccess(requestForm);
    });
  }

  /* ---------- 4. APPLICATION FORM (apply.html) ---------- */
  const applyForm = document.getElementById('application-form');
  const professionSelect = document.getElementById('profession');
  const ahpraField = document.getElementById('ahpra-field');
  const ahpraInput = document.getElementById('ahpra-number');

  // Show/hide AHPRA Registration field based on profession selected.
  // Dental Assistants do not require AHPRA registration.
  if (professionSelect && ahpraField) {
    function toggleAhpraField() {
      const value = professionSelect.value;

      if (value && value !== 'Dental Assistant') {
        ahpraField.classList.add('visible');
        if (ahpraInput) ahpraInput.required = true;
      } else {
        ahpraField.classList.remove('visible');
        if (ahpraInput) {
          ahpraInput.required = false;
          ahpraInput.value = '';
        }
      }
    }

    professionSelect.addEventListener('change', toggleAhpraField);
    toggleAhpraField(); // Run once on load
  }

  if (applyForm) {
    applyForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!applyForm.checkValidity()) {
        applyForm.reportValidity();
        return;
      }

      // ---------------------------------------------------
      // BACKEND INTEGRATION POINT (Google Apps Script)
      // ---------------------------------------------------
      // 1. Deploy a Google Apps Script Web App bound to a
      //    Google Sheet to collect job applications.
      // 2. Paste the deployed Web App URL below.
      // 3. Uncomment the fetch() block to POST form data.
      //
      // const GOOGLE_SCRIPT_URL = "PASTE_APPS_SCRIPT_WEB_APP_URL_HERE";
      //
      // const formData = new FormData(applyForm);
      // fetch(GOOGLE_SCRIPT_URL, {
      //   method: "POST",
      //   body: formData
      // })
      //   .then(function (response) { return response.json(); })
      //   .then(function () {
      //     showSuccess(applyForm);
      //   })
      //   .catch(function (error) {
      //     console.error("Application submission failed:", error);
      //   });
      // ---------------------------------------------------

      showSuccess(applyForm);
    });
  }

  /* ---------- HELPER: SHOW SUCCESS MESSAGE ---------- */
  function showSuccess(formEl) {
    const wrapper = formEl.closest('.form-wrapper');
    const successEl = wrapper ? wrapper.querySelector('.form-success') : null;

    formEl.reset();
    formEl.style.display = 'none';

    if (successEl) {
      successEl.classList.add('visible');
      successEl.setAttribute('tabindex', '-1');
      successEl.focus();
    }
  }

});
