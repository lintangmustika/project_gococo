"use client";

import { useState } from "react";

export default function Header({
  role,
}: {
  role: "Staff" | "Pemilik";
}) {
  const [showNotifications, setShowNotifications] =
    useState(false);

  const notifications = [
    "Stok gula mulai menipis",
    "Stok susu habis",
  ];

  return (
    <header className="header">
      <div>
        <h2>Inventory Management</h2>
        <p>Monitor stock levels and manage your inventory.</p>
      </div>

      <div className="header-right">
        <div className="notification-wrapper">
          <button
            className="notification-button"
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
          >
            🔔
            <span className="notification-count">2</span>
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <h3>Notifikasi</h3>

              {notifications.map((item, index) => (
                <div key={index} className="notification-item">
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="user-info">
          <span className="user-avatar">●</span>
          <span>{role}</span>
        </div>
      </div>
    </header>
  );
}