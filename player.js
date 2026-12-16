"use strict";
document.addEventListener("play", function(event) { if (event.target instanceof HTMLAudioElement) document.querySelectorAll("audio").forEach(player => { if (player !== event.target) player.pause(); }); }, true);
