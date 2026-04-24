"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./Dropdown.module.css";

export default function Dropdown({ id, label, alignment, items }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={dropdownRef}
      className={`${styles.dropdown} ${isOpen ? styles.open : ""}`}
    >
      <button
        className={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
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
      <div className={`${styles.menu} ${styles[alignment]}`}>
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
