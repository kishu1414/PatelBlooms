document.addEventListener('DOMContentLoaded', function () {
  const shopBtn = document.getElementById('shopBtn');
  const lookbookBtn = document.getElementById('lookbookBtn');

  if (shopBtn) {
    shopBtn.addEventListener('click', function (e) {
      e.preventDefault();
      alert('Redirecting to the Summer Sale page...');
    });
  }

  if (lookbookBtn) {
    lookbookBtn.addEventListener('click', function (e) {
      e.preventDefault();
      alert('Opening the Summer Lookbook...');
    });
  }
});