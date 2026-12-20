(function () {
  'use strict';

  var socials = [
    { n: 'Discord', c: '#5865F2', s: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 5.3A17 17 0 0 0 15.4 4l-.5 1a15 15 0 0 0-5.8 0L8.6 4a17 17 0 0 0-4.1 1.3C1.8 9 1.1 12.6 1.4 16.1a17 17 0 0 0 5.1 2.6l1.1-1.8a11 11 0 0 1-1.7-.8l.4-.3a12 12 0 0 0 11.4 0l.4.3c-.5.3-1.1.6-1.7.8l1.1 1.8a17 17 0 0 0 5.1-2.6c.4-4.1-.7-7.7-3.1-10.8ZM8.7 14.3c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z"/></svg>' },
    { n: 'Reddit', c: '#FF4500', s: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 11.5a2.1 2.1 0 0 0-3.6-1.5 10.3 10.3 0 0 0-5.5-1.7l1-4.1 2.9.6a1.5 1.5 0 1 0 .2-1.4l-3.6-.8-1.3 5.3a10.3 10.3 0 0 0-5.6 1.7A2.1 2.1 0 1 0 3.9 13a4 4 0 0 0-.1.8c0 3.4 3.7 6.2 8.2 6.2s8.2-2.8 8.2-6.2a4 4 0 0 0-.1-.8 2.1 2.1 0 0 0 1.9-1.5ZM7.5 13.5a1.4 1.4 0 1 1 2.8 0 1.4 1.4 0 0 1-2.8 0Zm7.8 3.4c-1 .9-2.5 1.3-3.9 1.3s-2.9-.4-3.9-1.3a.5.5 0 0 1 .7-.7c.8.7 2 1 3.2 1s2.4-.3 3.2-1a.5.5 0 0 1 .7.7Zm-.4-2a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8Z"/></svg>' },
    { n: 'X', c: '#E7E9EA', s: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.7 3h3.3l-7.2 8.2L22.3 21h-6.6l-5.2-6.8L4.6 21H1.3l7.7-8.8L1.7 3h6.8l4.7 6.2L17.7 3Zm-1.2 16h1.8L7.6 4.9H5.7L16.5 19Z"/></svg>' },
    { n: 'Instagram', c: '#E4405F', s: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>' },
    { n: 'TikTok', c: '#25F4EE', s: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.4 2.2 1.6 3.6 3.8 3.9v2.9a7 7 0 0 1-3.9-1.2v6.2a5.7 5.7 0 1 1-5-5.7v3a2.8 2.8 0 1 0 2 2.7V3h3.1Z"/></svg>' },
    { n: 'WhatsApp', c: '#25D366', s: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-5.2c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.5-.6c.1-.1.1-.3.2-.4 0-.1 0-.3-.1-.4l-.7-1.7c-.1-.2-.3-.2-.5-.2h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5a9.4 9.4 0 0 0 3.7 3.2c.5.2.9.3 1.2.4.5.2 1 .1 1.3.1.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.3-.2-.5-.3Z"/></svg>' },
    { n: 'Foros', c: '#00ff88', s: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5h11a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H9l-4 3v-3H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z"/><path d="M7.5 9.5h6M7.5 12.5h4"/></svg>' },
    { n: 'Facebook', c: '#1877F2', s: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V5h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1Z"/></svg>' }
  ];

  function pill(a) {
    return '<div class="pill"><span class="ico" style="--c:' + a.c + '">' + a.s + '</span><span class="nm">' + a.n + '</span></div>';
  }

  window.renderSocialTracks = function (topId, bottomId) {
    var html = socials.map(pill).join('');
    var top = document.getElementById(topId);
    var bottom = document.getElementById(bottomId);
    if (top) top.innerHTML = html + html;
    if (bottom) bottom.innerHTML = html + html;
  };
})();
