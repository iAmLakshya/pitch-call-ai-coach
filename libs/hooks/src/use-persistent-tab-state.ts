'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface UseTabsWithUrlStateProps {
  defaultValue?: string;

  paramName?: string;

  validValues?: string[];

  replace?: boolean;
}

export function usePersistentTabState({
  defaultValue,
  paramName = 'tab',
  validValues,
  replace = false,
}: UseTabsWithUrlStateProps = {}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Get the tab value from the URL
  const tabFromUrl = searchParams.get(paramName);

  // Validate the tab value if validValues is provided
  const isValidTab =
    !validValues || !tabFromUrl || validValues.includes(tabFromUrl);

  // Use the validated tab value or fall back to default
  const initialTab = isValidTab && tabFromUrl ? tabFromUrl : defaultValue;

  const [tabValue, setTabValue] = useState(initialTab);

  // Update the URL when the tab changes
  const setValueWithUrl = (newValue: string) => {
    setTabValue(newValue);

    // Create a new URLSearchParams instance to modify
    const params = new URLSearchParams(searchParams);
    params.set(paramName, newValue);

    // Update the URL without refreshing the page
    const url = `${pathname}?${params.toString()}`;
    if (replace) {
      router.replace(url, { scroll: false });
    } else {
      router.push(url, { scroll: false });
    }
  };

  // Synchronize the tab state with the URL when the URL changes
  useEffect(() => {
    const tabValue = searchParams.get(paramName);

    // Only update the state if the value from URL is valid and different from current
    if (
      tabValue &&
      (!validValues || validValues.includes(tabValue)) &&
      tabValue !== tabValue
    ) {
      setTabValue(tabValue);
    }
  }, [searchParams, paramName, validValues, tabValue]);

  return {
    tabValue,
    setTabValue: setValueWithUrl,
  };
}
