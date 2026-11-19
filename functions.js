// function style1() {
//     document.getElementById('page-style').setAttribute("href", "style1.css");
//     localStorage.setItem("page_stylesheet_name", "style1.css")
// }

// function style2() {
//     document.getElementById('page-style').setAttribute("href", "style2.css");
//     localStorage.setItem("page_stylesheet_name", "style2.css")
// }

function applyStyle(style) {
    const pageStyle = document.getElementById('page-style');
    if (pageStyle.getAttribute("href") !== style) {
        pageStyle.setAttribute("href", style);
    }
    localStorage.setItem("page_stylesheet_name", style);
}

function toggleStyle() {
    const styleToggle = document.getElementById('style-toggle');
    if (styleToggle.checked) {
        applyStyle("style2.css");
    }
    else {
        applyStyle("style1.css");
    }
}

function load_existing_style() {
    let page_style = localStorage.getItem("page_stylesheet_name");
    if (page_style == null) {
        page_style = "style1.css";
    }
    applyStyle(page_style);

    const styleToggle = document.getElementById('style-toggle');
    if (styleToggle) {
        styleToggle.checked = (page_style === "style2.css");
        styleToggle.addEventListener('change', toggleStyle);
    }
}

load_existing_style();
