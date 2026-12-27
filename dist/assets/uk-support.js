(() => {
  const form = document.getElementById('ukSupportForm');
  if (!form) return;
  const st = document.getElementById('ukSupportStatus');
  const btn = form.querySelector('button[type=submit]');
  const key = form.dataset.sitekey;
  let wid = null;
  const say = (t, bad) => {
    st.textContent = t;
    st.style.cssText = bad ? 'color:#ffb4a3;font-size:15px;font-weight:600' : 'color:#bfe8c6;font-size:15px;font-weight:600';
    try { st.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
  };
  window.__ukRcLoad = () => {
    if (window.grecaptcha && grecaptcha.render && wid === null) wid = grecaptcha.render('ukSupportCaptcha', { sitekey: key, theme: 'dark' });
  };
  const fileInput = form.querySelector('input[name=attachment]');
  const fileName = document.getElementById('ukSupportFileName');
  fileInput?.addEventListener('change', () => {
    if (fileName) fileName.textContent = fileInput.files[0] ? fileInput.files[0].name : 'No file selected';
  });
  if (key) {
    const sc = document.createElement('script');
    sc.src = 'https://www.google.com/recaptcha/api.js?onload=__ukRcLoad&render=explicit';
    sc.async = true;
    sc.defer = true;
    document.head.appendChild(sc);
  }
  const readFile = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || '').split(',')[1] || '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!key) { say('The form is not live yet. Please email the UK support team and we will pick up your request.', 1); return; }
    const d = new FormData(form);
    const name = (d.get('name') || '').trim();
    const email = (d.get('email') || '').trim();
    const message = (d.get('message') || '').trim();
    const agreement = d.get('agreement') || '';
    const subject = d.get('subject') || '';
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !agreement || !subject || message.length < 10) {
      say('Please add your name, a valid email, support agreement, subject and a short description of the request.', 1);
      return;
    }
    const file = form.querySelector('input[name=attachment]').files[0];
    if (file && file.size > 2500000) { say('Please attach a file smaller than 2.5 MB.', 1); return; }
    const tok = window.grecaptcha && wid !== null ? grecaptcha.getResponse(wid) : '';
    if (!tok) { say('Please tick "I\'m not a robot" before sending.', 1); return; }
    btn.disabled = true;
    say('Sending…');
    try {
      const payload = {
        name, email,
        phone: (d.get('phone') || '').trim(),
        url: (d.get('url') || '').trim(),
        agreement, priority: d.get('priority') || 'Normal', subject, message,
        website: d.get('website') || '',
        recaptcha: tok
      };
      if (file) payload.attachment = { filename: file.name, type: file.type || 'application/octet-stream', content: await readFile(file) };
      const r = await fetch('/api/uk-support', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) {
        form.reset();
        if (fileName) fileName.textContent = 'No file selected';
        if (wid !== null) grecaptcha.reset(wid);
        say('Thank you. Your support request has been sent. We aim to respond within 48 hours, excluding weekends and UK bank holidays.');
        btn.textContent = 'Sent ✓';
        return;
      }
      if (wid !== null) grecaptcha.reset(wid);
      say(j.error === 'captcha_failed' ? 'The robot check did not pass. Please try again.' : j.error === 'rate_limited' ? 'Too many attempts. Please wait a few minutes and try again.' : j.error === 'too_large' || j.error === 'invalid_file' ? 'Please attach a supported file smaller than 2.5 MB.' : j.error === 'invalid' ? 'Please check your details and try again.' : 'Sorry, the form is unavailable right now. Please email the UK support team instead.', 1);
    } catch (err) {
      say('Network problem. Please try again, or email the UK support team.', 1);
    }
    btn.disabled = false;
  });
})();
