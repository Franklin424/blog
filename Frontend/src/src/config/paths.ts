// path.ts
function path(root: string, sublink: string) {
    return `${root}${sublink}`;
}

const ROOT_HOME = "/";
const ROOT_AUTH = "";
const ROOT_MY_SCHOOL = "/my-school";
const ROOT_PARENT = "/parent";

export const PATH_HOME = {
    root: ROOT_HOME,
};

/**
 * Chemins de navigation pour le tableau de bord "My School" (Admin).
 */
export const PATH_MY_SCHOOL_DASHBOARD = {
    home: path(ROOT_MY_SCHOOL, "/dashboard"),
    profile: path(ROOT_MY_SCHOOL, "/profile"),

    //Candidates
    candidates: path(ROOT_MY_SCHOOL, "/candidates"),
    add_candidate: path(ROOT_MY_SCHOOL, "/candidates/add"),
    edit_candidat: path(ROOT_MY_SCHOOL, "/candidates/edit"),
    details_candidat: path(ROOT_MY_SCHOOL, "/candidates/details"),
    candidates_documents: path(ROOT_MY_SCHOOL, "/candidates/documents/"),
    candidate_admission_applications: path(ROOT_MY_SCHOOL, "/candidates/admission-applications"),

    // Parents
    parents: path(ROOT_MY_SCHOOL, "/parents"),
    addParent: path(ROOT_MY_SCHOOL, "/parents/add"),
    editParent: path(ROOT_MY_SCHOOL, "/parents/edit"),
    detailsParent: path(ROOT_MY_SCHOOL, "/parents/details"),

    //<-------------------------! Ecole et Gestion !--------------------------------->

    //Admission
    admission_applications: path(ROOT_MY_SCHOOL, "/admission-applications"),
    add_admission_applications: path(ROOT_MY_SCHOOL, "/admission-applications/add"),
    edit_admission_applications: path(ROOT_MY_SCHOOL, "/admission-applications/edit"),
    detail_admission_applications: path(ROOT_MY_SCHOOL, "/admission-applications/detail"),
    pay_admission_applications: path(ROOT_MY_SCHOOL, "/admission-applications/pay"),

    //Inscription
    registration: path(ROOT_MY_SCHOOL, "/registration"),

    //Paiement
    payments: path(ROOT_MY_SCHOOL, "/payments"),
    detail_payment: path(ROOT_MY_SCHOOL, "/payments/detail"),

    // Nouvelle route dynamique pour la gestion des élèves par type
    student: path(ROOT_MY_SCHOOL, "/student"),
    edit_student: path(ROOT_MY_SCHOOL, "/student/edit"),
    detail_student: path(ROOT_MY_SCHOOL, "/student/detail"),

    //Etat de Scolarite
    state_of_schooling: path(ROOT_MY_SCHOOL, "/schoolStatus"),

    //Bourse (under schooling section)
    bourse_management: path(ROOT_MY_SCHOOL, "/bourse"),
    add_bourse: path(ROOT_MY_SCHOOL, "/bourse/add"),
    edit_bourse: path(ROOT_MY_SCHOOL, "/bourse/edit"),
    detail_bourse: path(ROOT_MY_SCHOOL, "/bourse/detail"),
    validate_bourse: path(ROOT_MY_SCHOOL, "/bourse/validate"),
    reject_bourse: path(ROOT_MY_SCHOOL, "/bourse/reject"),

    //Annee Academique
    academic_year: path(ROOT_MY_SCHOOL, "/academic-year"),
    add_academic_year: path(ROOT_MY_SCHOOL, "/academic-year/add"),
    edit_academic_year: path(ROOT_MY_SCHOOL, "/academic-year/edit"),
    detail_academic_year: path(ROOT_MY_SCHOOL, "/academic-year/detail"),

    //Documents d'Admission
    admission_documents: path(ROOT_MY_SCHOOL, "/admission-documents"),

    //Gestion des ecoles
    school_management: path(ROOT_MY_SCHOOL, "/school"),
    add_school: path(ROOT_MY_SCHOOL, "/school/add"),
    edit_school: path(ROOT_MY_SCHOOL, "/school/edit"),
    detail_school: path(ROOT_MY_SCHOOL, "/school/detail"),
    add_concours: path(ROOT_MY_SCHOOL, "/concours/add"),
    edit_concours: path(ROOT_MY_SCHOOL, "/concours/edit"),
    concours_management: path(ROOT_MY_SCHOOL, "/concours"),
    detail_concours: path(ROOT_MY_SCHOOL, "/concours/detail"),

    //Motif de Paiement
    reason_payment: path(ROOT_MY_SCHOOL, "/reason-payment"),
    add_reason_payment: path(ROOT_MY_SCHOOL, "/reason-payment/add"),
    edit_reason_payment: path(ROOT_MY_SCHOOL, "/reason-payment/edit"),
    detail_reason_payment: path(ROOT_MY_SCHOOL, "/reason-payment/detail"),

    //Gestion des Section
    section_management: path(ROOT_MY_SCHOOL, "/section"),
    add_section: path(ROOT_MY_SCHOOL, "/section/add"),
    edit_section: path(ROOT_MY_SCHOOL, "/section/edit"),
    detail_section: path(ROOT_MY_SCHOOL, "/section/detail"),
    tranche_management: path(ROOT_MY_SCHOOL, "/tranche"),
    add_tranche: path(ROOT_MY_SCHOOL, "/tranche/add"),
    edit_tranche: path(ROOT_MY_SCHOOL, "/tranche/edit"),
    detail_tranche: path(ROOT_MY_SCHOOL, "/tranche/detail"),

    //Gestion des Niveaux
    level_management: path(ROOT_MY_SCHOOL, "/level"),
    add_level: path(ROOT_MY_SCHOOL, "/level/add"),
    edit_level: path(ROOT_MY_SCHOOL, "/level/edit"),
    detail_level: path(ROOT_MY_SCHOOL, "/level/detail"),

    //Classes
    class_management: path(ROOT_MY_SCHOOL, "/class"),
    add_class: path(ROOT_MY_SCHOOL, "/class/add"),
    edit_class: path(ROOT_MY_SCHOOL, "/class/edit"),
    detail_class: path(ROOT_MY_SCHOOL, "/class/detail"),

    //Cycle
    cycle_management: path(ROOT_MY_SCHOOL, "/cycle"),
    add_cycle: path(ROOT_MY_SCHOOL, "/cycle/add"),
    edit_cycle: path(ROOT_MY_SCHOOL, "/cycle/edit"),
    detail_cycle: path(ROOT_MY_SCHOOL, "/cycle/detail"),

    //Gestion des Trimestres
    trimestre_management: path(ROOT_MY_SCHOOL, "/trimestres"),
    add_trimestre: path(ROOT_MY_SCHOOL, "/trimestres/add"),
    edit_trimestre: path(ROOT_MY_SCHOOL, "/trimestres/edit"),
    detail_trimestre: path(ROOT_MY_SCHOOL, "/trimestres/detail"),

    //Gestion des Sequences
    sequence_management: path(ROOT_MY_SCHOOL, "/sequences"),
    add_sequence: path(ROOT_MY_SCHOOL, "/sequences/add"),
    edit_sequence: path(ROOT_MY_SCHOOL, "/sequences/edit"),
    detail_sequence: path(ROOT_MY_SCHOOL, "/sequences/detail"),

    //Gestion des Groupes
    groupe_management: path(ROOT_MY_SCHOOL, "/groupes"),
    add_groupe: path(ROOT_MY_SCHOOL, "/groupes/add"),
    edit_groupe: path(ROOT_MY_SCHOOL, "/groupes/edit"),
    detail_groupe: path(ROOT_MY_SCHOOL, "/groupes/detail"),

    //Cours
    course_management: path(ROOT_MY_SCHOOL, "/cours"),
    add_course: path(ROOT_MY_SCHOOL, "/cours/add"),
    edit_course: path(ROOT_MY_SCHOOL, "/cours/edit"),
    detail_course: path(ROOT_MY_SCHOOL, "/cours/detail"),

    //Matieres
    matieres: path(ROOT_MY_SCHOOL, "/matieres"),
    add_matiere: path(ROOT_MY_SCHOOL, "/matieres/add"),
    edit_matiere: path(ROOT_MY_SCHOOL, "/matieres/edit"),
    detail_matiere: path(ROOT_MY_SCHOOL, "/matieres/detail"),

    //Enseignant
    enseignant_management: path(ROOT_MY_SCHOOL, "/enseignants"),
    add_enseignant: path(ROOT_MY_SCHOOL, "/enseignants/add"),
    edit_enseignant: path(ROOT_MY_SCHOOL, "/enseignants/edit"),
    detail_enseignant: path(ROOT_MY_SCHOOL, "/enseignants/detail"),

    //Enseignements
    enseignement_management: path(ROOT_MY_SCHOOL, "/enseignements"),
    add_enseignement: path(ROOT_MY_SCHOOL, "/enseignements/add"),
    edit_enseignement: path(ROOT_MY_SCHOOL, "/enseignements/edit"),
    detail_enseignement: path(ROOT_MY_SCHOOL, "/enseignements/detail"),

    //Presences
    presence_management: path(ROOT_MY_SCHOOL, "/presences"),
    add_presence: path(ROOT_MY_SCHOOL, "/presences/add"),
    edit_presence: path(ROOT_MY_SCHOOL, "/presences/edit"),
    detail_presence: path(ROOT_MY_SCHOOL, "/presences/detail"),

    //Seance Cours
    sceance_cours_management: path(ROOT_MY_SCHOOL, "/seance-cours"),
    add_sceance_cours: path(ROOT_MY_SCHOOL, "/seance-cours/add"),
    edit_sceance_cours: path(ROOT_MY_SCHOOL, "/seance-cours/edit"),
    detail_sceance_cours: path(ROOT_MY_SCHOOL, "/seance-cours/detail"),

    //Gestion des Types d'Evaluation
    type_eval_management: path(ROOT_MY_SCHOOL, "/type-eval"),
    add_type_eval: path(ROOT_MY_SCHOOL, "/type-eval/add"),
    edit_type_eval: path(ROOT_MY_SCHOOL, "/type-eval/edit"),
    detail_type_eval: path(ROOT_MY_SCHOOL, "/type-eval/detail"),

    //Gestion des Titres de Programme
    programme_titre_management: path(ROOT_MY_SCHOOL, "/programme-titre"),
    add_programme_titre: path(ROOT_MY_SCHOOL, "/programme-titre/add"),
    edit_programme_titre: path(ROOT_MY_SCHOOL, "/programme-titre/edit"),
    detail_programme_titre: path(ROOT_MY_SCHOOL, "/programme-titre/detail"),

    //Assistance
    user_guide: path(ROOT_MY_SCHOOL, "/user-guide"),
    technical_assistance: path(ROOT_MY_SCHOOL, "/technical-assistance"),

    //Frais
    fees_by_type: (type: string) => path(ROOT_MY_SCHOOL, `/fees/${type}`),
    add_fees_by_type: (type: string) => path(ROOT_MY_SCHOOL, `/fees/${type}/add`),
    edit_fees_by_type: (type: string, id: string) => path(ROOT_MY_SCHOOL, `/fees/${type}/edit/${id}`),
    detail_fees_by_type: (type: string, id: string) => path(ROOT_MY_SCHOOL, `/fees/${type}/detail/${id}`),

    // Évaluations & Notes
    evaluation_management: path(ROOT_MY_SCHOOL, "/evaluations"),
    add_evaluation: path(ROOT_MY_SCHOOL, "/evaluations/add"),
    edit_evaluation: path(ROOT_MY_SCHOOL, "/evaluations/edit"),
    detail_evaluation: path(ROOT_MY_SCHOOL, "/evaluations/detail"),

    // Gestion des Notes
    notes_management: path(ROOT_MY_SCHOOL, "/notes"),
    add_note: path(ROOT_MY_SCHOOL, "/notes/add"),
    edit_note: path(ROOT_MY_SCHOOL, "/notes/edit"),
    detail_note: path(ROOT_MY_SCHOOL, "/notes/detail"),

    // Gestion de l'historique des notes
    note_history_management: path(ROOT_MY_SCHOOL, "/note-history"),
    add_note_history: path(ROOT_MY_SCHOOL, "/note-history/add"),
    edit_note_history: path(ROOT_MY_SCHOOL, "/note-history/edit"),
    detail_note_history: path(ROOT_MY_SCHOOL, "/note-history/detail"),

    //<-------------------------! Logistique !--------------------------------->
    logistique: {
        salles: path(ROOT_MY_SCHOOL, "/logistique/salle"),
        salles_add: path(ROOT_MY_SCHOOL, "/logistique/salle/add"),
        salles_edit: path(ROOT_MY_SCHOOL, "/logistique/salle/edit"),
        salles_detail: path(ROOT_MY_SCHOOL, "/logistique/salle/detail"),

        categories: path(ROOT_MY_SCHOOL, "/logistique/categorie"),
        categories_add: path(ROOT_MY_SCHOOL, "/logistique/categorie/add"),
        categories_edit: path(ROOT_MY_SCHOOL, "/logistique/categorie/edit"),
        categories_detail: path(ROOT_MY_SCHOOL, "/logistique/categorie/detail"),

        actifs: path(ROOT_MY_SCHOOL, "/logistique/actif"),
        actifs_add: path(ROOT_MY_SCHOOL, "/logistique/actif/add"),
        actifs_edit: path(ROOT_MY_SCHOOL, "/logistique/actif/edit"),
        actifs_detail: path(ROOT_MY_SCHOOL, "/logistique/actif/detail"),

        articleStocks: path(ROOT_MY_SCHOOL, "/logistique/articleStock"),
        articleStocks_add: path(ROOT_MY_SCHOOL, "/logistique/articleStock/add"),
        articleStocks_edit: path(ROOT_MY_SCHOOL, "/logistique/articleStock/edit"),
        articleStocks_detail: path(ROOT_MY_SCHOOL, "/logistique/articleStock/detail"),

        mouvementStocks: path(ROOT_MY_SCHOOL, "/logistique/mouvementStock"),
        mouvementStocks_add: path(ROOT_MY_SCHOOL, "/logistique/mouvementStock/add"),
        mouvementStocks_edit: path(ROOT_MY_SCHOOL, "/logistique/mouvementStock/edit"),
        mouvementStocks_detail: path(ROOT_MY_SCHOOL, "/logistique/mouvementStock/detail"),

        reservations: path(ROOT_MY_SCHOOL, "/logistique/reservation"),
        reservations_add: path(ROOT_MY_SCHOOL, "/logistique/reservation/add"),
        reservations_edit: path(ROOT_MY_SCHOOL, "/logistique/reservation/edit"),
        reservations_detail: path(ROOT_MY_SCHOOL, "/logistique/reservation/detail"),

        ticketMaintenances: path(ROOT_MY_SCHOOL, "/logistique/ticketMaintenance"),
        ticketMaintenances_add: path(ROOT_MY_SCHOOL, "/logistique/ticketMaintenance/add"),
        ticketMaintenances_edit: path(ROOT_MY_SCHOOL, "/logistique/ticketMaintenance/edit"),
        ticketMaintenances_detail: path(ROOT_MY_SCHOOL, "/logistique/ticketMaintenance/detail"),

        tacheMaintenances: path(ROOT_MY_SCHOOL, "/logistique/tacheMaintenance"),
        tacheMaintenances_add: path(ROOT_MY_SCHOOL, "/logistique/tacheMaintenance/add"),
        tacheMaintenances_edit: path(ROOT_MY_SCHOOL, "/logistique/tacheMaintenance/edit"),
        tacheMaintenances_detail: path(ROOT_MY_SCHOOL, "/logistique/tacheMaintenance/detail"),
    },
};

/**
 * Chemins de navigation pour le tableau de bord "Parent".
 */
export const PATH_PARENT_DASHBOARD = {
    home: path(ROOT_PARENT, "/dashboard"),
    children: path(ROOT_PARENT, "/children"),
    profile: path(ROOT_PARENT, "/profile"),
    events: path(ROOT_PARENT, "/events"),
};

/**
 * Chemins de navigation pour les pages d'authentification.
 */
export const PATH_AUTH = {
    twoFactor: path(ROOT_AUTH, "/two-factor"),
    signIn: path(ROOT_AUTH, "/sign-in"),
    signInRecoveryCode: path(ROOT_AUTH, "/sign-in-recovery-code"),
    forgotPwd: path(ROOT_AUTH, "/forgot-password"),
    resetPwd: path(ROOT_AUTH, "/reset-password"),
};
