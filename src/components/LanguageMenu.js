import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import i18next from 'i18next';
import { languages } from '../i18n/config';

const LANGUAGE_LABELS = {
	vi: 'Tiếng Việt',
	en: 'English',
	zh: '中文',
	ja: '日本語',
};

const LanguageMenu = ({ slug }) => {
	const router = useRouter();
	const { pathname, query } = router;
	const [open, setOpen] = useState(false);
	const menuRef = useRef(null);

	const rawLang = (typeof query?.lang === 'string' && query.lang) || i18next.language || 'en';
	const currentLang = languages.includes(rawLang) ? rawLang : 'en';
	const currentLabel = LANGUAGE_LABELS[currentLang] || currentLang.toUpperCase();

	useEffect(() => {
		if (!open) return;

		const handleClickOutside = (event) => {
			if (menuRef.current && !menuRef.current.contains(event.target)) {
				setOpen(false);
			}
		};

		const handleKeyDown = (event) => {
			if (event.key === 'Escape') {
				setOpen(false);
			}
		};

		document.addEventListener('pointerdown', handleClickOutside);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('pointerdown', handleClickOutside);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [open]);

	const getTargetHref = (lang) => {
		const path = pathname.replace(/\[lang\]/i, lang);
		return slug ? path.replace(/\[slug\]/i, slug) : path;
	};

	return (
		<div className="sw-lang-menu" ref={menuRef} data-ai="header.language-menu">
			<button
				type="button"
				className={`sw-lang-trigger${open ? ' is-open' : ''}`}
				onClick={() => setOpen((prev) => !prev)}
				aria-haspopup="listbox"
				aria-expanded={open}
				aria-label={`Language: ${currentLabel}`}
			>
				<span className="sw-lang-trigger__icon" aria-hidden="true">
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<circle cx="12" cy="12" r="10" />
						<line x1="2" y1="12" x2="22" y2="12" />
						<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
					</svg>
				</span>
				<span className="sw-lang-trigger__label">{currentLabel}</span>
				<span className="sw-lang-trigger__chevron" aria-hidden="true">
					<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
						<polyline points="6 9 12 15 18 9" />
					</svg>
				</span>
			</button>

			{open && (
				<div className="sw-lang-dropdown" role="listbox" aria-label="Select language">
					{languages.map((lang) => {
						const isActive = currentLang === lang;
						const label = LANGUAGE_LABELS[lang] || lang.toUpperCase();
						return (
							<Link
								key={lang}
								prefetch={false}
								href={getTargetHref(lang)}
								className={`sw-lang-option${isActive ? ' is-active' : ''}`}
								role="option"
								aria-selected={isActive}
								onClick={() => setOpen(false)}
							>
								<span className="sw-lang-option__label">{label}</span>
								{isActive && (
									<span className="sw-lang-option__check" aria-hidden="true">
										<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
											<polyline points="20 6 9 17 4 12" />
										</svg>
									</span>
								)}
							</Link>
						);
					})}
				</div>
			)}
		</div>
	);
};

export default LanguageMenu;
