(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Typed Initiate
    if ($('.typed-text-output').length == 1) {
        var typed_strings = $('.typed-text').text();
        var typed = new Typed('.typed-text-output', {
            strings: typed_strings.split(', '),
            typeSpeed: 100,
            backSpeed: 20,
            smartBackspace: false,
            loop: true
        });
    }

    /* Portfolio data-driven renderer
     * Add/edit projects below. Each project needs:
     *  - id: unique id
     *  - title: shown on hover
     *  - image: path to image file (relative to project root)
     *  - category: 'first'|'second'|... used by isotope filters
     *  - demo: url to open for demo (can be external)
     */
    var portfolioData = [
        { id: 1, title: '', image: 'img/Screenshot 2025-10-24 120235.png', category: 'first', demo: 'https://hotel.madrostds.com' },
        { id: 2, title: 'Project Two', image: 'img/Screenshot 2025-10-24 122242.png', category: 'second', demo: 'https://hospital.madrostds.com'},
        { id: 3, title: 'Project Three', image: 'img/Screenshot 2025-10-25 081852.png', category: 'first', demo: 'https://iamifytech.github.io/ai-portfolio/' },
        { id: 4, title: 'Project Four', image: 'img/Screenshot 2025-10-25 082418.png', category: 'second', demo: 'https://electrical-engr.madrostds.com' }
    ];

    function renderPortfolio(data) {
        var container = $('.portfolio-container');
        container.empty();
        data.forEach(function (p) {
            var item = `
                <div class="col-md-6 mb-4 portfolio-item ${p.category}">
                    <div class="position-relative overflow-hidden mb-2">
                        <img class="img-fluid w-100" src="${p.image}" alt="${p.title}">
                        <div class="portfolio-btn d-flex align-items-center justify-content-center">
                            <a href="${p.image}" data-lightbox="portfolio" title="${p.title}">
                                <i class="bi bi-plus text-light"></i>
                            </a>
                            <a class="ms-3 btn btn-sm btn-primary" href="${p.demo}" target="_blank" rel="noopener noreferrer">Demo</a>
                        </div>
                    </div>
                </div>
            `;
            container.append(item);
        });
    }

    // Render portfolio items before isotope initializes
    renderPortfolio(portfolioData);


    // Smooth scrolling to section
    $(".btn-scroll").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            
            $('html, body').animate({
                scrollTop: $(this.hash).offset().top - 0
            }, 1500, 'easeInOutExpo');
        }
    });
    
    
    // Skills
    $('.skill').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: true,
        loop: true,
        items: 1
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });
})(jQuery);

