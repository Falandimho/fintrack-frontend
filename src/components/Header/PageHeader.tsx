import type { ReactNode } from "react";
import { PiggyBank } from "lucide-react";
import * as Styled from "./PageHeader.styles.tsx";

interface PageHeaderProps {
  children?: ReactNode;
}

export function PageHeader({ children }: PageHeaderProps) {
  return (
    <Styled.Header>
      <Styled.Left>
        <Styled.IconBox>
          <PiggyBank size={20} />
        </Styled.IconBox>
        <Styled.Texts>
          <Styled.Title>Painel Financeiro</Styled.Title>
          <Styled.Subtitle>Controle suas receitas e despesas</Styled.Subtitle>
        </Styled.Texts>
      </Styled.Left>

      {children && <Styled.Actions>{children}</Styled.Actions>}
    </Styled.Header>
  );
}