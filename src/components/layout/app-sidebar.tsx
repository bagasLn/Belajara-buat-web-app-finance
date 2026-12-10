"use client";

import {
  BanknoteIcon,
  CoinsIcon,
  LayoutDashboard,
  LogOutIcon,
  UserIcon,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "../ui/sidebar";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { getUserData, signOut } from "@/features/auth/action";

const sidebarItems = [
  {
    label: "Dashboard",
    icon: <LayoutDashboard />,
    href: "/dashboard",
  },
  {
    label: "Transaction",
    icon: <BanknoteIcon />,
    href: "/dashboard/transaction",
  },
  {
    label: "Profile",
    icon: <UserIcon />,
    href: "/dashboard/profile",
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: () => getUserData(),
  });

  const handleSignout = async () => {
    try {
      await signOut();
      toast.success("Logout succesfully!");
      router.push("auth/login");
      router.refresh();
    } catch {
      toast.error("An expected error occurred while logout");
    }
  };

  return (
    <Sidebar collapsible="icon" variant="floating">
      <SidebarHeader className="flex-row items-center gap-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href="/dashboard">
                <CoinsIcon className="text-primary size-5!" />
                <h1 className="text-2xl font-bold text-primary">Financial</h1>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {sidebarItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.label}
                  className={cn(
                    "py-6 px-5 text-md",
                    pathname === item.href
                      ? "bg-primary text-primary-foreground font-semibold hover:bg-primary hover:text-primary-foreground"
                      : "",
                  )}
                >
                  <Link href={item.href}>
                    {item.icon}
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <div className="flex flex-col gap-2">
          {user && (
            <div className="px-3 pt-2">
              {user.user_metadata?.full_name && (
                <div className="font-semibold truncate text-primary">
                  {" "}
                  {user.user_metadata.full_name}
                </div>
              )}
              {user.user_metadata?.email && (
                <div className="text-xs truncate text-muted-foreground">
                  {" "}
                  {user.user_metadata.email}
                </div>
              )}
            </div>
          )}
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className="w-full py-5 cursor-pointer text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={handleSignout}
                tooltip="Logout"
              >
                <LogOutIcon className="size-4" />
                Sign Out
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
