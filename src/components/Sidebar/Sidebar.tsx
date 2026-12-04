import { NavLink } from "react-router";
import * as Styled from "./Sidebar.styles.tsx";
import {
  ChartColumn,
  ListChecks,
  Tags,
  CirclePlus,
  PiggyBank,
  UserCog,
} from "lucide-react";

export function Sidebar() {
  const items = [
    {
      label: "Relatórios",
      icon: ChartColumn,
      path: "/",
    },
    {
      label: "Lançamentos",
      icon: ListChecks,
      path: "/lancamentos",
    },
    {
      label: "Categorias",
      icon: Tags,
      path: "/categorias",
    },
    {
      label: "Novo Lançamentos",
      icon: CirclePlus,
      path: "/novo-lancamento",
    },
  ];

  return (
    <>
      <Styled.Sidebar>
        <Styled.SidebarHeader>
          <PiggyBank />
          <Styled.SidebarTitle>
            <h4>Finanças</h4>
            <p>Painel Pessoal</p>
          </Styled.SidebarTitle>
        </Styled.SidebarHeader>

        <Styled.SidebarItemContainer>
          <Styled.Nav>Navegação</Styled.Nav>
          <Styled.SidebarList>
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.path}>
                  <NavLink to={item.path} end={item.path === "/"}>
                  {({isActive}) => (
                    <Styled.SidebarLink as="span" $active={isActive}>
                      <Icon size={16} />
                      {item.label}
                    </Styled.SidebarLink>
                  )}
                  </NavLink>
                </li>
              );
            })}
          </Styled.SidebarList>
        </Styled.SidebarItemContainer>
        <Styled.ProfileContainer>
          <UserCog />
          <p>Anthony</p>
        </Styled.ProfileContainer>
      </Styled.Sidebar>
    </>
  );
}
