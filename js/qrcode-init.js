// ============================================
// QR CODE INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Generate QR code based on current URL
    const qrcodeContainer = document.getElementById('qrcode');

    if (qrcodeContainer && typeof QRCode !== 'undefined') {
        const qrcode = new QRCode(qrcodeContainer, {
            text: window.location.href, // Get current page URL
            width: 120,
            height: 120,
            colorDark: '#27272A',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
    }
});
