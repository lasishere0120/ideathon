import "./student.css";

export default function StudentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="student-theme min-h-screen bg-background text-text-primary selection:bg-accent-blue/30 selection:text-white font-sans antialiased overflow-x-hidden">
            {children}
        </div>
    );
}
