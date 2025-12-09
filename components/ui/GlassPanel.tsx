'use client';

import { ReactNode } from 'react';
import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0% { opacity: 0.7; transform: translateY(0px); }
  50% { opacity: 1; transform: translateY(-4px); }
  100% { opacity: 0.7; transform: translateY(0px); }
`;

const Panel = styled.div`
  position: relative;
  border-radius: 32px;
  padding: 2.5rem;
  background: rgba(15, 23, 42, 0.8);
  color: white;
  box-shadow: 0 20px 60px rgba(15, 23, 42, 0.35);
  overflow: hidden;

  &:before {
    content: '';
    position: absolute;
    inset: 20%;
    border-radius: inherit;
    background: radial-gradient(circle, rgba(249, 115, 22, 0.35), transparent 70%);
    filter: blur(50px);
    animation: ${pulse} 6s ease-in-out infinite;
  }

  > * {
    position: relative;
    z-index: 1;
  }
`;

export const GlassPanel = ({ children }: { children: ReactNode }) => <Panel>{children}</Panel>;
