// Shared bits for every page. You shouldn't need to edit this file.
{
  const C = window.CONFIG;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.esc = esc;

  document.querySelectorAll('[data-c]').forEach(el => {
    const v = C[el.dataset.c];
    if (v) el.textContent = v;
  });
  const s = document.getElementById('sample');
  if (s && C.sample) s.hidden = false;

  const tel = String(C.phone || '').replace(/[^\d+]/g, '');
  const contact = [
    C.email && `Email <a href="mailto:${esc(C.email)}">${esc(C.email)}</a>`,
    C.phone && `call or text <a href="tel:${esc(tel)}">${esc(C.phone)}</a>`
  ].filter(Boolean).join(' or ');
  const cl = document.getElementById('contactLine');
  if (cl && contact) cl.innerHTML = contact + '.';

  const f = document.getElementById('foot');
  if (f) f.innerHTML = `© ${new Date().getFullYear()} ${esc(C.name)} · ${esc(C.location)}`;

  if (!document.title.includes(C.name)) document.title = `${C.name} · ${document.title}`;
}
