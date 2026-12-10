(() => {
  "use strict";

  const pageName = location.pathname.split("/").pop() || "index.html";
  const storageKey = "asdale-memorial-program:" + pageName;
  const editables = Array.from(document.querySelectorAll("[data-editable]"));
  const status = document.getElementById("save-status");
  const printButton = document.getElementById("print-button");
  const resetButton = document.getElementById("reset-button");
  const photoInput = document.getElementById("photo-input");
  const photoFigures = Array.from(document.querySelectorAll("[data-photo]"));
  const objectUrls = new Map();
  let saveTimer;
  let isResetting = false;

  function setStatus(message) {
    if (status) {
      status.textContent = message;
    }
  }

  function readDraft() {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function saveDraft() {
    const draft = {};

    editables.forEach((element) => {
      if (element.id) {
        draft[element.id] = element.innerHTML;
      }
    });

    try {
      localStorage.setItem(storageKey, JSON.stringify(draft));
      const time = new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
      });
      setStatus("Saved in this browser at " + time + ".");
    } catch (error) {
      setStatus("This browser could not save a draft. Your edits will still print.");
    }
  }

  function queueSave() {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(saveDraft, 350);
  }

  function restoreDraft() {
    const draft = readDraft();

    if (!draft) {
      setStatus("Ready to edit. Changes save in this browser.");
      return;
    }

    let restored = 0;

    editables.forEach((element) => {
      if (element.id && typeof draft[element.id] === "string") {
        element.innerHTML = draft[element.id];
        restored += 1;
      }
    });

    if (restored > 0) {
      setStatus("Draft restored from this browser.");
    }
  }

  function addPhotos(files) {
    const images = files
      .filter((file) => file.type.startsWith("image/"))
      .slice(0, photoFigures.length);

    if (images.length === 0) {
      setStatus("No image files were selected.");
      return;
    }

    images.forEach((file, index) => {
      const figure = photoFigures[index];
      const image = figure ? figure.querySelector("img") : null;

      if (!image) {
        return;
      }

      const previousUrl = objectUrls.get(figure);

      if (previousUrl) {
        URL.revokeObjectURL(previousUrl);
      }

      const url = URL.createObjectURL(file);
      const cleanName = file.name
        .replace(/\.[^.]+$/, "")
        .replace(/[_-]+/g, " ")
        .trim();

      objectUrls.set(figure, url);
      image.src = url;
      image.alt = cleanName ? "Family photo: " + cleanName : "Family photo";
    });

    setStatus(
      images.length +
        (images.length === 1 ? " photo added" : " photos added") +
        " for this session. Photos are not saved."
    );
  }

  restoreDraft();

  document.addEventListener("input", (event) => {
    if (event.target instanceof Element && event.target.closest("[data-editable]")) {
      queueSave();
    }
  });

  printButton?.addEventListener("click", () => {
    saveDraft();
    window.print();
  });

  resetButton?.addEventListener("click", () => {
    const confirmed = window.confirm(
      "Restore the original sample text? This clears edits saved in this browser."
    );

    if (!confirmed) {
      return;
    }

    try {
      localStorage.removeItem(storageKey);
    } catch (error) {
      setStatus("This browser could not clear the saved draft.");
      return;
    }

    isResetting = true;
    location.reload();
  });

  photoInput?.addEventListener("change", (event) => {
    addPhotos(Array.from(event.target.files || []));
  });

  window.addEventListener("beforeprint", saveDraft);

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && !isResetting) {
      saveDraft();
    }
  });

  window.addEventListener("pagehide", () => {
    if (!isResetting) {
      saveDraft();
    }

    objectUrls.forEach((url) => URL.revokeObjectURL(url));
    objectUrls.clear();
  });
})();
