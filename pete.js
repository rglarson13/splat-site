// The little π in the footer: click it and Pete pops out of the corner and
// says his piece (a nod to the π in The Net, and to the game's own "Toasty").
// One CSS animation does all the moving; the class comes off when it ends.
(function () {
  var button = document.querySelector('.pi-button');
  if (!button) return;

  // The recording has about a second of silence before the word.
  var LEAD_IN_SECONDS = 1.0;

  var pete = document.createElement('img');
  pete.className = 'pete-popout';
  pete.src = 'assets/pete-popout.png';
  pete.alt = '';
  pete.setAttribute('aria-hidden', 'true');
  document.body.appendChild(pete);
  pete.addEventListener('animationend', function () {
    pete.classList.remove('is-out');
  });

  var sound = new Audio('assets/chonky.m4a');
  sound.preload = 'auto';

  button.addEventListener('click', function () {
    if (pete.classList.contains('is-out')) return;
    try {
      sound.currentTime = LEAD_IN_SECONDS;
      var played = sound.play();
      if (played && played.catch) played.catch(function () {});
    } catch (e) { /* the pop-out still works without sound */ }
    pete.classList.add('is-out');
  });
})();
