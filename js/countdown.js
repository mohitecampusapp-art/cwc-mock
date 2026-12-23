/* Countdown to the deadline, shown at the top of every screen. Change DEADLINE to move it.
   Months count from 0, so 11 = December. The time is the computer's local time. */
(function () {
'use strict';
const DEADLINE = new Date(2026, 11, 31, 12, 0, 0);
const box = document.getElementById('countdown');
const two = n => String(n).padStart(2, '0');
function show() {
  const left = Math.max(0, Math.floor((DEADLINE - Date.now()) / 1000));
  box.classList.toggle('urgent', left < 2 * 86400);
  box.innerHTML = left
    ? `⏳ Time left until <b>31 Dec 2026, 12:00 PM</b>: <span><b>${Math.floor(left / 86400)}</b> days <b>${two(Math.floor(left % 86400 / 3600))}</b> hrs <b>${two(Math.floor(left % 3600 / 60))}</b> min <b>${two(left % 60)}</b> sec</span>`
    : '⏰ The 31 Dec 2026, 12:00 PM deadline has passed.';
}
show();
setInterval(show, 1000);
})();
