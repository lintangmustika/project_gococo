"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const menus = [
  { name: "Dashboard", href: "/", icon: "/dashboard.svg" },
  { name: "Master Data", href: "/master-data", icon: "/master-data.svg" },
  { name: "Form Stock Opname", href: "/form-stock-opname", icon: "/stock-opname.svg" },
  { name: "Riwayat Stock", href: "/riwayat-stock", icon: "/riwayat-stock.svg" },
];

export default function Sidebar({
  role,
}: {
  role: "Staff" | "Pemilik";
}) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="logo">
        <Image
        src="/gococo.png"
        alt="Logo Gococo"
        width={100}
        height={60}
        className="logo-image"
        />
    </div>

      <nav>
        {menus.map((menu) => (
  <Link
    key={menu.name}
    href={menu.href}
    className="menu-item"
  >
    <img src={menu.icon} alt="" className="menu-icon" />
    <span>{menu.name}</span>
  </Link>
))}

        {role === "Pemilik" && (
          <Link
            href="/laporan"
            className={`menu-item ${
              pathname === "/laporan" ? "active" : ""
            }`}
          >
            <span>▥</span>
            Laporan
          </Link>
        )}
      </nav>

      <button className="logout">
        ↪ Log Out
      </button>
    </aside>
  );
}