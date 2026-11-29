document.addEventListener('DOMContentLoaded', function() {
    const headerHTML = `
        <header class="site-header">
            <div class="header-container">
                <a href="https://www.wcareri.com" class="logo-link" rel="home">
                    <img src="https://www.wcareri.com/assets/images/index/logo.png" alt="A Serif W and C typographic logo" class="logo-image">
                </a>
                <nav class="nav-links">
                    <a href="https://www.wcareri.com/portfolio" rel="portfolio">PORTFOLIO</a>
                    <a href="https://www.wcareri.com/blog" rel="blog">BLOG</a>
                    <a href="https://www.wcareri.com/about" rel="about">ABOUT</a>
                </nav>
            </div>
        </header>
    `;

    const headerPlaceholder = document.getElementById('header-placeholder');

    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = headerHTML;
    } else {
        document.body.insertAdjacentHTML('afterbegin', headerHTML);
    }
});