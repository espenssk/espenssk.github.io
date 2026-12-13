---
layout: default
title: Contact
---

## Contact

Got a question, a correction, or just want to say hi? Fill out the form below.

<div class="smtp-window">
  <div class="smtp-titlebar" aria-hidden="true">
    <span class="smtp-title">sendmail</span>
    <span class="smtp-close">&times;</span>
  </div>
  <div class="smtp-body">
    <form
      id="contact-form"
      class="contact-form smtp-form"
      action="https://api.web3forms.com/submit"
      method="POST"
    >
      <!-- Replace with your own Web3Forms access key: https://web3forms.com -->
      <input type="hidden" name="access_key" value="df073e1d-f3da-4302-a996-c53f5dd4da61">
      <input type="hidden" name="subject" value="New message from espenssk.github.io contact form">

      <!-- Honeypot spam trap: hidden from real users, bots tend to fill every field -->
      <div class="hp-field" aria-hidden="true">
        <label for="company">Company</label>
        <input type="text" id="company" name="company" tabindex="-1" autocomplete="off">
      </div>

      <div class="smtp-header-row">
        <label class="smtp-label" for="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          class="smtp-input"
          required
          minlength="2"
          maxlength="100"
          pattern="[A-Za-zÀ-ÖØ-öø-ÿ\s'\-\.]+"
          title="Letters, spaces, hyphens and apostrophes only"
          autocomplete="name"
          placeholder="visitor"
        >
      </div>

      <div class="smtp-header-row">
        <label class="smtp-label" for="email">Mail:</label>
        <input
          type="email"
          id="email"
          name="email"
          class="smtp-input"
          required
          maxlength="254"
          autocomplete="email"
          placeholder="you@example.com"
        >
      </div>

      <div class="smtp-divider" aria-hidden="true">DATA</div>

      <div class="form-field smtp-message-field">
        <label class="smtp-label" for="message">Message:</label>
        <textarea
          id="message"
          name="message"
          class="smtp-input smtp-textarea"
          required
          minlength="10"
          maxlength="2000"
          rows="6"
          placeholder="Type your message"
        ></textarea>
      </div>

      <!-- hCaptcha spam protection (free, works with Web3Forms out of the box):
           1. Create a site at https://www.hcaptcha.com/ and copy your site key.
           2. Replace YOUR_HCAPTCHA_SITE_KEY below with that key.
           Web3Forms automatically validates the resulting h-captcha-response field server-side. -->
      <div class="form-field">
        <div class="h-captcha" data-sitekey="7c1c7e80-d94c-4604-8356-dbb8b20a9e56"></div>
      </div>

      <p class="form-status" id="form-status" role="status" aria-live="polite"></p>

      <button type="submit" class="terminal-link form-submit">$ send</button>
    </form>
  </div>
</div>

<script src="https://js.hcaptcha.com/1/api.js" async defer></script>
<script>
  (function () {
    var form = document.getElementById("contact-form");
    var status = document.getElementById("form-status");
    if (!form) return;

    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", function (event) {
      // Honeypot: if this hidden field got filled, silently treat as spam.
      var honeypot = form.querySelector("#company");
      if (honeypot && honeypot.value.trim() !== "") {
        event.preventDefault();
        return;
      }

      var nameField = form.querySelector("#name");
      var emailField = form.querySelector("#email");
      var messageField = form.querySelector("#message");

      // Trim whitespace so " " alone can't satisfy "required"/minlength checks.
      var name = nameField.value.trim();
      var email = emailField.value.trim();
      var message = messageField.value.trim();
      nameField.value = name;
      emailField.value = email;
      messageField.value = message;

      if (!form.checkValidity() || !name || !email || !message) {
        event.preventDefault();
        status.textContent = "Please fill in all fields with a valid name, email and message.";
        return;
      }

      if (!EMAIL_RE.test(email)) {
        event.preventDefault();
        status.textContent = "Please enter a valid email address.";
        return;
      }

      if (name.length > 100 || email.length > 254 || message.length > 2000) {
        event.preventDefault();
        status.textContent = "One of the fields is too long.";
        return;
      }

      // hCaptcha: block submission until the widget has produced a response token.
      var captchaResponse = form.querySelector('textarea[name="h-captcha-response"]');
      if (typeof window.hcaptcha !== "undefined" && (!captchaResponse || !captchaResponse.value)) {
        event.preventDefault();
        status.textContent = "Please complete the captcha before sending.";
        return;
      }

      status.textContent = "250 2.0.0 OK: queued for delivery…";
    });
  })();
</script>
