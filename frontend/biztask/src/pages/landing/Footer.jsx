import { FOOTER_COLUMNS } from '../../data/landingData';

export default function Footer({ onNavigate }) {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            <img src="/biztask-logo.png" alt="BizTask" />
            <p>
              Bringing people, projects and progress together. One connected workspace to help teams
              collaborate, stay organized and deliver better work.
            </p>
          </div>

          <div className="fcols">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h5>{col.heading}</h5>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} onClick={(e) => onNavigate(e, link.href)}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="fbottom">
          <span>© 2026 BizTask. All rights reserved.</span>
          <nav>
            <a href="#faq" onClick={(e) => onNavigate(e, '#faq')}>
              Privacy Policy
            </a>
            <a href="#faq" onClick={(e) => onNavigate(e, '#faq')}>
              Terms of Service
            </a>
            <a href="#faq" onClick={(e) => onNavigate(e, '#faq')}>
              Cookie Settings
            </a>
          </nav>
        </div>

        <div className="big" aria-hidden="true">
          BIZTASK
        </div>
      </div>
    </footer>
  );
}
