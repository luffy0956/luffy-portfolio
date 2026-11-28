const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const toast = document.getElementById("toast");
let toastTimeout;
async function copyDiscord() {
  const username = "luffy094_";
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(username);
    } else {
      const field = document.createElement("textarea");
      field.value = username;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    toast.textContent = "Discord username copied: " + username;
  } catch {
    toast.textContent = "Discord: " + username;
  }
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2200);
}
document.querySelectorAll(".copy-discord").forEach((button) => {
  button.addEventListener("click", copyDiscord);
});

// Background motion is handled by CSS keyframes for stable, glitch-free looping.