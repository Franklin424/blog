import { Card, CardHeader, CardDescription, CardTitle, CardFooter } from '@/src/components/ui/display/card';

interface DashboardCardProps {
    title: string;
    value: string;
    footerMessage1: string;
    footerMessage2: string;
}

export default function DashboardCard({
    title,
    value,
    footerMessage1,
    footerMessage2
}: DashboardCardProps) {

    return (
        <Card className='@container/card data-[slot=card]:from-primary/5 data-[slot=card]:to-card dark:data-[slot=card]:bg-card data-[slot=card]:bg-gradient-to-t data-[slot=card]:shadow-xs'>
            <CardHeader>
                <CardDescription>{title}</CardDescription>
                <CardTitle className='text-2xl font-semibold tabular-nums @[250px]/card:text-3xl'>
                    {value}
                </CardTitle>
            </CardHeader>
            <CardFooter className='flex-col items-start gap-1.5 text-sm'>
                <div className='line-clamp-1 flex gap-2 font-medium'>
                    {footerMessage1}
                </div>
                <div className='text-muted-foreground'>
                    {footerMessage2}
                </div>
            </CardFooter>
        </Card>
    );
}