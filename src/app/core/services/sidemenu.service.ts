import { Injectable } from "@angular/core";
import { SideMenuItem } from "../models/SideMenu";
import { PrimeIcons } from "primeng/api";

@Injectable({ providedIn: "root" })
export class SideMenuService {
  getMenu(): SideMenuItem[] {
    return [
      {
        label: "Gerenciamento",
        svgIcon: "assets/gerenciar.svg",
        authority: "PUBLIC",
        children: [
          {
            label: "Gerenciar categorias",
            svgIcon: "assets/gerenciarCategorias.svg",
            route: "/categories",
            authority: ["WRITE_ALL_ADMIN", "ROLE_MANAGER"],
          },
          {
            label: "Gerenciar Solicitações",
            svgIcon: "assets/gerenciarSolicitacoes.svg",
            route: "/request",
            authority: ["PUBLIC"],
          },
          {
            label: "Gerenciar usuários",
            svgIcon: "assets/gerenciarUsuarios.svg",
            route: "/users",
            authority: "PUBLIC",
          },
        ],
      },
      {
        label: "Perfis de acesso",
        svgIcon: "assets/perfisDeAcesso.svg",
        route: "/profiles",
        authority: "PUBLIC",
      },
    ];
  }
}
