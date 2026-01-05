import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, TrendingUp, BarChart3, History, Settings, HelpCircle, Briefcase } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
export function AppSidebar(): JSX.Element {
  const location = useLocation();
  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl bg-emerald-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
            <TrendingUp className="size-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">InvestFlow</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60 mb-2">Main Menu</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={location.pathname === "/"} tooltip="Overview">
                <Link to="/" className="flex items-center gap-3 h-11">
                  <LayoutDashboard className="size-5" />
                  <span className="font-semibold">Overview</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={location.pathname === "/analytics"} tooltip="Analytics">
                <Link to="/analytics" className="flex items-center gap-3 h-11">
                  <BarChart3 className="size-5" />
                  <span className="font-semibold">Analytics</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={location.pathname === "/activity"} tooltip="Activity">
                <Link to="/activity" className="flex items-center gap-3 h-11">
                  <History className="size-5" />
                  <span className="font-semibold">Activity</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="px-3 text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60 mb-2">System</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Settings">
                <button className="flex items-center gap-3 h-11 w-full text-left">
                  <Settings className="size-5" />
                  <span className="font-semibold">Settings</span>
                </button>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Support">
                <button className="flex items-center gap-3 h-11 w-full text-left">
                  <HelpCircle className="size-5" />
                  <span className="font-semibold">Support</span>
                </button>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-6 border-t border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold truncate">John Doe</p>
            <p className="text-[10px] text-muted-foreground truncate">Premium Member</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}