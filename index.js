
$(document).ready(function () {

    // NAVBAR CLOSE ON MOBILE LINK CLICK
    $('.navbar-nav .nav-link').on('click', function () {
        $('.navbar-collapse').collapse('hide');
    });

    // PRODUCT FILTER
    $('.filter-btn').on('click', function () {

        $('.filter-btn').removeClass('active');
        $(this).addClass('active');

        let filter = $(this).attr('data-filter');

        $('.product-item').each(function () {

            let category = $(this).attr('data-category');

            if (filter === 'all' || filter === category) {
                $(this).stop(true, true).fadeIn(400);
            } else {
                $(this).stop(true, true).fadeOut(200);
            }

        });

    });

    // SCROLL REVEAL
    const revealSelector = '.section-heading, .category-card, .product-card, .about-image, .feature-icon, .features-section .col-md-3, .promo-content, .newsletter-section .container, .contact-form, .brands .col';

    function revealElements() {

        $(revealSelector).each(function () {

            let elementTop = $(this).offset().top;
            let windowBottom = $(window).scrollTop() + $(window).height();

            if (windowBottom > elementTop + 50) {
                $(this).addClass('show');
            }

        });

    }

    $(revealSelector).addClass('reveal');

    $(window).on('scroll', revealElements);

    revealElements();

    // NEWSLETTER FORM
    $('#newsletterForm').on('submit', function (e) {

        e.preventDefault();

        let email = $(this).find('input').val();

        if (email) {
            alert('Thank you for subscribing!');
            this.reset();
        }

    });

    // CONTACT FORM
    $('#contactForm').on('submit', function (e) {

        e.preventDefault();

        alert('Thank you! Your message has been received.');

        this.reset();

    });

    // NAVBAR SCROLL EFFECT
    $(window).on('scroll', function () {

        if ($(this).scrollTop() > 50) {
            $('.navbar').css('box-shadow', '0 5px 20px rgba(0,0,0,.08)');
        } else {
            $('.navbar').css('box-shadow', '0 2px 15px rgba(0,0,0,.04)');
        }

    });

});

// SHOPPING CART
let cart = [];

function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    document.getElementById('cartCount').innerText = cart.length;

    let toastElement = document.getElementById('cartToast');

    let toast = bootstrap.Toast.getOrCreateInstance(toastElement);

    toast.show();

}

// CART DETAILS IN CONSOLE
function showCart() {

    console.log('Shopping Cart:', cart);

    let total = cart.reduce(function (sum, product) {
        return sum + product.price;
    }, 0);

    console.log('Total Price: Rs. ' + total);

}
