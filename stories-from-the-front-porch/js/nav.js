document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.sidebar-toggle');
  var sidebar = document.querySelector('.sidebar');
  var scrim = document.querySelector('.scrim');

  function closeNav() {
    sidebar.classList.remove('open');
    scrim.classList.remove('open');
  }

  if (toggle && sidebar && scrim) {
    toggle.addEventListener('click', function () {
      sidebar.classList.toggle('open');
      scrim.classList.toggle('open');
    });
    scrim.addEventListener('click', closeNav);
    sidebar.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeNav);
    });
  }
});
