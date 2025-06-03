import {
  APP_LOGO_DARK_BACKGROUND,
  APP_LOGO_LIGHT_BACKGROUND,
} from '@/constants';
import { SidebarTrigger } from '@/ui/sidebar';
import { cn } from '@/utils';
import { cva } from 'class-variance-authority';
import Image from 'next/image';
import { ComponentProps } from 'react';

const headerVariants = cva(
  'z-10 flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 p-4 justify-between',
  {
    variants: {
      variant: {
        default: 'bg-primary shadow-none md:bg-white md:shadow-sm ',
        clear: 'bg-transparent shadow-none',
        clearAndSolid: 'bg-transparent shadow-none md:bg-white md:shadow-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const headerTriggerVariants = cva('flex items-center gap-2 px-4', {
  variants: {
    variant: {
      default:
        'text-white hover:bg-transparent hover:text-gray-500 md:text-gray-700 md:hover:text-gray-950 ',
      clear: 'text-gray-700 hover:text-gray-950 hover:bg-transparent',
      clearAndSolid: 'text-gray-700 hover:text-gray-950 hover:bg-transparent ',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface AppHeaderProps extends ComponentProps<'header'> {
  variant?: 'default' | 'clear' | 'clearAndSolid';
}
export const AppHeader = ({ variant, className }: AppHeaderProps) => {
  return (
    <header className={cn(headerVariants({ variant }), className)}>
      <div className={cn(headerTriggerVariants({ variant }))}>
        <SidebarTrigger
          className={cn(headerTriggerVariants({ variant }), '-ml-7 lg:-ml-5 ')}
        />
        <div></div>
      </div>
      <Image
        alt="logo"
        src={
          ['clear', 'clearAndSolid'].includes(variant as any)
            ? APP_LOGO_LIGHT_BACKGROUND
            : APP_LOGO_DARK_BACKGROUND
        }
        width={100}
        height={64}
        className="md:hidden "
      />
      {['clear', 'clearAndSolid'].includes(variant as any) ? null : (
        <div className="px-6"></div>
      )}
    </header>
  );
};
