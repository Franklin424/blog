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
import { CreateUserDTO } from '../../types/user.types'; // Updated type
import { useAddUser } from '../../hooks/use-add-user'; // Updated hook
import { createUserSchema } from '../../validations/user-schema'; // Updated schema

export default function AddUserPage() { // Renamed component
    const { addUser, error, success, isSubmitting } = useAddUser(); // Updated hook usage
    const router = useRouter();
    const form = useForm<CreateUserDTO>({ // Updated generic type
        resolver: zodResolver(createUserSchema), // Updated resolver
        defaultValues: {
            nom: "",
            email: "",
            motDePasse: ""
        },
    });

    const onSubmit: SubmitHandler<CreateUserDTO> = async (data) => { // Updated type
        form.clearErrors();
        await addUser(data); // Updated function call
    };

    useEffect(() => {
        if (success) {
            // Assuming there will be a user management path
            router.push(PATH_BLOG_DASHBOARD.user_management || '/dashboard/users'); // TODO: Update to actual user management path
            return;
        }
    }, [success, router]);

    return (
        <Card className='mx-auto w-full'>
            <CardHeader>
                <CardTitle className='text-left text-2xl font-bold'>
                    Ajout d'un nouvel utilisateur
                </CardTitle>
            </CardHeader>

            <CardContent>
                {success && (
                    <Alert className="bg-emerald-500/10 dark:bg-emerald-600/30 border-emerald-300 dark:border-emerald-600/70 mb-6">
                        <CheckCircle className="h-4 w-4 !text-emerald-500" />
                        <AlertTitle>Enregistrement réussi!</AlertTitle>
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
                                        <FormLabel>Mot de passe <span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input type="password" placeholder="Entrez le mot de passe" {...field} />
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
                                {isSubmitting ? "Enregistrement en cours..." : "Enregistrer"}
                            </Button>
                        </div>

                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}