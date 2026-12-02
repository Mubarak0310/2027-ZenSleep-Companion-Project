import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from "recharts";
import { CalendarDays, TrendingUp } from "lucide-react";

const weeklySleepData = [
    { day: "Mon", deep: 1.5, light: 4.5, rem: 1.5, target: 8 },
    { day: "Tue", deep: 1.2, light: 5.0, rem: 1.0, target: 8 },
    { day: "Wed", deep: 1.8, light: 4.2, rem: 1.6, target: 8 },
    { day: "Thu", deep: 2.0, light: 4.0, rem: 1.5, target: 8 },
    { day: "Fri", deep: 1.5, light: 3.5, rem: 1.0, target: 8 },
    { day: "Sat", deep: 2.2, light: 5.0, rem: 2.0, target: 8 },
    { day: "Sun", deep: 2.0, light: 5.5, rem: 1.8, target: 8 },
];

const SleepTrends = () => {
    return (
        <section className="py-20 px-6 bg-secondary/10">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">
                        Sleep <span className="text-gradient-warm">Trends</span>
                    </h2>
                    <p className="text-muted-foreground max-w-xl mx-auto font-body">
                        Visualize your sleep architecture over time. Track deep sleep, REM, and alignment with your goals.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Weekly Architecture Chart */}
                    <Card className="md:col-span-2 bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl card-glow-lavender">
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <CalendarDays className="h-5 w-5 text-accent" />
                                    <CardTitle>Sleep Architecture (7 Days)</CardTitle>
                                </div>
                            </div>
                            <CardDescription>Breakdown of Deep, Light, and REM stages</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[350px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={weeklySleepData} margin={{ top: 20, right: 30, left: -20, bottom: 5 }}>
                                        <XAxis dataKey="day" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} ticks={[0, 2, 4, 6, 8, 10]} />
                                        <Tooltip
                                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                            contentStyle={{ backgroundColor: "hsl(230 30% 12%)", borderColor: "hsl(230 20% 20%)", color: "#fff" }}
                                        />
                                        <Legend wrapperStyle={{ paddingTop: "20px" }} />
                                        <ReferenceLine y={8} stroke="hsl(38 90% 60%)" strokeDasharray="3 3" />
                                        <Bar dataKey="deep" stackId="a" fill="hsl(265 40% 45%)" name="Deep Sleep" radius={[0, 0, 4, 4]} />
                                        <Bar dataKey="rem" stackId="a" fill="hsl(285 50% 65%)" name="REM" />
                                        <Bar dataKey="light" stackId="a" fill="hsl(230 15% 55%)" name="Light Sleep" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Trend Highlights */}
                    <Card className="bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <TrendingUp className="h-5 w-5 text-green-400" />
                                <CardTitle>Weekly Insights</CardTitle>
                            </div>
                            <CardDescription>Key takeaways from this week's data</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-4 p-3 rounded-lg bg-background/50 text-sm">
                                    <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5" />
                                    <div>
                                        <span className="font-semibold block mb-1">Deep Sleep Target Hit</span>
                                        <span className="text-muted-foreground leading-relaxed text-xs">Averaged 1.8h, which is high above the baseline. Keep the cool room temps!</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4 p-3 rounded-lg bg-background/50 text-sm">
                                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5" />
                                    <div>
                                        <span className="font-semibold block mb-1">Friday Night Debt</span>
                                        <span className="text-muted-foreground leading-relaxed text-xs">Total duration was short. We recommend a 20-min nap today at 2 PM.</span>
                                    </div>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default SleepTrends;
