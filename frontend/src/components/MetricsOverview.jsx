import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { BarChart3 } from "lucide-react";

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-[#0a0a0c]/95 border border-[#1e1e22] p-3.5 rounded-xl shadow-2xl backdrop-blur-xl">
                <p className="text-muted-foreground text-[10px] mb-1.5 font-mono uppercase tracking-wider">{label}</p>
                {payload.map((entry, i) => (
                    <p key={i} className="font-semibold text-sm" style={{ color: entry.color }}>
                        {entry.name}: <span className="font-mono tabular-nums">{entry.value.toLocaleString()}</span>
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

export function MetricsOverview({ data }) {
    if (!data || data.length === 0) return null;

    return (
        <Card className="flex-grow bg-card/60">
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                <div>
                    <CardTitle>Velocity Breakdown</CardTitle>
                    <CardDescription>
                        Real-time metrics distributed across engagement channels.
                    </CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-[260px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                        >
                            <defs>
                                <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorComments" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorShares" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1e" vertical={false} />
                            <XAxis
                                dataKey="time"
                                stroke="#52525b"
                                fontSize={10}
                                tickLine={false}
                                axisLine={false}
                                fontFamily="JetBrains Mono, monospace"
                            />
                            <YAxis
                                stroke="#52525b"
                                fontSize={10}
                                tickLine={false}
                                axisLine={false}
                                tickFormatter={(val) => val.toLocaleString()}
                                fontFamily="JetBrains Mono, monospace"
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                name="Likes"
                                type="monotone"
                                dataKey="likes"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#colorLikes)"
                                animationDuration={1500}
                            />
                            <Area
                                name="Comments"
                                type="monotone"
                                dataKey="comments"
                                stroke="#06b6d4"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#colorComments)"
                                animationDuration={1500}
                            />
                            <Area
                                name="Shares"
                                type="monotone"
                                dataKey="shares"
                                stroke="#10b981"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#colorShares)"
                                animationDuration={1500}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
