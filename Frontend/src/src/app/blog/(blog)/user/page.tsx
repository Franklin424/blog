import UserListPage from "@/src/features/users/components/table/user-list-page";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blog | Liste des utilisateurs",
};

export default function UserList() {
    return <UserListPage />;
}