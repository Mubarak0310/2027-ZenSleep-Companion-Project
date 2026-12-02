import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Activity, Thermometer, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DataInput() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        sleepDuration: 7,
        hrv: 55,
        temperature: 36.5,
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate navigation with query parameters for the chatbot to read
        navigate(`/results?sleep=${formData.sleepDuration}&hrv=${formData.hrv}&temp=${formData.temperature}`);
    };

    return (
        <div className="min-h-screen bg-gradient-night flex flex-col pt-16 px-6 relative">
            <div className="max-w-xl mx-auto w-full z-10 sticky top-4">
                <label className="text-white font-serif mb-4 block text-center text-3xl font-display">Sync Bio-Data</label>
                <Card className="bg-card/50 backdrop-blur-md border-white/10 shadow-2xl p-6">
                    <CardHeader className="text-center pb-8 border-b border-border/50">
                        <CardTitle className="text-2xl">Manual Log</CardTitle>
                        <CardDescription>We'll analyze this data for your sleep prediction.</CardDescription>
                    </CardHeader>

                    <CardContent className="pt-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm text-muted-foreground flex items-center gap-2">
                                    <Heart className="w-4 h-4 text-primary" /> Average Sleep Duration (hrs)
                                </label>
                                <input
                                    type="number"
                                    step="0.5"
                                    name="sleepDuration"
                                    value={formData.sleepDuration}
                                    onChange={handleInputChange}
                                    className="w-full bg-background border border-border rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-muted-foreground flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-primary" /> Overnight HRV (ms)
                                </label>
                                <input
                                    type="number"
                                    name="hrv"
                                    value={formData.hrv}
                                    onChange={handleInputChange}
                                    className="w-full bg-background border border-border rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-muted-foreground flex items-center gap-2">
                                    <Thermometer className="w-4 h-4 text-primary" /> Basal Body Temp (°C)
                                </label>
                                <input
                                    type="number"
                                    step="0.1"
                                    name="temperature"
                                    value={formData.temperature}
                                    onChange={handleInputChange}
                                    className="w-full bg-background border border-border rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-mono"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 mt-8 flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all group"
                            >
                                Analyze Wearable Data
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </CardContent>
                </Card>
            </div>

            <div className="fixed inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>
    );
}
