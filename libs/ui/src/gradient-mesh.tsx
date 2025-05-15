import { cn } from '@/utils';
import { ComponentProps } from 'react';

export const ContainerWithGradientMeshBg = ({
  children,
  className,
  style = {},
  ...props
}: ComponentProps<'div'>) => {
  return (
    <div
      className={cn(' h-full w-full bg-white bg-center bg-cover', className)}
      style={{
        ...style,
        backgroundImage:
          'radial-gradient(at 26% 24%, rgb(254, 240, 138) 0, transparent 36%), radial-gradient(at 55% 80%, rgb(245, 208, 254) 0, transparent 66%), radial-gradient(at 78% 32%, rgb(187, 247, 208) 0, transparent 45%)',
      }}
      {...props}
    >
      {children}
    </div>
  );
};
