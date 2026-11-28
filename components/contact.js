/* =====================================================
   COMPONENT: Contact Section
   ===================================================== */
(function () {
  var s = document.currentScript;
  s.insertAdjacentHTML('afterend', `
  <!-- CONTACT -->
  <section id="contact">
    <div class="section-tag" style="justify-content:center;">Let's Connect</div>
    <h2 class="section-title reveal" style="text-align:center;">Open to <span>New Opportunities</span></h2>
    <p class="section-sub reveal" style="text-align:center;margin:0 auto 0;">Whether you're looking for a frontend developer, a mobile developer, or someone who can do both — let's talk.</p>
    <div class="contact-cards reveal">
      <a href="tel:+919825618764" class="contact-card">
        <div class="contact-icon">📱</div>
        <div>
          <div class="contact-label">Phone</div>
          <div class="contact-value">+91 98256 18764</div>
        </div>
      </a>
      <a href="mailto:honeyvalechha46@gmail.com" class="contact-card">
        <div class="contact-icon">✉️</div>
        <div>
          <div class="contact-label">Email</div>
          <div class="contact-value">honeyvalechha46@gmail.com</div>
        </div>
      </a>
      <a href="https://www.google.com/maps/search/?api=1&amp;query=Gandhidham%2C%20Gujarat" target="_blank" rel="noopener noreferrer" class="contact-card" aria-label="View Gandhidham, Gujarat on Google Maps">
        <div class="contact-icon">📍</div>
        <div>
          <div class="contact-label">Location</div>
          <div class="contact-value">Gandhidham, Gujarat · Open to Relocate</div>
        </div>
      </a>
      <a href="https://github.com/hemanshi-valechha" target="_blank" rel="noopener noreferrer" class="contact-card" aria-label="View Hemanshi Valechha on GitHub">
        <div class="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.07 11.07 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.77 1.06.77 2.14 0 3.24 0 2.34-.02 4.22-.02 4.8 0 .31.21.67.8.56C20.71 21.39 24 17.08 24 12 24 5.65 18.85.5 12 .5Z"/></svg></div>
        <div>
          <div class="contact-label">GitHub</div>
          <div class="contact-value">hemanshi-valechha</div>
        </div>
      </a>
      <a href="https://www.linkedin.com/in/hemanshivalechha/" target="_blank" rel="noopener noreferrer" class="contact-card" aria-label="View Hemanshi Valechha on LinkedIn">
        <div class="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.07 18.75H5.08V9.1h2.99v9.65ZM6.58 7.78a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46Zm12.17 10.97h-2.99v-4.69c0-1.12-.02-2.55-1.55-2.55-1.56 0-1.8 1.22-1.8 2.47v4.77H9.42V9.1h2.87v1.32h.04c.4-.76 1.38-1.56 2.83-1.56 3.03 0 3.59 2 3.59 4.59v5.3Z"/></svg></div>
        <div>
          <div class="contact-label">LinkedIn</div>
          <div class="contact-value">Connect with me</div>
        </div>
      </a>
    </div>

    <!-- Resume Download -->
    <div class="reveal" style="text-align:center;margin-top:48px;">
      <p style="color:var(--muted);margin-bottom:16px;font-size:0.95rem;">Want a copy of my resume?</p>
      <a href="resume/hemanshi_valechha_resume.pdf" download="Hemanshi_Valechha_Resume.pdf" class="btn-primary" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none;">
        <span>📄</span> Download Resume
      </a>
    </div>
  </section>
  `);
})();
