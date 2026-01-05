'use client';

import { Alert, AlertDescription, AlertTitle } from "@/src/components/ui/display/alert";
import { useRouter } from 'next/navigation';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { PATH_BLOG_DASHBOARD } from '@/src/config/paths';
import { ArrowLeft, CheckCircle, OctagonAlert } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/src/components/ui/form-elements/form';
import { Input } from '@/src/components/ui/form-elements/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/display/card';
import { Button } from '@/src/components/ui/form-elements/button';
import { UpdateUserDTO } from '../../types/user.types'; // Updated type
import { updateUserSchema } from '../../validations/user-schema'; // Updated schema
import { useGetUserById } from "../../hooks/use-get-user"; // Updated hook
import { useEditUser } from "../../hooks/use-edit-user"; // Updated hook

type EditUserProps = { // Renamed type
    paramsId: string;
};

export default function EditUserPage({ paramsId }: EditUserProps) { // Renamed component and type
    const { user } = useGetUserById(paramsId); // Updated hook usage and state variable
    const { editUser, error, success, isSubmitting } = useEditUser(); // Updated hook usage
    const router = useRouter();
    const form = useForm<UpdateUserDTO>({ // Updated generic type
        resolver: zodResolver(updateUserSchema), // Updated resolver
        defaultValues: {
            nom: "",
            email: "",
            motDePasse: ""
        },
    });

    const onSubmit: SubmitHandler<UpdateUserDTO> = async (data) => { // Updated type
        form.clearErrors();
        await editUser(data); // Updated function call
    };

    useEffect(() => {
        if (success) {
            router.push(PATH_BLOG_DASHBOARD.user_management); // TODO: Update to actual user management path
            return;
        }
    }, [success, router]);

    useEffect(() => {
        if (user) { // Updated state variable
            form.reset({
                id: paramsId,
                nom: user.nom,
                email: user.email,
                motDePasse: "" // Do not pre-fill password for security
            });
        }
    }, [user, form]); // Updated state variable

    return (
        <Card className='mx-auto w-full'>
            <CardHeader>
                <CardTitle className='text-left text-2xl font-bold'>
                    Mettre à jour un utilisateur
                </CardTitle>
            </CardHeader>

            <CardContent>
                {success && (
                    <Alert className="bg-emerald-500/10 dark:bg-emerald-600/30 border-emerald-300 dark:border-emerald-600/70 mb-6">
                        <CheckCircle className="h-4 w-4 !text-emerald-500" />
                        <AlertTitle>Mise à jour réussie!</AlertTitle>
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

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
                        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
                            <FormField
                                control={form.control}
                                name='nom'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nom de l'utilisateur <span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input placeholder="Entrez le nom de l'utilisateur" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='email'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email <span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input placeholder="Entrez l'email" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name='motDePasse'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nouveau mot de passe (optionnel)</FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="Entrez un nouveau mot de passe" {...field} value={field.value ?? ''} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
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

                            <Button
                                disabled={isSubmitting} type="submit" className="w-full">
                                {isSubmitting ? "Mise à jour en cours..." : "Mettre à jour"}
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}