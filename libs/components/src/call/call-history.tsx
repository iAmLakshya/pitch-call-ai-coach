'use client';
import { useApi } from '@/hooks/use-api';
import { HttpMethod, PaginationResult, UserCallDetails } from '@/types';
import { Avatar, AvatarImage } from '@/ui/avatar';
import { Input } from '@/ui/input';
import { PaginateResults } from '@/ui/pagination';
import { getValueColor } from '@/utils';
import { formatTime } from '@/utils/format-time';
import { Loader2Icon, SearchIcon } from 'lucide-react';
import moment from 'moment';
import Link from 'next/link';
import { useMemo } from 'react';

export const CallHistory = () => {
  const {
    data: response,
    loading,
    reload,
  } = useApi<any, PaginationResult<UserCallDetails>>(
    '/me/calls',
    HttpMethod.GET,
    { autoFetch: true }
  );
  if (loading) return 'Loading';

  const setCurrentPage = () => {
    if (!response?.pagination?.nextPage) return;

    reload(undefined, { page: response?.pagination?.nextPage });
    return;
  };

  return (
    <div className="grid gap-4">
      <div className="flex p-3 h-12 items-center bg-gray-200 rounded-md ">
        <SearchIcon className="text-gray-500" />
        <Input
          placeholder="search"
          className="shadow-none border-0 focus-visible:ring-0"
        />
      </div>
      <div>
        <p className="text-sm font-medium">
          {response?.pagination?.total || 0} Call
          {(response?.pagination?.total || 0) > 1 ? 's' : ''}
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-4">
        {response?.data?.map?.((call) => (
          <CallItem key={call.id} call={call} />
        ))}
      </ul>
      <PaginateResults
        currentPage={response?.pagination?.page || 1}
        totalPages={response?.pagination?.totalPages || 1}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

interface CallItemProps extends React.ComponentProps<'li'> {
  call: UserCallDetails;
}
export const CallItem = ({ call, className, ...props }: CallItemProps) => {
  const scoreColor = useMemo(() => getValueColor(call?.score), [call?.score]);
  return (
    <li className="p-2.5 hover:bg-gray-50 rounded-md cursor-pointer" {...props}>
      <Link href={`/calls/${call.id}`}>
        <div className="flex items-center gap-4">
          <Avatar className="size-16">
            <AvatarImage src={call?.agent?.profile?.displayImage || ''} />
          </Avatar>
          <div className="flex-1">
            <p className="text-xs text-gray-500">
              {moment(call?.createdAt)?.format?.('DD MMM, YYYY')}
            </p>
            <p className="text-base font-medium">{call?.agent.name}</p>
            <p className="text-gray-700 text-xs truncate line-clamp-1">
              {formatTime(call?.duration, true)}
            </p>
          </div>

          <div>
            {call?.score ? (
              <span
                className="text-xs px-2 py-0.5 text-white rounded-full"
                style={{ backgroundColor: scoreColor }}
              >
                {call?.score || 0}/100
              </span>
            ) : call?.status === 'completed' ? (
              <span className="text-xs px-2 py-0.5  rounded-full bg-gray-200 text-gray-600 flex gap-1 items-center">
                <Loader2Icon className="text-sm animate-spin" size={14} />{' '}
                Processing
              </span>
            ) : (
              <span className="text-xs px-2 py-0.5 bg-gray-200 text-gray-600 rounded-full capitalize">
                {call?.status?.split('_')?.join(' ')}
              </span>
            )}
          </div>
        </div>
      </Link>
    </li>
  );
};
