import React from 'react';
import { useRouter } from 'next/router';
import i18next from 'i18next';

export default function Home() {
	const router = useRouter();

	React.useEffect(() => {
		const detected = (i18next.language || 'en').substring(0, 2);
		router.push('/' + detected);
	}, [router]);

	return null;
}
