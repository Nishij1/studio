"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Files, UploadCloud, BarChartHorizontal } from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";

const navItems = [
  { href: "/files", icon: <Files />, label: "Your Files" },
  { href: "/upload", icon: <UploadCloud />, label: "Upload File" },
  { href: "/analytics", icon: <BarChartHorizontal />, label: "Analytics" },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} legacyBehavior passHref>
            <SidebarMenuButton isActive={pathname.startsWith(item.href)}>
              {item.icon}
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
