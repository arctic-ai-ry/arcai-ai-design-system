/*! Arctic AI templates carry Finnish and English text side by side:
 *
 *      <span lang="fi">Puheista tuotantoon</span><span lang="en">From talk to production</span>
 *
 *  Finnish is the association's main language and shows by default.
 *  English: add ?lang=en to the address, or pass --lang en to the render tools.
 *  For a one-language piece, delete the spans you do not need.
 *  Never show both languages in one layout.
 */
(function () {
  var asked = new URLSearchParams(location.search).get('lang');
  var root = document.documentElement;
  var lang = asked === 'en' || asked === 'fi' ? asked : (root.getAttribute('data-lang') || 'fi');
  root.setAttribute('data-lang', lang);
  root.setAttribute('lang', lang);
})();
