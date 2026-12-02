import { Moon, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import CoachPersona from "@/components/CoachPersona";

const Landing = () => {
    return (
        <div className="min-h-screen bg-gradient-night flex flex-col justify-center items-center">
            <div className="flex flex-col items-center justify-center pt-24 pb-12">
                <CoachPersona />

                <div className="mt-8">
                    <Link
                        to="/input"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium transition-all rounded-full bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105"
                    >
                        Start Analyzing Your Sleep
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>

            {/* Footer */}
            <footer className="mt-auto py-8 px-6 text-center w-full">
                <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm font-body">
                    <Moon className="w-4 h-4 text-primary" />
                    <span>Luna Sleep Coach</span>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
