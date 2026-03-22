// ============================================
// ACCORDION TOGGLE FUNCTIONALITY
// ============================================

/**
 * Toggle accordion item open/close state
 * @param {HTMLElement} element - The button element that was clicked
 */
function toggleAccordion(element) {
    const item = element.parentElement;
    const isOpen = item.classList.contains('active');

    if (isOpen) {
        item.classList.remove('active');
    } else {
        item.classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Make function available globally for onclick handlers
    window.toggleAccordion = toggleAccordion;
});
