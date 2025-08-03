import { cn } from "@/lib/utils";

type PageHeaderProps = {
    title: string;
    description?: string;
    children?: React.ReactNode;
    className?: string;
};

export function PageHeader({ title, description, children, className }: PageHeaderProps) {
    return (
        <header className={cn("bg-card/50 border-b p-6 sticky top-0 backdrop-blur-sm z-10", className)}>
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-headline font-bold text-foreground">{title}</h1>
                    {description && <p className="text-muted-foreground mt-1">{description}</p>}
                </div>
                <div className="flex items-center gap-4">
                    {children}
                </div>
            </div>
        </header>
    );
}
