// Preview-only: lets reviewers compare styles. ?photos=bw&background=light links straight to a combination.
(function ()
{
  const GROUPS = {
    photos: { label: 'Photos', options: { blue: 'Blue', light: 'Light blue', color: 'Color', bw: 'Black & white' } },
    background: { label: 'Background', options: { navy: 'Navy', dark: 'Dark gray', light: 'Light gray' } },
  };
  const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch { /* storage blocked: the choice lasts for this page */ } };
  const params = new URLSearchParams(location.search);

  const bar = document.createElement('div');
  bar.className = 'style-switcher';
  Object.entries(GROUPS).forEach(([key, { label, options }]) =>
  {
    const group = document.createElement('div');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', label);
    group.innerHTML = `<span>${label}</span>`;

    const apply = (value) =>
    {
      document.documentElement.dataset[key] = value;
      group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.value === value));
      save(key, value);
    };

    Object.entries(options).forEach(([value, text]) =>
    {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.value = value;
      button.textContent = text;
      button.addEventListener('click', () =>
      {
        apply(value);
        const url = new URL(location.href);
        url.searchParams.set(key, value);
        history.replaceState(null, '', url);
      });
      group.append(button);
    });
    bar.append(group);

    const requested = params.get(key) || read(key);
    apply(Object.hasOwn(options, requested) ? requested : Object.keys(options)[0]);
  });
  document.body.append(bar);
})();
