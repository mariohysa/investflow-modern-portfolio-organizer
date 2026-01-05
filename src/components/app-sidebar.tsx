import React from "react";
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
              <SidebarMenuButton asChild isActive tooltip="Dashboard">
                <a href="/" className="flex items-center gap-3 h-11">
                  <LayoutDashboard className="size-5" /> 
                  <span className="font-semibold">Overview</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Investments">
                <a href="#" className="flex items-center gap-3 h-11">
                  <Briefcase className="size-5" /> 
                  <span className="font-semibold">Portfolio</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Analytics">
                <a href="#" className="flex items-center gap-3 h-11">
                  <BarChart3 className="size-5" /> 
                  <span className="font-semibold">Analytics</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Activity">
                <a href="#" className="flex items-center gap-3 h-11">
                  <History className="size-5" /> 
                  <span className="font-semibold">Activity</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="px-3 text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60 mb-2">System</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Settings">
                <a href="#" className="flex items-center gap-3 h-11">
                  <Settings className="size-5" /> 
                  <span className="font-semibold">Settings</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Support">
                <a href="#" className="flex items-center gap-3 h-11">
                  <HelpCircle className="size-5" /> 
                  <span className="font-semibold">Support</span>
                </a>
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