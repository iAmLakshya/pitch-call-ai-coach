'use client';
import { AgentContext } from '@/contexts/agent.context';
import { useContext } from 'react';
export const useAgent = () => useContext(AgentContext);
