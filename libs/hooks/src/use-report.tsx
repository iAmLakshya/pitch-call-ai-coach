'use client';

import { ReportContext } from '@/contexts/report.context';
import { useContext } from 'react';
export const useReport = () => useContext(ReportContext);
