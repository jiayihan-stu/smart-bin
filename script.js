window.onload = function() {
    const savedLang = localStorage.getItem('userLanguage') || 'zh';
    applyLanguage(savedLang);
};

function switchLang(lang) {
    localStorage.setItem('userLanguage', lang);
    applyLanguage(lang);
}

function applyLanguage(lang) {
    const zhItems = document.querySelectorAll('.lang-zh');
    const enItems = document.querySelectorAll('.lang-en');

    if (lang === 'en') {
        zhItems.forEach(el => el.style.display = 'none');
        enItems.forEach(el => {
            el.style.display = (['P', 'H1', 'H2', 'DIV', 'UL', 'LI'].includes(el.tagName)) ? 'block' : 'inline-block';
            el.style.opacity = "0";
            setTimeout(() => { el.style.opacity = "1"; }, 10);
        });
    } else {
        enItems.forEach(el => el.style.display = 'none');
        zhItems.forEach(el => {
            el.style.display = (['P', 'H1', 'H2', 'DIV', 'UL', 'LI'].includes(el.tagName)) ? 'block' : 'inline-block';
            el.style.opacity = "0";
            setTimeout(() => { el.style.opacity = "1"; }, 10);
        });
    }
}