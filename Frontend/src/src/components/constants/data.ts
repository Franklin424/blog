// data.ts
import { PATH_BLOG_DASHBOARD } from "@/src/config/paths";
import { NavItem } from "@/src/types";

export const useNavItems = (): NavItem[] => {

  return [
    {
      title: 'Tableau de bord',
      url: PATH_BLOG_DASHBOARD.home,
      icon: 'dashboard',
      shortcut: ['d', 'd']
    },
    {
      title: 'Gestion des blogs',
      url: '#',
      icon: 'laptop',
      items: [
        {
          title: 'Utilisateurs',
          url: PATH_BLOG_DASHBOARD.user_management,
          shortcut: ['u', 'u']
        },
      ]
    },
  ];
}