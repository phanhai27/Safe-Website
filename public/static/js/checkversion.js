(function () {
	function updateWindowsVersion() {
		const dlinkSmall = document.querySelector('#dlink small');
		if (!dlinkSmall) return;

		const lang = window.location.pathname.split('/')[1];
		const langLabels = {
			vi: 'Phiên bản',
			zh: '版本',
			ja: 'バージョン',
		};
		const verLang = langLabels[lang] || 'Version';

		fetch('/api/v1/version/list')
			.then(function (res) {
				if (!res.ok) throw new Error('Request failed');
				return res.json();
			})
			.then(function (data) {
				if (!data || !Array.isArray(data.list)) return;
				const winItem = data.list.find(function (item) {
					return item && item.platform === 'windows' && item.version;
				});
				if (winItem) {
					dlinkSmall.textContent = verLang + ' ' + winItem.version;
				}
			})
			.catch(function () {
				// Keep fallback version text from static locale data on network/API failure.
			});
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', updateWindowsVersion);
	} else {
		updateWindowsVersion();
	}
})();
