document.addEventListener("click", (event) => {
    // Clicking the dimmed area closes the open dialog.
    if (event.target instanceof HTMLDialogElement) {
        const box = event.target.getBoundingClientRect();
        const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
        if (outside) event.target.close();
        return;
    }
    const link = event.target.closest("[data-dialog]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const dialog = document.getElementById(link.dataset.dialog);
    if (!dialog || typeof dialog.showModal !== "function") return;
    event.preventDefault();
    dialog.showModal();
});

document.addEventListener("change", (event) => {
    if (event.target.matches("[data-autosubmit]")) event.target.form.requestSubmit();
});

// Close the export dialog once a download has started.
document.addEventListener("submit", (event) => {
    if (event.target.matches(".export-options")) {
        setTimeout(() => event.target.closest("dialog").close(), 300);
    }
});

// Clicking anywhere else on a table row opens that enquiry.
document.addEventListener("click", (event) => {
    const row = event.target.closest("tr[data-row]");
    if (!row || event.target.closest("a, button, dialog, input") || String(window.getSelection())) return;
    document.getElementById(row.dataset.row)?.showModal();
});

// Copy buttons only appear where the browser allows copying.
if (navigator.clipboard) {
    document.querySelectorAll("[data-copy]").forEach((button) => { button.hidden = false; });
}
document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    try {
        await navigator.clipboard.writeText(button.dataset.copy);
    } catch {
        return;
    }
    button.classList.add("copied");
    button.dataset.tip = "Copied";
    setTimeout(() => { button.classList.remove("copied"); button.dataset.tip = "Copy"; }, 1600);
});

document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-reveal]");
    if (!button) return;
    const input = document.getElementById(button.dataset.reveal);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.setAttribute("aria-pressed", String(show));
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
});
