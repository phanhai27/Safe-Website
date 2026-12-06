import React from 'react';
import i18next from 'i18next';
import { useTheme } from './ThemeProvider';

const LABELS = {
	en: {
		system: 'Auto',
		light: 'Light',
		dark: 'Dark',
		switchTitle: 'Theme: {{mode}} (click to switch)',
	},
	vi: {
		system: 'Tự động',
		light: 'Sáng',
		dark: 'Tối',
		switchTitle: 'Giao diện: {{mode}} (bấm để đổi)',
	},
	ja: {
		system: '自動',
		light: 'ライト',
		dark: 'ダーク',
		switchTitle: 'テーマ: {{mode}} (クリックで切替)',
	},
	zh: {
		system: '自动',
		light: '浅色',
		dark: '深色',
		switchTitle: '主题: {{mode}} (点击切换)',
	},
};

function getLocaleLabels(lang) {
	const code = (lang || i18next.language || 'en').substring(0, 2).toLowerCase();
	return LABELS[code] || LABELS.en;
}

function ThemeIcon({ mode }) {
	if (mode === 'light') {
		return (
			<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<circle cx="12" cy="12" r="4" />
				<path d="M12 2v2" />
				<path d="M12 20v2" />
				<path d="m4.93 4.93 1.41 1.41" />
				<path d="m17.66 17.66 1.41 1.41" />
				<path d="M2 12h2" />
				<path d="M20 12h2" />
				<path d="m6.34 17.66-1.41 1.41" />
				<path d="m19.07 4.93-1.41 1.41" />
			</svg>
		);
	}

	if (mode === 'dark') {
		return (
			<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
			</svg>
		);
	}

	return (
		<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
			<rect x="2" y="3" width="20" height="14" rx="2" />
			<path d="M8 21h8" />
			<path d="M12 17v4" />
		</svg>
	);
}

export default function ThemeToggle({ lang, compactMobile = true, className = '' }) {
	const { preference, mounted, cyclePreference } = useTheme();
	const activeMode = mounted ? preference : 'system';
	const dict = getLocaleLabels(lang);
	const modeLabel = dict[activeMode] || dict.system;
	const tooltip = dict.switchTitle.replace('{{mode}}', modeLabel);

	return (
		<button
			type="button"
			onClick={cyclePreference}
			className={`sw-theme-toggle ${compactMobile ? 'sw-theme-toggle--compact-mobile' : ''} ${className}`.trim()}
			aria-label={tooltip}
			title={tooltip}
			data-ai="header.theme-toggle"
			data-theme-state={activeMode}
		>
			<span className="sw-theme-toggle__icon">
				<ThemeIcon mode={activeMode} />
			</span>
			<span className="sw-theme-toggle__label">{modeLabel}</span>
		</button>
	);
}
