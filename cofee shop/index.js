document.querySelectorAll('.coffee-item img').forEach(img => {
  const caption = document.createElement('span');
  caption.className = 'caption';
  caption.textContent = img.alt;
  img.parentElement.appendChild(caption);
});
