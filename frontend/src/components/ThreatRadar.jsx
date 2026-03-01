import React from 'react';
import {
    RadarChart,
    Radar,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
    Tooltip
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Crosshair } from 'lucide-react';

const AXIS_LABELS = {
    timing: 'Timing Regularity',
    burst: 'Burst Factor',
    duplicates: 'Duplicate Comments',
    ratio: 'Like-to-View Ratio',
    network: 'Bot Network Proximity'
};

function CustomTick({ payload, x, y, textAnchor }) {
    return (
        <text
            x={x}
            y={y}
            textAnchor={textAnchor}
            fill="#a1a1aa"
            fontSize={11}
            fontFamily="monospace"
            fontWeight={600}
        >
            {payload.value}
        </text>
    );
}

export function ThreatRadar({ threatVectors, isHighRisk }) {
    if (!threatVectors) return null;

    const radarData = Object.entries(AXIS_LABELS).map(([key, label]) => ({
        axis: label,
        value: threatVectors[key] ?? 0,
        fullMark: 100
    }));

    const fillColor = isHighRisk ? '#dc2626' : '#06b6d4';
    const strokeColor = isHighRisk ? '#f87171' : '#22d3ee';

    return (
        <Card className="bg-card/60 border-white/5 overflow-hidden">
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
                <Crosshair className="h-5 w-5 text-primary" />
                <CardTitle>Threat Vector Analysis</CardTitle>
            </CardHeader>
            <CardContent className="relative">
                {/* Glowing background pulse */}
                <div
                    className="absolute inset-0 rounded-full blur-3xl opacity-20 mx-auto my-auto"
                    style={{
                        width: '60%',
                        height: '60%',
                        top: '20%',
                        left: '20%',
                        backgroundColor: fillColor,
                        animation: 'pulse 3s ease-in-out infinite'
                    }}
                />

                <div className="h-[320px] w-full relative z-10">
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                            <PolarGrid
                                stroke="#27272a"
                                strokeDasharray="3 3"
                            />
                            <PolarAngleAxis
                                dataKey="axis"
                                tick={CustomTick}
                            />
                            <PolarRadiusAxis
                                angle={90}
                                domain={[0, 100]}
                                tick={false}
                                axisLine={false}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#121214',
                                    borderColor: '#27272a',
                                    borderRadius: '8px',
                                    fontFamily: 'monospace',
                                    fontSize: '13px'
                                }}
                                itemStyle={{ color: strokeColor }}
                                labelStyle={{ color: '#a1a1aa' }}
                                formatter={(value) => [`${value.toFixed(1)}%`, 'Threat Level']}
                            />
                            <Radar
                                name="Threat"
                                dataKey="value"
                                stroke={strokeColor}
                                fill={fillColor}
                                fillOpacity={0.25}
                                strokeWidth={2}
                                animationDuration={1500}
                                animationEasing="ease-out"
                                dot={{
                                    r: 4,
                                    fill: strokeColor,
                                    strokeWidth: 0
                                }}
                                activeDot={{
                                    r: 6,
                                    fill: strokeColor,
                                    stroke: '#fff',
                                    strokeWidth: 2
                                }}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
