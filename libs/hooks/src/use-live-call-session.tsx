'use client';
import { LiveCallSessionContext } from '@/contexts/live-call-session.context';
import { useContext } from 'react';

export const useLiveCallSession = () => useContext(LiveCallSessionContext);
