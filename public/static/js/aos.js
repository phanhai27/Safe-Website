(function (global) {
	'use strict';

	var DEFAULTS = {
		offset: 80,
		duration: 400,
		easing: 'ease',
		delay: 0,
		once: false,
	};

	var observer = null;

	function show(el) {
		el.classList.add('aos-animate');
	}

	function hide(el) {
		el.classList.remove('aos-animate');
	}

	function isOnce(el, opts) {
		var attr = el.getAttribute('data-aos-once');
		return attr !== null ? attr === 'true' : Boolean(opts.once);
	}

	function applyBodyDefaults(opts) {
		var body = document.body;
		if (!body) return;
		body.setAttribute('data-aos-easing', opts.easing);
		body.setAttribute('data-aos-duration', String(opts.duration));
		body.setAttribute('data-aos-delay', String(opts.delay));
	}

	function init(userOptions) {
		var opts = Object.assign({}, DEFAULTS, userOptions || {});
		var elements = Array.prototype.slice.call(document.querySelectorAll('[data-aos]'));
		if (!elements.length) return;

		applyBodyDefaults(opts);
		elements.forEach(function (el) {
			el.classList.add('aos-init');
		});

		var reducedMotion =
			global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (reducedMotion || typeof global.IntersectionObserver !== 'function') {
			elements.forEach(show);
			return;
		}

		if (observer) {
			observer.disconnect();
		}

		observer = new global.IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					var el = entry.target;
					if (entry.isIntersecting) {
						show(el);
						if (isOnce(el, opts)) {
							observer.unobserve(el);
						}
					} else if (!isOnce(el, opts) && entry.boundingClientRect.top > 0) {
						hide(el);
					}
				});
			},
			{
				rootMargin: '0px 0px -' + opts.offset + 'px 0px',
				threshold: 0.01,
			}
		);

		var viewportBottom = (global.innerHeight || document.documentElement.clientHeight) - opts.offset;
		elements.forEach(function (el) {
			var rect = el.getBoundingClientRect();
			if (rect.top <= viewportBottom) {
				show(el);
				if (!isOnce(el, opts)) {
					observer.observe(el);
				}
			} else {
				observer.observe(el);
			}
		});
	}

	global.AOS = {
		init: init,
		refresh: init,
		refreshHard: init,
	};
})(typeof window !== 'undefined' ? window : this);
