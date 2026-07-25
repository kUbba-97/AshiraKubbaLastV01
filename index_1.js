// قاعدة بيانات الأخبار
const newsData = {
  "1": {
    title: "افتتاح المركز الثقافي الاجتماعي الجديد في المحافظة",
    badge: "خبر",
    badgeClass: "badge-news",
    date: "20 تموز 2026",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXIr368e0kCJ66kmaX2o-HUDz9R_4LMp4Q4b0f_zuvupbhQMkyR29bsFQ&s=10",
    content: "<p>تم بعون الله تعالى افتتاح المركز الثقافي والاجتماعي الجديد...</p>"
  },
  "2": {
    title: "مجلس فاتحة المغفور له عميد آل كبة محمد سعيد كبة",
    badge: "تعزية",
    badgeClass: "badge-condolence",
    date: "19 تموز 2026",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYVuZQGotAXq42pOgtfhQn6M85s1vWtnRG-ghYmtAA3A&s",
    content: "<p>بسم الله الرحمن الرحيم...</p>"
  },
  "3": {
    title: "إقامة الملتقى السنوي العام لأبناء وعوائل الأسر",
    badge: "مناسبة",
    badgeClass: "badge-event",
    date: "18 تموز 2026",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYVuZQGotAXq42pOgtfhQn6M85s1vWtnRG-ghYmtAA3A&s",
    content: "<p>أقيم مساء اليوم الملتقى السنوي...</p>"
  }
};

const pageTitle = document.getElementById("pageTitle");

if (pageTitle) {

    const urlParams = new URLSearchParams(window.location.search);
    const newsId = urlParams.get("id") || "1";
    const currentNews = newsData[newsId];

    if (currentNews) {

        pageTitle.innerText = currentNews.title;
        document.getElementById("newsTitle").innerText = currentNews.title;
        document.getElementById("newsBadge").innerText = currentNews.badge;
        document.getElementById("newsBadge").className = `news-badge ${currentNews.badgeClass}`;
        document.getElementById("newsDate").innerHTML =
            `<i class="fa-regular fa-calendar"></i> ${currentNews.date}`;
        document.getElementById("newsImg").src = currentNews.img;
        document.getElementById("newsContent").innerHTML = currentNews.content;

    }

}
document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            navLinks.classList.toggle("open");

            const icon = menuToggle.querySelector("i");

            if (navLinks.classList.contains("open")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        });

        document.querySelectorAll("#navLinks a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("open");

                const icon = menuToggle.querySelector("i");
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            });

        });

    }

});
document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");

    if (!form) return;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

Swal.fire({
    icon: "success",
    title: "تم إرسال الرسالة",
    html: "<b>شكراً لتواصلكم معنا</b><br>سيتم الرد عليكم في أقرب وقت.",
    timer: 2500,
    timerProgressBar: true,
    showConfirmButton: false,

    background: "#161b20",
    color: "#fff",

    backdrop: `
        rgba(0,0,0,0.75)
        blur(6px)
    `,

    showClass: {
        popup: "animate__animated animate__fadeInDown"
    },

    hideClass: {
        popup: "animate__animated animate__fadeOutUp"
    }
});

        form.reset();

    });

});

