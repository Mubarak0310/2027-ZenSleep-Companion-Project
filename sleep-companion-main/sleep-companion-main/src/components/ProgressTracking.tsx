import { Award, Target, Zap, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const ProgressTracking = () => {
    return (
        <section className="py-20 px-6">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">
                        Long-Term <span className="text-gradient-warm">Consistency</span>
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto font-body">
                        Stay on track. Rewarding you for aligning your habits with your biology over time.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {/* Consistency Score Card */}
                    <Card className="bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl col-span-1 md:col-span-1">
                        <CardHeader className="text-center pb-2">
                            <Award className="h-10 w-10 text-primary mx-auto mb-2" />
                            <CardTitle className="text-xl">Consistency Score</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center">
                            <div className="text-6xl font-display font-bold text-gradient-warm mb-2">92</div>
                            <p className="text-sm text-muted-foreground mb-6">Top 5% of users this month</p>

                            <div className="space-y-2 text-left">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Current Streak</span>
                                    <span className="text-primary font-bold flex items-center gap-1"><Zap className="w-3 h-3" /> 14 Days</span>
                                </div>
                                <Progress value={80} className="h-2 bg-secondary" />
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Best Streak</span>
                                    <span>21 Days</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Habit Milestones */}
                    <Card className="bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl col-span-1 md:col-span-2">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Target className="h-5 w-5 text-accent" />
                                <CardTitle>Habit Milestones</CardTitle>
                            </div>
                            <CardDescription>Your progression in mastering key sleep behaviors.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="font-medium">Morning Sunlight Exposure</span>
                                        <span className="text-muted-foreground text-xs">Level 4 Master</span>
                                    </div>
                                    <Progress value={90} className="h-2 bg-secondary" />
                                    <p className="text-xs text-muted-foreground mt-2">27/30 days completed this month. Almost at legend tier.</p>
                                </div>

                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="font-medium">Caffeine Cut-off (2 PM)</span>
                                        <span className="text-muted-foreground text-xs">Level 2 Novice</span>
                                    </div>
                                    <Progress value={45} className="h-2 bg-secondary" />
                                    <p className="text-xs text-muted-foreground mt-2">14/30 days completed. Afternoon crash cravings are tough, keep fighting!</p>
                                </div>

                                <div>
                                    <div className="flex justify-between text-sm mb-2">
                                        <span className="font-medium">Device Down (1HR Pre-Bed)</span>
                                        <span className="text-muted-foreground text-xs flex items-center gap-1 text-green-400">
                                            <ShieldCheck className="w-3 h-3" /> Shield Secured
                                        </span>
                                    </div>
                                    <Progress value={100} className="h-2 bg-secondary" />
                                    <p className="text-xs text-muted-foreground mt-2">30/30 days. Perfect month. Melatonin production is thanking you.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default ProgressTracking;
