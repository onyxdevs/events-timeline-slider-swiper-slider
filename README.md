# Events timeline slider with Swiper Slider

An interactive events timeline: a slim slider with the dates on top, and the content of every event below it. Both move together, with touch, arrows and autoplay.

**Read the [full article](https://onyxdev.net/snippets-item/events-timeline-slider-swiper-slider/) on [**Onyxdev**](https://onyxdev.net/), or [view the demo](https://onyxdev.net/files/battlefield/javascript/events-timeline-slider-swiper-slider/)**

## Features:

-   Swiper 14, and no jQuery.
-   Clean Javascript, in one short file.
-   As many timelines on one page as you like.
-   Autoplay and speed from HTML attributes (`data-autoplay`, `data-speed`).
-   Simple design, ready to use.

## How to use it

Open `index.html` in your browser, there is nothing to install. Every date has its slide in `.timeline-dates`, and its content in `.timeline-contents` at the same place in the order.

In your own page you need these files, and the block `<div class="timeline">` from `index.html`:

-   `assets/css/swiper-bundle.min.css` and `assets/js/swiper-bundle.min.js`
-   `assets/css/ionicons.min.css` with the folder `assets/fonts`, for the two arrows
-   `style.css`: the parts «Common elements» and «Timeline», the others are the page of the demo. The dates are white, so give them another color on a light background.
-   `assets/js/scripts.js`, after Swiper

Bootstrap is only the grid of the demo page.

**Is your page suddenly thousands of pixels wide?** The timeline is inside a flex or a grid then. Give the element that holds it `min-width: 0`.

## Credits

[Swiper Slider](https://swiperjs.com/)<br />
[Bootstrap](https://getbootstrap.com/)<br />
[Ionicons](https://ionic.io/ionicons)<br />
[Poppins font](https://fonts.google.com/specimen/Poppins)

The license of this repository is for the example's own code. The libraries have their own licenses.
