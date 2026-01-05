import PageContainer from "@/src/components/ThemeToggle/page-container";
import FormCardSkeleton from "@/src/components/ui/utilities/form-card-skeleton";
import AddUserPage from "@/src/features/users/components/form/add-user";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
    title: "SOPEC | Enregistrer un utilisateur",
};

export default function AddUser() {
    return (
        <PageContainer scrollable>
            <div className='flex-1 space-y-4'>
                <Suspense fallback={<FormCardSkeleton />}>
                    <AddUserPage />
                </Suspense>
            </div>
        </PageContainer>
    );
}