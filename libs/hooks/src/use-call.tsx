'use client';

import { CallContext } from '@/contexts/call.context';
import { useContext } from 'react';
export const useCall = () => useContext(CallContext);
