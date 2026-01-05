import { redirect } from "next/navigation";
import { PATH_BLOG_DASHBOARD } from "../config/paths";

export default function Home() {
    redirect(PATH_BLOG_DASHBOARD.home);
}
