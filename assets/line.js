// Antler line: swap the injected nav and footer logo for the vector lockup
document.querySelectorAll("a.brand").forEach(function(b){b.innerHTML='<img class="ln-logo" src="assets/kit/logo/antler-lockup-light.svg" alt="Antler">'+(b.closest(".nav")?'<img class="ln-logo ln-logo-w" src="assets/kit/logo/antler-lockup-dark.svg" alt="" aria-hidden="true">':'')});
