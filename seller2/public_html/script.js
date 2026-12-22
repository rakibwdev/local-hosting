// Basic mobile navigation and a lightweight content-editing demo.
// Add ?edit=1 to the URL to enable inline editing in this static starter.
// Production editing should use authenticated API calls and save changes server-side.

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const params = new URLSearchParams(window.location.search);
const editMode = params.get("edit") === "1";

if (editMode) {
  document.body.classList.add("edit-mode");

  document.querySelectorAll("[data-editable]").forEach((element) => {
    const key = element.dataset.editable;
    const saved = localStorage.getItem(`seller-site:${key}`);

    if (saved !== null) {
      if (element.tagName === "IMG") element.src = saved;
      else element.innerHTML = saved;
    }

    if (element.tagName === "IMG") {
      element.title = "Click to replace this image";
      element.style.cursor = "pointer";
      element.addEventListener("click", () => {
        const picker = document.createElement("input");
        picker.type = "file";
        picker.accept = "image/*";
        picker.addEventListener("change", () => {
          const file = picker.files?.[0];
          if (!file) return;
          // Demo only: stores a local data URL. Replace with an upload API in production.
          const reader = new FileReader();
          reader.onload = () => {
            element.src = String(reader.result);
            localStorage.setItem(`seller-site:${key}`, String(reader.result));
          };
          reader.readAsDataURL(file);
        });
        picker.click();
      });
    } else {
      element.contentEditable = "true";
      element.spellcheck = true;
      element.addEventListener("blur", () => {
        localStorage.setItem(`seller-site:${key}`, element.innerHTML);
      });
    }
  });

  const notice = document.createElement("div");
  notice.className = "edit-notice";
  notice.textContent = "EDIT MODE · Click text or images to edit · Changes are saved in this browser only";
  document.body.prepend(notice);
}
