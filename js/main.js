// ============================================
// MAIN / SHARED JAVASCRIPT
// ============================================

// Initialize Lucide Icons when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});
