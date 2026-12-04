import styled, { css } from "styled-components";

export type CardVariant = "income" | "expense" | "balance";

export const Card = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 24px;
  border-radius: 16px;
  border: 1px solid #1e293b;
  background: #0f172a;
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Title = styled.span`
  font-size: 14px;
  color: #94a3b8;
`;

export const Value = styled.strong`
  font-size: var(--text-2xl);
  font-weight: var(--font-weight-bold);
  color: #ffffff;
  font-family: var(--font-display);
`;

export const IconBox = styled.div<{ $variant: CardVariant }>`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  ${({ $variant }) => variants[$variant]}
`;

const variants = {
  income: css`
    background: rgba(16, 185, 129, 0.12);
    color: #10b981;
  `,
  expense: css`
    background: rgba(239, 68, 68, 0.12);
    color: #ef4444;
  `,
  balance: css`
    background: rgba(16, 185, 129, 0.12);
    color: #10b981;
  `,
};