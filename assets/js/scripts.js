
/*

Project Name: Events timeline slider with Swiper Slider
Project URI: http://www.onyxdev.net/snippets-item/events-timeline-slider-swiper-slider/
Author: Onyx Web Development Nuggets
Author URI: https://www.onyxdev.net
Version: 1.0

*/


!function () {

	"use strict";

	/**
	* Swiper slider - Timeline
	* Every .timeline of the page gets its own two sliders
	*/
	document.querySelectorAll('.timeline').forEach(function(container) {

		var timelineContents = new Swiper(container.querySelector('.timeline-contents'), {
			navigation: {
				nextEl: container.querySelector('.timeline-button-next'),
				prevEl: container.querySelector('.timeline-button-prev'),
			},
			grabCursor: true,
			spaceBetween: 10,
			autoHeight: true,
			autoplay: {
				delay: parseInt(container.dataset.autoplay, 10) || 7000,
				disableOnInteraction: true, // The visitor takes over with an arrow or a swipe
			},
			speed: parseInt(container.dataset.speed, 10) || 700,
		});
		var timelineDates = new Swiper(container.querySelector('.timeline-dates'), {
			spaceBetween: 70,
			centeredSlides: true,
			slidesPerView: 'auto',
			touchRatio: 0.2,
			slideToClickedSlide: true
		});
		timelineContents.controller.control = timelineDates;
		timelineDates.controller.control = timelineContents;

		// A click on a year stops the autoplay too
		timelineDates.on('touchStart', function() {
			timelineContents.autoplay.stop();
		});

		// The web font changes the height of the text, so measure it again when the font is here
		document.fonts.ready.then(function() {
			timelineContents.updateAutoHeight();
		});
	});

}();
