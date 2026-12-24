"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { navLinks } from "../lib/nav";

const submenu = navLinks.find((link) => link.items);

export default function MobileMenu({ activePage, user, loggingOut, onLogout }) {
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const dialog = useRef(null);
  const backButton = useRef(null);
  const submenuTrigger = useRef(null);

  function openMenu() {
    setSubmenuOpen(false);
    dialog.current.removeAttribute("data-closing");
    dialog.current.showModal();
  }

  // Safari and Firefox can't animate a dialog out of the top layer on close(),
  // so play the exit first and close once it has finished.
  async function closeMenu() {
    const menu = dialog.current;
    if (!menu.open || menu.hasAttribute("data-closing")) return;
    menu.setAttribute("data-closing", "");
    await Promise.race([
      Promise.allSettled(menu.getAnimations({ subtree: true }).map((a) => a.finished)),
      new Promise((resolve) => setTimeout(resolve, 600))
    ]);
    menu.close();
    menu.removeAttribute("data-closing");
  }

  function showSubmenu(open) {
    // `inert` has to be lifted before the new panel can take focus.
    flushSync(() => setSubmenuOpen(open));
    (open ? backButton : submenuTrigger).current.focus();
  }

  useEffect(() => {
    const menu = dialog.current;
    const desktop = window.matchMedia("(min-width: 891px)");
    const closeNow = () => menu.open && menu.close();
    const onDesktop = (event) => event.matches && closeNow();
    // Pressing Back can restore the page with the menu still open.
    const onPageShow = (event) => event.persisted && closeNow();

    desktop.addEventListener("change", onDesktop);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      desktop.removeEventListener("change", onDesktop);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return (
    <>
      <button
        className="dex-menu-button"
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={openMenu}
      >
        <span className="dex-menu-icon" aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        className="dex-menu"
        aria-label="Menu"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div className="dex-menu-bar">
          <button
            ref={backButton}
            className="dex-menu-button dex-menu-back"
            type="button"
            aria-label="Back to main menu"
            inert={!submenuOpen}
            onClick={() => showSubmenu(false)}
          >
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <path d="m12.5 4.5-5.5 5.5 5.5 5.5" />
            </svg>
          </button>
          <button
            className="dex-menu-button dex-menu-close"
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            <span className="dex-menu-icon" aria-hidden="true" />
          </button>
        </div>

        <nav className="dex-menu-panels" aria-label="Primary navigation">
          <div className="dex-menu-panel dex-menu-root" inert={submenuOpen}>
            <ul className="dex-menu-links">
              {navLinks.map((link, index) => (
                <li key={link.label} style={{ "--i": index }}>
                  {link.items ? (
                    <button
                      ref={submenuTrigger}
                      type="button"
                      aria-expanded={submenuOpen}
                      aria-current={activePage === link.page ? "true" : undefined}
                      onClick={() => showSubmenu(true)}
                    >
                      {link.label}
                      <svg aria-hidden="true" viewBox="0 0 20 20">
                        <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
                      </svg>
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      aria-current={link.page && activePage === link.page ? "page" : undefined}
                      {...(link.external && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                        onClick: closeMenu
                      })}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <ul className="dex-menu-account" style={{ "--i": navLinks.length }}>
              {user ? (
                <>
                  <li>
                    <a href="/account">Your account</a>
                  </li>
                  <li>
                    <button type="button" onClick={onLogout} disabled={loggingOut}>
                      {loggingOut ? "Signing out…" : "Sign out"}
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <a href="/login">Log in</a>
                  </li>
                  <li>
                    <a href="/signup">Create account</a>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="dex-menu-panel dex-menu-sub" inert={!submenuOpen}>
            <ul className="dex-menu-links">
              {submenu.items.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </dialog>
    </>
  );
}
