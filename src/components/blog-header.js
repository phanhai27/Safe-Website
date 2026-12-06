import LanguageMenu from './LanguageMenu';

export default function BlogHeader ({lang, slug, menu}) {
    return (
            <header className="d-flex top-lighthouse" id="header">
              <a className="d-block blog-logo" href={"/" + lang}><img src="/static/img/icon.png" alt="logo" width="30" height="30"/></a>
              <a className="blog-list-btn" href={"/" + lang + "/blog"} aria-label={menu}>
                <i className="fa-solid fa-list" aria-hidden="true"></i>
                <span>{menu}</span>
              </a>
              <div className="blog-lang-wrapper"><LanguageMenu slug={slug}/></div>

              <style jsx>{`
                .top-lighthouse {
                    background: #26314a
                }
                `}</style>
            </header>
    )
}
