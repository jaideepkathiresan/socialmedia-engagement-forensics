import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceArea
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Activity } from "lucide-react";
import { cn } from "../lib/utils";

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

export function EngagementTimeline({ data, bursts = [], className }) {
    if (!data || data.length === 0) return null;

    return (
        <Card className={cn("animate-slide-up", className)}>
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
                <Activity className="h-5 w-5 text-primary" />
                <div>
                    <CardTitle>Engagement Over Time</CardTitle>
                    <CardDescription>
                        Real-time scraped interaction density across engagement windows.
                    </CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={data}
                            margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                        >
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

                            {bursts.map((burst, index) => (
                                <ReferenceArea
                                    key={index}
                                    x1={burst.start}
                                    x2={burst.end}
                                    strokeOpacity={0.3}
                                    fill="#ef4444"
                                    fillOpacity={0.08}
                                />
                            ))}

                            <Line
                                name="Comments"
                                type="monotone"
                                dataKey="comments"
                                stroke="#06b6d4"
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 5, fill: "#06b6d4", stroke: "#050507", strokeWidth: 2 }}
                                animationDuration={1500}
                            />
                            <Line
                                name="Likes"
                                type="monotone"
                                dataKey="likes"
                                stroke="#3b82f6"
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 5, fill: "#3b82f6", stroke: "#050507", strokeWidth: 2 }}
                                animationDuration={1500}
                            />
                            <Line
                                name="Shares"
                                type="monotone"
                                dataKey="shares"
                                stroke="#10b981"
                                strokeWidth={2}
                                dot={false}
                                activeDot={{ r: 5, fill: "#10b981", stroke: "#050507", strokeWidth: 2 }}
                                animationDuration={1500}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
