import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { Html, Head, Main, NextScript } from 'next/document';
import { THEME_INIT_SCRIPT } from '../lib/theme';

function getStaticAssetVersion(relativePath) {
	try {
		const filePath = path.join(process.cwd(), 'public', relativePath);
		const content = fs.readFileSync(filePath);
		return crypto.createHash('sha256').update(content).digest('hex').slice(0, 10);
	} catch {
		return '1';
	}
}

const THEME_CSS_VERSION = getStaticAssetVersion('static/css/theme.css');

export default function Document() {
	return (
		<Html suppressHydrationWarning>
			<Head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<link rel="stylesheet" href={`/static/css/theme.css?v=${THEME_CSS_VERSION}`} />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}
