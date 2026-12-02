import { useState, useEffect } from "react";
import { Moon, Clock, Brain, Sunrise, Sunset } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, ReferenceArea, ReferenceLine } from "recharts";

const circadianData = [
    { time: "00:00", value: -100 },
    { time: "03:00", value: -120 },
    { time: "06:00", value: -50 },
    { time: "09:00", value: 30 },
    { time: "12:00", value: 100 },
    { time: "15:00", value: 80 },
    { time: "18:00", value: 40 },
    { time: "21:00", value: -30 },
    { time: "23:59", value: -90 },
];

const CircadianRhythm = () => {
    const [prediction, setPrediction] = useState(false);

    useEffect(() => {
        // Simulate ML prediction loading
        const timer = setTimeout(() => setPrediction(true), 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="py-20 px-6">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">
                        <span className="text-gradient-warm">Circadian Rhythm</span> Detection
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto font-body">
                        Understanding your internal master clock and predicting your optimal sleep window using machine learning algorithms.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Rhythm Visualization */}
                    <Card className="md:col-span-2 bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl card-glow-amber">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <SunIcon />
                                    <CardTitle>Your Daily Energy Curve</CardTitle>
                                </div>
                            </div>
                            <CardDescription>Visualizing your core body temperature and alertness levels over 24h</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={circadianData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                        <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} hide={true} />
                                        <ReferenceArea x1="21:00" x2="23:59" fill="hsl(265 40% 45%)" fillOpacity={0.15} />
                                        <ReferenceArea x1="00:00" x2="06:00" fill="hsl(265 40% 45%)" fillOpacity={0.15} />
                                        <ReferenceLine x="22:30" stroke="hsl(38 90% 60%)" strokeDasharray="3 3">
                                            {/* Label would go here in actual Recharts implementation */}
                                        </ReferenceLine>
                                        <Line type="monotone" dataKey="value" stroke="hsl(38 90% 60%)" strokeWidth={3} dot={false} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Sleep Window Predictor */}
                    <Card className="bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Brain className="h-5 w-5 text-accent" />
                                <CardTitle>ML Sleep Target</CardTitle>
                            </div>
                            <CardDescription>Predicting your optimal sleep window based on 14 days of history.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {prediction ? (
                                <div className="space-y-4">
                                    <div className="pt-4 pb-2 text-center border border-white/10 rounded-xl bg-background/50">
                                        <div className="text-4xl font-display font-medium text-gradient-warm animate-in fade-in zoom-in duration-500">
                                            10:20 PM
                                        </div>
                                        <span className="text-xs text-muted-foreground uppercase tracking-wider">Optimal Bedtime</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm px-2 mt-4 text-muted-foreground font-medium">
                                        <span className="flex items-center gap-1"><Moon className="w-4 h-4" /> 10:20 PM</span>
                                        <div className="h-px bg-white/20 flex-1 mx-4"></div>
                                        <span className="flex items-center gap-1">06:45 AM <Sunrise className="w-4 h-4 text-primary" /></span>
                                    </div>
                                    <p className="text-xs text-muted-foreground text-center mt-2 leading-relaxed">Early workout today depleted energy stores faster. Sleep window shifted 25m earlier.</p>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center p-8 space-y-4 h-[180px]">
                                    <div className="w-8 h-8 rounded-full border-t-2 border-r-2 border-primary animate-spin" />
                                    <span className="text-xs text-muted-foreground">Running model inference...</span>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Real-time Recommendations */}
                    <Card className="bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Clock className="h-5 w-5 text-green-400" />
                                <CardTitle>Current Phase</CardTitle>
                            </div>
                            <CardDescription>What you should be doing right now</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex flex-col space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">Evening Wind-down (Nearing)</span>
                                        <span className="text-xs bg-green-500/10 text-green-400 px-2 py-0.5 rounded-full border border-green-500/20">Active</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                                        Melatonin onset predicted in 90 minutes. Begin dimming overhead lights and disconnect from blue-light emitting devices to align with your natural circadian dip.
                                    </p>
                                </div>
                                <div className="grid grid-cols-2 gap-2 mt-2">
                                    <div className="bg-background max-w-full rounded-md p-2 text-center border-l-2 border-l-primary flex flex-col justify-center items-center">
                                        <Sunset className="w-4 h-4 text-primary mb-1" />
                                        <span className="text-[10px] uppercase block tracking-wider font-semibold text-muted-foreground">Dim Lights</span>
                                    </div>
                                    <div className="bg-background max-w-full rounded-md p-2 text-center border-l-2 border-l-accent flex flex-col justify-center items-center">
                                        <Moon className="w-4 h-4 text-accent mb-1" />
                                        <span className="text-[10px] uppercase block tracking-wider font-semibold text-muted-foreground">Cool Temp</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
};

const SunIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary h-5 w-5">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
)

export default CircadianRhythm;
