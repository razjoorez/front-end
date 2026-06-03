const openModalButton = document.getElementById("open-modal-button");
const closeModalButton = document.getElementById("close-modal-button");
const modal = document.getElementById("settings-modal");
const firstFocusableElement = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]'); // Adjust selector as needed
const triggeringElement = openModalButton; // Store the element that opened the modal

openModalButton.addEventListener("click", () => {
	modal.removeAttribute("hidden");
	modal.setAttribute("aria-hidden", "false");
	firstFocusableElement.focus();
	document.body.classList.add("modal-open"); // Optional: Add a class to style the background
});

closeModalButton.addEventListener("click", () => {
	modal.setAttribute("hidden", "");
	modal.setAttribute("aria-hidden", "true");
	triggeringElement.focus();
	document.body.classList.remove("modal-open"); // Optional: Remove the background style class
});

modal.addEventListener("keydown", (event) => {
	if (event.key === "Escape") {
		modal.setAttribute("hidden", "");
		modal.setAttribute("aria-hidden", "true");
		triggeringElement.focus();
		document.body.classList.remove("modal-open");
	}
});

// Trap focus within the modal
modal.addEventListener("keydown", (event) => {
	const focusableElements = modal.querySelectorAll(
		"input:not([disabled]), button:not([disabled]), a[href]"
	);
	const firstElement = focusableElements[0];
	const lastElement = focusableElements[focusableElements.length - 1];

	if (event.key === "Tab") {
		if (event.shiftKey) {
			if (document.activeElement === firstElement) {
				event.preventDefault();
				lastElement.focus();
			}
		} else {
			if (document.activeElement === lastElement) {
				event.preventDefault();
				firstElement.focus();
			}
		}
	}
});
