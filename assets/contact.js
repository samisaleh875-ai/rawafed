/* روافد — استقبال طلبات الخدمات */
(function () {
  'use strict';
  var form = document.getElementById('contactForm');
  var serviceField = document.getElementById('cService');
  var status = document.getElementById('sent');
  var sendButton = document.getElementById('sendBtn');
  var params = new URLSearchParams(window.location.search);
  var requestedService = params.get('service');
  if (form && requestedService && serviceField) serviceField.value = requestedService.slice(0, 160);

  document.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('[data-order]') : null;
    if (!button) return;
    var service = (button.getAttribute('data-order') || button.textContent || '').trim().slice(0, 160);
    if (!service) return;
    event.preventDefault();
    if (!form) {
      window.location.href = '/index.html?service=' + encodeURIComponent(service) + '#contact';
      return;
    }
    if (serviceField) serviceField.value = service;
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var nameField = document.getElementById('cName');
    if (nameField) window.setTimeout(function () { nameField.focus({ preventScroll: true }); }, 350);
  }, true);

  if (!form) return;

  function setStatus(message) { if (status) status.textContent = message; }
  function post(url, payload) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    }).then(function (data) {
      if (!data || data.success !== true) throw new Error('Submission was not accepted');
      return data;
    });
  }
  function addFallback(name, email, service, message) {
    var body = 'الاسم: ' + name + '\nالبريد: ' + email + '\nالخدمة: ' + service + '\n\n' + message;
    setStatus('تعذر الإرسال الآلي الآن. يمكنك إرسال الطلب مباشرة: ');
    if (!status) return;
    var emailLink = document.createElement('a');
    emailLink.href = 'mailto:samisaleh875@gmail.com?subject=' + encodeURIComponent('طلب خدمة — روافد') + '&body=' + encodeURIComponent(body);
    emailLink.textContent = 'إرسال بالبريد'; emailLink.className = 'btn'; emailLink.style.marginInline = '8px';
    var waLink = document.createElement('a');
    waLink.href = 'https://wa.me/201015484014?text=' + encodeURIComponent('طلب خدمة — روافد\n' + body);
    waLink.target = '_blank'; waLink.rel = 'noopener noreferrer'; waLink.textContent = 'إرسال عبر واتساب'; waLink.className = 'btn'; waLink.style.marginInline = '8px';
    status.appendChild(document.createElement('br')); status.appendChild(emailLink); status.appendChild(waLink);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = (document.getElementById('cName').value || '').trim();
    var email = (document.getElementById('cEmail').value || '').trim();
    var service = (serviceField && serviceField.value || 'طلب عام').trim();
    var message = (document.getElementById('cMsg').value || '').trim();
    var bot = document.getElementById('cBot');
    if (bot && bot.checked) return;
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setStatus('راجع الاسم والبريد الإلكتروني والرسالة قبل الإرسال.');
      form.reportValidity(); return;
    }
    if (sendButton) { sendButton.disabled = true; sendButton.textContent = 'جارٍ إرسال الطلب...'; }
    setStatus('');
    var payload = {
      access_key: '695ce5bd-52db-42c7-b87f-fabe3eceebf1',
      subject: 'طلب خدمة من روافد', from_name: 'روافد — طلب خدمة',
      name: name, email: email, service: service, message: message
    };
    post('https://api.web3forms.com/submit', payload)
      .catch(function () { return post('https://rawafed-inbox.samisaleh875.workers.dev/submit', payload); })
      .then(function () {
        setStatus('تم إرسال طلبك بنجاح. سنرد عليك عبر البريد الإلكتروني.');
        form.reset();
      })
      .catch(function () { addFallback(name, email, service, message); })
      .then(function () {
        if (sendButton) { sendButton.disabled = false; sendButton.textContent = 'إرسال الطلب'; }
      });
  });
})();