import { languages, defaultLanguage } from '../i18n/config';

export function getSortedLangsData() {
	return languages;
}

export function getAllLanguageSlugs() {
	const fs = require('fs');
	const path = require('path');
	const postsRoot = path.join(process.cwd(), 'posts');
	const params = [];

	languages.forEach((lang) => {
		const langDir = path.join(postsRoot, lang);
		if (!fs.existsSync(langDir)) return;
		const files = fs.readdirSync(langDir).filter((file) => file.endsWith('.md'));
		files.forEach((file) => {
			const slug = file.replace(/ /g, '-').slice(0, -3).trim();
			params.push({ params: { lang, slug } });
		});
	});

	return params;
}

export function getLanguage(lang) {
	return languages.includes(lang) ? lang : defaultLanguage;
}
