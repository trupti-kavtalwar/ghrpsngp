/*---------------------------
:: Academics top
-----------------------------*/
document.addEventListener('DOMContentLoaded', function () {
    const accordionItems = document.querySelectorAll('.accordion');

    // Function to handle accordion behavior
    function handleAccordionClick(item) {
        const isActive = item.classList.contains('active');
        const targetId = item.getAttribute('data-bs-target').substring(1);
        const targetBody = document.getElementById(targetId);

        // Remove 'active' and 'show' classes from all accordion items
        accordionItems.forEach(item => {
            item.classList.remove('active');
            const targetId = item.getAttribute('data-bs-target').substring(1);
            const targetBody = document.getElementById(targetId);
            if (targetBody) {
                targetBody.classList.remove('show');
            }
        });

        // Add 'active' and 'show' classes to the clicked item and its target body
        if (!isActive && targetBody) {
            item.classList.add('active');
            targetBody.classList.add('show');
        }
    }

    // Attach click event listener to each accordion item
    accordionItems.forEach(item => {
        item.addEventListener('click', function () {
            handleAccordionClick(this);
        });
    });
    //   const routerLinks = document.querySelectorAll('a[href]');
    //   const isMobile = window.innerWidth <= 768; // Adjust the value based on your mobile resolution breakpoint

    //   routerLinks.forEach(link => {
    //       link.addEventListener('click', function () {
    //           if (isMobile) {
    //             accordionItems.forEach(item => {
    //                 item.classList.remove('active');
    //                 const targetId = item.getAttribute('data-bs-target').substring(1);
    //                 const targetBody = document.getElementById(targetId);
    //                 if (targetBody) {
    //                     targetBody.classList.remove('show');
    //                 }
    //             });
    //           }
    //       });
    //   });


});

$(document).ready(function () {
    $('.academics-list .accordion, .footer-responsive .accordion-item h6 a').on('click', function (event) {
        event.preventDefault(); // Prevent default link behavior

        // Remove 'active' class from all elements
        $('.academics-list .accordion, .footer-responsive .accordion-item h6 a').removeClass('active');

        // Add 'active' class to the clicked element
        $(this).addClass('active');
    });
});