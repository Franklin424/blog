// data.ts
import { useUserStore } from '@/features/shared/hooks/userStore';
import { PATH_MY_SCHOOL_DASHBOARD, PATH_PARENT_DASHBOARD } from "@/config/paths";
import { NavItem } from "@/types";
import { fraisTypes } from '@/features/fees/types/fees.types';
import { getTypeNameForUrl } from '@/features/fees/utils/fees.utils';

const navItemsByRole: Record<string, NavItem[]> = {
  Admin: [
    {
      title: 'Tableau de bord',
      url: PATH_MY_SCHOOL_DASHBOARD.home,
      icon: 'dashboard',
      shortcut: ['T', 'T']
    },
    {
      title: 'Candidatures & Admissions',
      url: '#',
      icon: 'laptop',
      items: [
        { title: 'Gestion des concours', url: PATH_MY_SCHOOL_DASHBOARD.concours_management },
        { title: 'Candidats', url: PATH_MY_SCHOOL_DASHBOARD.candidates },
        { title: 'Parents', url: PATH_MY_SCHOOL_DASHBOARD.parents }
      ]
    },
    {
      title: 'Scolarité',
      url: '#',
      icon: 'school',
      items: [
        { title: 'Gestion des élèves', url: PATH_MY_SCHOOL_DASHBOARD.student },
        { title: 'Gestion des bourses', url: PATH_MY_SCHOOL_DASHBOARD.bourse_management },
        { title: 'État de scolarité', url: PATH_MY_SCHOOL_DASHBOARD.state_of_schooling }
      ]
    },
    {
      title: 'Enseignements & Notes',
      url: '#',
      icon: 'book',
      items: [
        { title: 'Enseignants', url: PATH_MY_SCHOOL_DASHBOARD.enseignant_management },
        { title: 'Cours', url: PATH_MY_SCHOOL_DASHBOARD.course_management },
        { title: 'Enseignements', url: PATH_MY_SCHOOL_DASHBOARD.enseignement_management },
        { title: 'Séances de cours', url: PATH_MY_SCHOOL_DASHBOARD.sceance_cours_management },
        { title: 'Présences', url: PATH_MY_SCHOOL_DASHBOARD.presence_management },
        { title: 'Évaluations', url: PATH_MY_SCHOOL_DASHBOARD.evaluation_management },
        { title: 'Gestion des notes', url: PATH_MY_SCHOOL_DASHBOARD.notes_management },
      ]
    },
    {
      title: 'Finance & Paiements',
      icon: 'billing',
      url: PATH_MY_SCHOOL_DASHBOARD.payments,
      shortcut: ['P', 'P'],
    },
    {
      title: 'Logistique',
      url: '#',
      icon: 'calendar',
      items: [
        { title: 'Actifs', url: PATH_MY_SCHOOL_DASHBOARD.logistique.actifs },
        { title: 'Stocks & Articles', url: PATH_MY_SCHOOL_DASHBOARD.logistique.articleStocks },
        { title: 'Salles', url: PATH_MY_SCHOOL_DASHBOARD.logistique.salles },
        // { title: 'Maintenance', url: PATH_MY_SCHOOL_DASHBOARD.logistique.tacheMaintenances },
        { title: 'Ticket de maintenance', url: PATH_MY_SCHOOL_DASHBOARD.logistique.ticketMaintenances }
      ]
    },
    {
      title: 'Paramétrage',
      url: '#',
      icon: 'settings',
      items: [
        { title: 'Années académiques', url: PATH_MY_SCHOOL_DASHBOARD.academic_year },
        { title: 'Matières', url: PATH_MY_SCHOOL_DASHBOARD.matieres },
        { title: 'Titres de Programme', url: PATH_MY_SCHOOL_DASHBOARD.programme_titre_management },
        { title: 'Cycles', url: PATH_MY_SCHOOL_DASHBOARD.cycle_management },
        { title: 'Niveaux', url: PATH_MY_SCHOOL_DASHBOARD.level_management },
        { title: 'Sections', url: PATH_MY_SCHOOL_DASHBOARD.section_management },
        { title: 'Classes', url: PATH_MY_SCHOOL_DASHBOARD.class_management },
        { title: 'Trimestres', url: PATH_MY_SCHOOL_DASHBOARD.trimestre_management },
        { title: 'Séquences', url: PATH_MY_SCHOOL_DASHBOARD.sequence_management },
        { title: 'Types d’évaluation', url: PATH_MY_SCHOOL_DASHBOARD.type_eval_management },
        { title: 'Motifs de paiement', url: PATH_MY_SCHOOL_DASHBOARD.reason_payment },
        {
          title: 'Gestion des frais',
          url: '#',
          items: fraisTypes.map(fraisType => ({
            title: fraisType.label,
            url: PATH_MY_SCHOOL_DASHBOARD.fees_by_type(getTypeNameForUrl(fraisType.value)),
          }))
        }
      ]
    },
  ],

  Teacher: [
    {
      title: 'Mon Espace Cours',
      url: '#',
      icon: 'book',
      items: [
        { title: 'Mes Enseignements', url: PATH_MY_SCHOOL_DASHBOARD.course_management },
        { title: 'Séances de cours', url: PATH_MY_SCHOOL_DASHBOARD.sceance_cours_management },
        { title: 'Appels / Présences', url: PATH_MY_SCHOOL_DASHBOARD.presence_management }
      ]
    },
    {
      title: 'Évaluations & Notes',
      url: '#',
      icon: 'calendar',
      items: [
        { title: 'Mes Évaluations', url: PATH_MY_SCHOOL_DASHBOARD.evaluation_management },
        { title: 'Saisie des notes', url: PATH_MY_SCHOOL_DASHBOARD.notes_management },
        { title: 'Historique des notes', url: PATH_MY_SCHOOL_DASHBOARD.note_history_management }
      ]
    }
  ],

  Parent: [
    { title: 'Accueil', url: PATH_PARENT_DASHBOARD.home, icon: 'dashboard' },
    { title: 'Mes Enfants', url: PATH_PARENT_DASHBOARD.children, icon: 'users' },
    { title: 'Événements', url: PATH_PARENT_DASHBOARD.events, icon: 'calendar' },
    { title: 'Mon Profil', url: PATH_PARENT_DASHBOARD.profile, icon: 'user' }
  ],

  Cashier: [
    { title: 'Gestion de Caisse', url: PATH_MY_SCHOOL_DASHBOARD.payments, icon: 'billing' }
  ],

  Accountant: [
    { title: 'Paiements & Recettes', url: PATH_MY_SCHOOL_DASHBOARD.payments, icon: 'billing' },
    { title: 'État de Scolarité', url: PATH_MY_SCHOOL_DASHBOARD.state_of_schooling, icon: 'school' }
  ],

  DisciplineManager: [
    {
      title: 'Suivi Discipline',
      url: '#',
      icon: 'school',
      items: [
        { title: 'Liste des élèves', url: PATH_MY_SCHOOL_DASHBOARD.student },
        { title: 'Contrôle des présences', url: PATH_MY_SCHOOL_DASHBOARD.presence_management },
        { title: 'État de scolarité', url: PATH_MY_SCHOOL_DASHBOARD.state_of_schooling }
      ]
    }
  ],

  ScholarshipManager: [
    { title: 'Gestion des Bourses', url: PATH_MY_SCHOOL_DASHBOARD.bourse_management, icon: 'school' }
  ],

  SupportIT: [
    {
      title: 'Support technique',
      url: '#',
      icon: 'help',
      items: [
        { title: 'Guide utilisateur', url: PATH_MY_SCHOOL_DASHBOARD.user_guide },
        { title: 'Tickets assistance', url: PATH_MY_SCHOOL_DASHBOARD.technical_assistance }
      ]
    }
  ]
};

// SuperAdmin hérite de tout
navItemsByRole.SuperAdmin = [...navItemsByRole.Admin];

export const useNavItems = (): NavItem[] => {
  const { user } = useUserStore();
  if (!user) return [];

  const finalNavItems: NavItem[] = [];
  const addedTitles = new Set<string>();

  user.roles.forEach(role => {
    const items = navItemsByRole[role] || [];
    items.forEach(item => {
      if (!addedTitles.has(item.title)) {
        finalNavItems.push(item);
        addedTitles.add(item.title);
      }
    });
  });

  return finalNavItems;
};