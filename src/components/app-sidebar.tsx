"use client";

import { IconInnerShadowTop } from "@tabler/icons-react";
import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { sidebarItems } from "@/lib/sidebar-items";
import { useLogoutAdmin } from "@/modules/auth/hooks";
import { toast } from "sonner";
import { useAuth } from "./auth-handler";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { loggedInUser } = useAuth();
  const { mutate: logout } = useLogoutAdmin();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.success("Logged out successfully");
      },
    });
  };
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">Next template</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={sidebarItems} />
        {/* <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        {loggedInUser && (
          <NavUser onLogout={handleLogout} user={loggedInUser} />
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
