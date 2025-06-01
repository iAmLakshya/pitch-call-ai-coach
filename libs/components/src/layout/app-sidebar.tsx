'use client';

import { HistoryIcon, HomeIcon, PhoneCallIcon } from 'lucide-react';
import * as React from 'react';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/ui/sidebar';
import { NavMain } from './nav-main';
import { NavUser } from './nav-user';
import Image from 'next/image';
import { APP_LOGO_LIGHT_BACKGROUND } from '@/constants';

// This is sample data.
const data = {
  navMain: [
    {
      title: 'Home',
      url: '/dashboard',
      icon: HomeIcon,
    },
    {
      title: 'My Calls',
      url: '/calls',
      icon: PhoneCallIcon,
    },
    // {
    //   title: 'Profile',
    //   url: '#',
    //   icon: User2Icon,
    // },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { open, isMobile } = useSidebar();
  return (
    <Sidebar collapsible="icon" {...props} className={'shadow-lg'}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <div
              className={
                'w-full h-14 px-2 items-center justify-center flex text-2xl'
              }
            >
              {open || isMobile ? (
                <Image
                  alt="logo"
                  src={APP_LOGO_LIGHT_BACKGROUND}
                  width={120}
                  height={64}
                />
              ) : (
                <strong>P</strong>
              )}
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
