/* ==========================================================================
   SOFTWARE ENGINEERING — one-time notice

   A slim strip above the page content, shown once per visitor across this
   subject's pages, then gone. It lives here rather than in the lecture
   content so it can be deleted in one file when it is no longer true.

   `id` is what gets remembered: change it to make the notice show again.
   ========================================================================== */
(function () {
  var S = (window.SUBJECTS || {})["software-engineering"];
  if (!S) return;
  S.notice = {
    id: "se-2026-oral-scope",
    text: "The 2026 oral exam covers the lectures taught after the midterm."
  };
})();
