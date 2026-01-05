// path.ts
function path(root: string, sublink: string) {
    return `${root}${sublink}`;
}

const ROOT_HOME = "/";
const ROOT_BLOG = "/blog";

export const PATH_HOME = {
    root: ROOT_HOME,
};

/**
 * Chemins de navigation pour le tableau de bord "My School" (Admin).
 */
export const PATH_BLOG_DASHBOARD = {
    home: path(ROOT_BLOG, "/dashboard"),

    // Utilisateurs
    user_management: path(ROOT_BLOG, "/user"),
    add_user: path(ROOT_BLOG, "/user/add"),
    edit_user: path(ROOT_BLOG, "/user/edit"),
    detail_user: path(ROOT_BLOG, "/user/detail"),
};