'use client';
import { useAgent } from '@/hooks';
import { Avatar, AvatarImage } from '@/ui/avatar';
import { cn } from '@/utils';

interface AgentAvatarProps {
  className?: string;
}
export const AgentAvatar = ({ className }: AgentAvatarProps) => {
  const { agent } = useAgent();

  return (
    <Avatar className={cn(`size-30`, className)}>
      <AvatarImage
        src={agent?.profile?.displayImage || ''}
        className="bg-cover bg-center"
      />
    </Avatar>
  );
};
