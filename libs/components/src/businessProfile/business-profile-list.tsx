import { useApi } from '@/hooks';
import { BusinessProfile, HttpMethod, PaginationResult } from '@/types';
import { BusinessProfileForm } from './business-profile-form';
import { Separator } from '@/ui/separator';
import { Button } from '@/ui/button';
import { LoaderCircleIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';

interface ListBusinessProfilesProps {
  onSelectBusinessProfile: (businessProfile: BusinessProfile) => any;
}
export const ListBusinessProfiles = ({
  onSelectBusinessProfile,
}: ListBusinessProfilesProps) => {
  const [showAddBusinessProfileForm, setShowAddBusinessProfileForm] =
    useState(false);
  const { data, loading } = useApi<any, PaginationResult<BusinessProfile>>(
    '/me/business-profiles',
    HttpMethod.GET,
    { autoFetch: true, params: { limit: 50 } }
  );

  const onSuccessBusinessProfileCreate = (businessProfile: BusinessProfile) => {
    setShowAddBusinessProfileForm(false);
    onSelectBusinessProfile(businessProfile);
  };

  if (loading) return <LoadingBusinessProfiles />;
  if ((!loading && !data?.data?.length) || showAddBusinessProfileForm)
    return <BusinessProfileForm onSuccess={onSuccessBusinessProfileCreate} />;

  return (
    <div>
      <ul className="mb-4">
        {data?.data?.map((value) => (
          <BusinessProfileItem
            key={value.id}
            value={value}
            onSelect={onSelectBusinessProfile}
          />
        ))}
      </ul>
      <Button
        variant={'secondary'}
        onClick={() => setShowAddBusinessProfileForm(true)}
      >
        <PlusIcon />
        Create New Business Profile
      </Button>
    </div>
  );
};

interface BusinessProfileItemProps {
  value: BusinessProfile;
  onSelect: (businessProfile: BusinessProfile) => any;
}
const BusinessProfileItem = ({ value, onSelect }: BusinessProfileItemProps) => {
  const [loading, setLoading] = useState(false);
  const onClick = async () => {
    setLoading(true);
    try {
      await onSelect(value);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <li
      className="p-4 border-[1px] rounded-md cursor-pointer hover:shadow-md shadow:bg-gray-50 flex items-center"
      onClick={onClick}
    >
      <div className="flex-1">
        <p className="text-gray-800 font-medium">{value.name}</p>
        <p className="text-gray-600 text-sm mb-1">{value.descriptionShort}</p>
        <div className="truncate flex text-gray-400 gap-2 text-xs  h-4 items-center">
          <span>{value?.investmentStage}</span>
          <Separator orientation={'vertical'} />
          <span>{value?.sector}</span>
          <Separator orientation={'vertical'} />
          <span>{value?.sector}</span>
        </div>
      </div>

      {loading ? <LoaderCircleIcon className="animate-spin" /> : null}
    </li>
  );
};

const LoadingBusinessProfiles = () => {
  return (
    <div className="space-y-5">
      <div className="space-y-2.5 animate-pulse">
        <div className="h-2.5 bg-gray-50 w-1/3 rounded-md"></div>
        <div className="h-2.5 bg-gray-50 w-1/2 rounded-md"></div>
      </div>
      <div className="space-y-2.5 animate-pulse">
        <div className="h-2.5 bg-gray-50 w-1/3 rounded-md"></div>
        <div className="h-2.5 bg-gray-50 w-full rounded-md"></div>
      </div>
      <div className="space-y-2.5 animate-pulse">
        <div className="h-2.5 bg-gray-50 w-1/2 rounded-md"></div>
        <div className="h-2.5 bg-gray-50 w-1/3 rounded-md"></div>
      </div>
      <div className="space-y-2.5 animate-pulse">
        <div className="h-2.5 bg-gray-50 w-1/3 rounded-md"></div>
        <div className="h-2.5 bg-gray-50 w-1/2 rounded-md"></div>
      </div>
    </div>
  );
};
