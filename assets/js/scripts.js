
/*

Project Name: Events timeline slider with Swiper Slider
Project URI: http://www.onyxdev.net/snippets-item/events-timeline-slider-swiper-slider/
Author: Onyx Web Development Nuggets
Author URI: https://www.onyxdev.net
Version: 1.0

*/


!function ($) {

	"use strict";

	/**
	* Swiper slider - Timeline
	* Every .timeline of the page gets its own two sliders
	*/
	$('.timeline').each(function() {

		var container = $(this);

		var timelineContents = new Swiper(container.find('.timeline-contents')[0], {
			navigation: {
				nextEl: container.find('.timeline-button-next')[0],
				prevEl: container.find('.timeline-button-prev')[0],
			},
			grabCursor: true,
			spaceBetween: 10,
			autoHeight: true,
			autoplay: {
				delay: (container.data('autoplay'))?parseInt(container.data('autoplay'), 10):7000,
			},
			speed: (container.data('speed'))?parseInt(container.data('speed'), 10):700,
		});
		var timelineDates = new Swiper(container.find('.timeline-dates')[0], {
			spaceBetween: 70,
			centeredSlides: true,
			slidesPerView: 'auto',
			touchRatio: 0.2,
			slideToClickedSlide: true
		});
		timelineContents.controller.control = timelineDates;
		timelineDates.controller.control = timelineContents;

		// Measure the text again: when a click on a year changes the slide, and when the web font is here
		var fitHeight = function() { timelineContents.updateAutoHeight(); };

		timelineContents.on('slideChange', fitHeight);
		document.fonts.ready.then(fitHeight);
	});

}(jQuery);
