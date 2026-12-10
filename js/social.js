
/* =====================================
   SOCIAL MEDIA BUTTON JAVASCRIPT
===================================== */

const socialButton = document.getElementById("socialToggle");

const socialMenu = document.getElementById("mobileIcons");


if (socialButton && socialMenu) {

    // OPEN / CLOSE MENU

    socialButton.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpen = socialMenu.classList.toggle("show");

        socialButton.setAttribute("aria-expanded", isOpen);

        // Change main button icon

        socialButton.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-share-alt"></i>';

    });


    // CLOSE WHEN CLICKING OUTSIDE

    document.addEventListener("click", function (event) {

        if (!event.target.closest(".social-share-widget")) {

            socialMenu.classList.remove("show");

            socialButton.setAttribute("aria-expanded", "false");

            socialButton.innerHTML =
                '<i class="fas fa-share-alt"></i>';

        }

    });

}
