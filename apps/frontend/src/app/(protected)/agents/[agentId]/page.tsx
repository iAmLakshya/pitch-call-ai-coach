'use client';
import { AgentProfile } from '@/components/agent/agent-profile';
import { PageWrapper } from '@/components/layout/page-wrapper';
import { AgentProvider } from '@/contexts/agent.context';
import { useParams } from 'next/navigation';

const AgentProfilePage = () => {
  const { agentId } = useParams<{ agentId: string }>();
  return (
    <PageWrapper
      appHeader={{ variant: 'clearAndSolid' }}
      containerClassName="md:p-0 lg:p-0"
    >
      <AgentProvider agentId={agentId}>
        <AgentProfile />
      </AgentProvider>
    </PageWrapper>
  );
};

export default AgentProfilePage;
