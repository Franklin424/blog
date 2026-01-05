import PageContainer from "@/src/components/ThemeToggle/page-container";
import FormCardSkeleton from "@/src/components/ui/utilities/form-card-skeleton";
import EditUserPage from "@/src/features/users/components/form/edit-user";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Blog | Mettre à jour un utilisateur",
};

type PageProps = { params: Promise<{ id: string }> };

export default async function EditUser(props: PageProps) {
  const params = await props.params;

  return (
    <PageContainer scrollable>
      <div className='flex-1 space-y-4'>
        <Suspense fallback={<FormCardSkeleton />}>
          <EditUserPage paramsId={params.id} />
        </Suspense>
      </div>
    </PageContainer>
  );
}