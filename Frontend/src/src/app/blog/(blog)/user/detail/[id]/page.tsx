import PageContainer from "@/src/components/ThemeToggle/page-container";
import FormCardSkeleton from "@/src/components/ui/utilities/form-card-skeleton";
import { Metadata } from "next";
import { Suspense } from "react";
import DetailUserPage from "@/src/features/users/components/table/user-detail"; // Added import

export const metadata: Metadata = {
  title: "SOPEC | Détails sur l'utilisateur",
};

type PageProps = { params: Promise<{ id: string }> };

export default async function DetailUser(props: PageProps) {
  const params = await props.params;

  return (
    <PageContainer scrollable>
      <div className='flex-1 space-y-4'>
        <Suspense fallback={<FormCardSkeleton />}>
          <DetailUserPage paramsId={params.id} />
        </Suspense>
      </div>
    </PageContainer>
  );
}