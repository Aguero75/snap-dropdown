"use client";

import { useState, useEffect } from "react";
import styles from "./MobileMenu.module.css";

function MobileDropdown({ id, label, items }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`${styles.mobileDropdown} ${isOpen ? styles.open : ""}`}>
      <button
        className={styles.mobileTrigger}
        onClick={() => setIsOpen(!isOpen)}
      >
        {label}
        <svg width="10" height="6" xmlns="http://www.w3.org/2000/svg">
          <path
            stroke="#686868"
            strokeWidth="1.5"
            fill="none"
            d="m1 1 4 4 4-4"
          />
        </svg>
      </button>
      <div className={styles.mobileSubmenu}>
        {items.map((item, index) => (
          <a key={index} href={item.href}>
            {item.icon && <span className={styles.icon}>{item.icon}</span>}
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function MobileMenu({
  isOpen,
  onClose,
  featuresItems,
  companyItems,
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ""}`}
        onClick={onClose}
      />
      <div
        className={`${styles.mobileNav} ${isOpen ? styles.mobileNavOpen : ""}`}
      >
        <button
          className={styles.mobileCloseBtn}
          onClick={onClose}
          aria-label="Close menu"
        >
          <svg width="26" height="26" xmlns="http://www.w3.org/2000/svg">
            <g fill="#151515" fillRule="evenodd">
              <path d="m2.393.98 22.628 22.628-1.414 1.414L.979 2.395z" />
              <path d="M.98 23.607 23.609.979l1.414 1.414L2.395 25.021z" />
            </g>
          </svg>
        </button>
        <div className={styles.mobileNavLinks}>
          <MobileDropdown
            id="mobile-features"
            label="Features"
            items={featuresItems}
          />
          <MobileDropdown
            id="mobile-company"
            label="Company"
            items={companyItems}
          />
          <a href="#">Careers</a>
          <a href="#">About</a>
        </div>
        <div className={styles.mobileAuth}>
          <a href="#">Login</a>
          <a href="#" className={styles.mobileRegister}>
            Register
          </a>
        </div>
      </div>
    </>
  );
}
