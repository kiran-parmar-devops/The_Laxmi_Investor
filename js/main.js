(function ($) {
  "use strict";

  // Spinner
  var spinner = function () {
    setTimeout(function () {
      if ($("#spinner").length > 0) {
        $("#spinner").removeClass("show");
      }
    }, 1);
  };
  spinner(0);

  // Smooth Scroll + Remove Hash
  $('a[href^="#"]').on("click", function (e) {
    e.preventDefault();

    const target = $(this).attr("href");
    const $targetEl = $(target);

    if ($targetEl.length) {
      $("html, body").animate(
        { scrollTop: $targetEl.offset().top },
        600 // duration in ms
      );

      // Remove hash from URL without reloading
      history.replaceState(null, null, " ");
    }
  });

  // Initiate the wowjs
  new WOW().init();

  // Sticky Navbar
  $(window).scroll(function () {
    if ($(this).scrollTop() > 45) {
      $(".navbar").addClass("sticky-top shadow-sm");
    } else {
      $(".navbar").removeClass("sticky-top shadow-sm");
    }
  });

  $(".navbar-nav .nav-link").on("click", function (e) {
    const target = $($(this).attr("href"));
    if (target.length) {
      e.preventDefault();

      // Only for screens below 992px
      if (window.innerWidth < 992) {
        $(".navbar-collapse").collapse("hide");
      }

      // Smooth Scroll
      $("html, body").animate(
        {
          scrollTop: target.offset().top,
        },
        500
      );

      // Remove hash from URL
      history.replaceState(null, null, " ");
    }
  });

  // Hero Header carousel
  $(".header-carousel").owlCarousel({
    animateOut: "fadeOut",
    items: 1,
    margin: 0,
    stagePadding: 0,
    autoplay: true,
    smartSpeed: 500,
    dots: true,
    loop: true,
    nav: true,
    navText: [
      '<i class="bi bi-arrow-left"></i>',
      '<i class="bi bi-arrow-right"></i>',
    ],
  });

  // Back to top button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
      $(".back-to-top").fadeIn("slow");
    } else {
      $(".back-to-top").fadeOut("slow");
    }
  });
  $(".back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 1500, "easeInOutExpo");
    return false;
  });
})(jQuery);
