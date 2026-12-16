/* One-tap sharing for every [data-share] link. Chats show the link as the card picture (og:image).
   Phone: opens the share menu. Laptop: the plain href opens WhatsApp with the link typed in. */
if (navigator.share && matchMedia('(pointer:coarse)').matches)
  for (const b of document.querySelectorAll('[data-share]')) b.addEventListener('click', e => {
    e.preventDefault();
    navigator.share({ title: 'Taksh Sehrawat, Developer', url: 'https://www.tsehrawat.in/card' })
      .catch(err => { if (err.name !== 'AbortError') location.href = b.href; });
  });
