'use client';

import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/display/alert";
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PATH_BLOG_DASHBOARD } from '@/src/config/paths';
import { ArrowLeft, CheckCircle, Edit, OctagonAlert, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/display/card';
import { Button, buttonVariants } from '@/src/components/ui/form-elements/button';
import { useGetUserById } from "../../hooks/use-get-user"; // Updated hook
import Link from "next/link";
import { cn } from "@/src/lib/utils";
import { Separator } from "@/src/components/ui/display/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/src/components/ui/display/table";
import { AlertModal } from "@/src/components/modal/alert-modal";
import { useDeleteUser } from "../../hooks/use-delete-user"; // Updated hook
import { formatDate } from "@/src/lib/format"; // Path to formatDate in lib

type DetailUserProps = { // Renamed type
    paramsId: string;
};

export default function DetailUserPage({ paramsId }: DetailUserProps) { // Renamed component and type
    const [showConfirmation, setShowConfirmation] = useState(false);
    const { user, errorGet } = useGetUserById(paramsId); // Updated hook usage and state variable
    const { deleteUser, error, success, isSubmitting } = useDeleteUser(); // Updated hook usage
    const router = useRouter();

    const handleDelete = async () => {
        await deleteUser(paramsId); // Updated function call
    }

    useEffect(() => {
        if (success) {
            router.push(PATH_BLOG_DASHBOARD.user_management); // Updated redirection path
            return;
        }
    }, [success, router]);

    if (errorGet) {
        return (
            <Card className='mx-auto w-full'>
                <CardHeader>
                    <CardTitle className='text-left text-2xl font-bold'>
                        Impossible de charger les informations de l'utilisateur
                    </CardTitle>
                    <Separator />
                    <Alert className="bg-destructive/10 dark:bg-destructive/20 border-destructive/50 dark:border-destructive/70">
                        <OctagonAlert className="h-4 w-4 !text-destructive" />
                        <AlertTitle>Une erreur est survenue!</AlertTitle>
                        <AlertDescription>{errorGet}</AlertDescription>
                    </Alert>
                    <Button
                        variant="outline"
                        size="default"
                        type="button"
                        onClick={() => router.back()}
                        className="w-50"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Retour
                    </Button>
                </CardHeader>
            </Card>
        );
    }

    return (
        <Card className='mx-auto w-full'>
            <CardHeader>
                <div className='flex items-start justify-between'>
                    <CardTitle className='text-left text-2xl font-bold'>
                        Informations sur l'utilisateur{" "}
                        <span className="capitalize">{user?.nom}</span> {/* Updated to user.nom */}
                    </CardTitle>
                    <Link
                        href={`${PATH_BLOG_DASHBOARD.edit_user}/${paramsId}`} // Updated href
                        className={cn(buttonVariants(), 'text-xs md:text-sm')}
                    >
                        <Edit className='mr-2 h-4 w-4' /> Modifier l'utilisateur {/* Updated text */}
                    </Link>
                </div>
            </CardHeader>

            <CardContent>
                {success && (
                    <Alert className="bg-emerald-500/10 dark:bg-emerald-600/30 border-emerald-300 dark:border-emerald-600/70 mb-6">
                        <CheckCircle className="h-4 w-4 !text-emerald-500" />
                        <AlertTitle>Opération réussie!</AlertTitle> {/* Updated text */}
                        <AlertDescription>{success}</AlertDescription>
                    </Alert>
                )}

                {error && (
                    <Alert className="bg-destructive/10 dark:bg-destructive/20 border-destructive/50 dark:border-destructive/70 mb-6">
                        <OctagonAlert className="h-4 w-4 !text-destructive" />
                        <AlertTitle>Une erreur est survenue!</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                <div className="w-full border rounded-md overflow-hidden mb-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="pl-4">Intitulés d'entité</TableHead>
                                <TableHead>Informations</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow className="odd:bg-muted/50">
                                <TableCell className="pl-4">Nom de l'utilisateur</TableCell> {/* Updated text */}
                                <TableCell className="font-medium capitalize">{user?.nom}</TableCell> {/* Updated to user.nom */}
                            </TableRow>
                            <TableRow className="odd:bg-muted/50">
                                <TableCell className="pl-4">Email</TableCell> {/* Added Email row */}
                                <TableCell className="font-medium">{user?.email}</TableCell> {/* Added Email value */}
                            </TableRow>
                            <TableRow className="odd:bg-muted/50">
                                <TableCell className="pl-4">Date d'enregistrement</TableCell>
                                <TableCell className="font-medium capitalize">
                                    {user?.addedDate
                                        ? formatDate(user?.addedDate)
                                        : "Date inconnue"}
                                </TableCell>
                            </TableRow>
                            <TableRow className="odd:bg-muted/50">
                                <TableCell className="pl-4">Date de dernière modification</TableCell>
                                <TableCell className="font-medium capitalize">
                                    {user?.modifiedDate
                                        ? formatDate(user?.modifiedDate)
                                        : "Aucune modification"}
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>

                <div className='grid grid-cols-1 gap-6 md:grid-cols-6'>
                    <Button
                        variant="outline"
                        size="default"
                        type="button"
                        onClick={() => router.back()}
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Retour
                    </Button>

                    <Button type="button" variant={"destructive"}
                        onClick={() => setShowConfirmation(true)}>
                        <Trash2 className="mr-2 h-4 w-4" />
                        Supprimer
                    </Button>
                </div>

                {/* Modal de confirmation */}
                <AlertModal
                    isOpen={showConfirmation}
                    onClose={() => setShowConfirmation(false)}
                    onConfirm={handleDelete}
                    loading={isSubmitting}
                />
            </CardContent>
        </Card>
    );
}