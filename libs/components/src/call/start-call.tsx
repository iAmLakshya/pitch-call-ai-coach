'use client';
import { useApi } from '@/hooks/use-api';
import { BusinessProfile, Call, HttpMethod } from '@/types';
import {
  Dialog,
  DialogHeader,
  DialogTrigger,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/ui/dialog';
import { useRouter } from 'next/navigation';
import { cloneElement } from 'react';
import { ListBusinessProfiles } from '../businessProfile/business-profile-list';

interface StartCallProps {
  agentId?: string;
  children: React.ReactElement<any>;
}
export const StartCall = ({ agentId, ...props }: StartCallProps) => {
  const router = useRouter();
  const { loading, execute } = useApi<
    { agentId: string; businessProfileId: string },
    Call
  >('/me/calls', HttpMethod.POST);

  const onSelectBusinessProfile = async ({ id }: BusinessProfile) => {
    if (loading || !agentId || !id) return;
    const call = await execute({ agentId, businessProfileId: id });
    router.push(`/calls/${call.id}/session`);
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        {cloneElement(props.children, { loading })}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Select Startup Profile</DialogTitle>
          <DialogDescription>
            Select an existing startup profile or create one.
          </DialogDescription>
        </DialogHeader>
        <div>
          <ListBusinessProfiles
            onSelectBusinessProfile={onSelectBusinessProfile}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
