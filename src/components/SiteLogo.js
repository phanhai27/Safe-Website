import React from 'react';

export default function SiteLogo({ href }) {
    const img = (
        <>
            <img
                className="safeweb-logo-img"
                src="/static/img/logo.png"
                alt="SafeWeb"
            />
            <style jsx>{`
                .safeweb-logo-img {
                    display: block;
                    width: 145px;
                    height: auto;
                    max-width: none;
                }
                @media (max-width: 575px) {
                    .safeweb-logo-img {
                        width: 120px;
                    }
                }
            `}</style>
        </>
    );

    if (href) {
        return (
            <a
                href={href}
                aria-label="SafeWeb Home"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
            >
                {img}
            </a>
        );
    }

    return img;
}
