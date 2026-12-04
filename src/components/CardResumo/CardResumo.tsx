import type { LucideIcon } from "lucide-react";
import * as Styled from "./CardResumo.styles.tsx";
import type { CardVariant } from "./CardResumo.styles.tsx";

interface CardResumoProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant: CardVariant;
}

const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function CardResumo({
  title,
  value,
  icon: Icon,
  variant,
}: CardResumoProps) {
  return (
    <Styled.Card>
      <Styled.Info>
        <Styled.Title>{title}</Styled.Title>
        <Styled.Value>{formatBRL(value)}</Styled.Value>
      </Styled.Info>

      <Styled.IconBox $variant={variant}>
        <Icon size={20} />
      </Styled.IconBox>
    </Styled.Card>
  );
}