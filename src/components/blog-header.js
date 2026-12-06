import LanguageMenu from './LanguageMenu';
import ThemeToggle from './ThemeToggle';

export default function BlogHeader ({lang, slug, menu}) {
    return (
            <header className="d-flex top-lighthouse" id="header">
              <a className="d-block blog-logo" href={"/" + lang}><img src="/static/img/icon.png" alt="logo" width="30" height="30"/></a>
              <a className="blog-list-btn" href={"/" + lang + "/blog"} aria-label={menu}>
                <i className="fa-solid fa-list" aria-hidden="true"></i>
                <span>{menu}</span>
              </a>
              <div className="blog-header-actions">
                <ThemeToggle lang={lang} />
                <div className="blog-lang-wrapper"><LanguageMenu slug={slug}/></div>
              </div>

              <style jsx>{`
                .top-lighthouse {
                    background: var(--sw-header-bg, #26314a);
                }
                .blog-header-actions {
                    display: flex;
                    align-items: center;
                    gap: 0.6rem;
                    margin-left: auto;
                }
                `}</style>
            </header>
    )
}
