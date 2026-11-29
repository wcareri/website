document.addEventListener('DOMContentLoaded', function() {
    const currentYear = new Date().getFullYear();
    const startYear = 2015;

    let yearRange;
    if (startYear === currentYear) {
        yearRange = currentYear.toString();
    } else {
        yearRange = `${startYear} – ${currentYear}`;
    }

    const footerHTML = `
        <footer style="text-align: center; padding: 20px 0;">
            <div class="footer">
                <p class="caption">© ${yearRange} | DESIGNED BY WILLIAM CARERI</p>
            </div>
        </footer>
    `;

    const footerPlaceholder = document.getElementById('footer-placeholder');

    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = footerHTML;
    } else {
        document.body.insertAdjacentHTML('beforeend', footerHTML);
    }
});