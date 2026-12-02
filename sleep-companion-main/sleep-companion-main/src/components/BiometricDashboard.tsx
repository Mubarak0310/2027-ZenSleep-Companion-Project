import { Activity, Thermometer, Sun, Watch, Heart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const hrvData = [
  { time: "10 PM", hrv: 45 },
  { time: "12 AM", hrv: 52 },
  { time: "2 AM", hrv: 68 },
  { time: "4 AM", hrv: 74 },
  { time: "6 AM", hrv: 61 },
  { time: "8 AM", hrv: 55 },
];

const BiometricDashboard = () => {
  return (
    <section className="py-20 px-6 bg-secondary/20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4">
            Live <span className="text-gradient-warm">Biometrics</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-body">
            Seamless integration with your wearable. Monitoring HRV, skin temperature, and light exposure in real-time.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Wearable Status */}
          <Card className="bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl card-glow-lavender">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Device Status</CardTitle>
              <Watch className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Connected</div>
              <p className="text-xs text-muted-foreground">Oura Ring Gen 3 • 84% Battery</p>
              <div className="mt-4 flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-muted-foreground">Syncing live data</span>
              </div>
            </CardContent>
          </Card>

          {/* Skin Temperature */}
          <Card className="bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Skin Temp Variation</CardTitle>
              <Thermometer className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">-0.3°C</div>
              <p className="text-xs text-muted-foreground text-green-400">Optimal for sleep onset</p>
              <div className="mt-4 h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[30%]" />
              </div>
            </CardContent>
          </Card>

          {/* Light Exposure */}
          <Card className="bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Light Exposure</CardTitle>
              <Sun className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12 Lux</div>
              <p className="text-xs text-muted-foreground text-amber-400">Dimmed environment detected</p>
              <div className="mt-4 flex items-center gap-2">
                 <span className="text-xs text-muted-foreground">Melatonin production optimal</span>
              </div>
            </CardContent>
          </Card>

          {/* HRV Chart */}
          <Card className="md:col-span-2 lg:col-span-3 bg-card/50 backdrop-blur-sm border-white/5 shadow-2xl mt-4">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                <CardTitle>Heart Rate Variability (HRV)</CardTitle>
              </div>
              <CardDescription>Overnight parasympathetic nervous system activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hrvData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorHrv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(38 90% 60%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(38 90% 60%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}ms`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "hsl(230 30% 12%)", borderColor: "hsl(230 20% 20%)", color: "#fff" }}
                      itemStyle={{ color: "hsl(38 90% 60%)" }}
                    />
                    <Area type="monotone" dataKey="hrv" stroke="hsl(38 90% 60%)" fillOpacity={1} fill="url(#colorHrv)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BiometricDashboard;
