'use client';

import { useTranslation } from '@/hooks/useTranslation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { AlertTriangle, Scale, Activity, ShieldAlert } from 'lucide-react';

export default function DisclaimerPage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-32">
      <div className="text-center space-y-4 mb-12 mt-12">
        <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-error/10 text-error">
                <AlertTriangle className="w-10 h-10" />
            </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-semibold text-error leading-tight">
           {t.disclaimer.title}
        </h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
           {t.disclaimer.subtitle}
        </p>
      </div>

      <div className="grid gap-8">
        <Card className="border-error/30 shadow-[0_0_15px_rgba(239,68,68,0.05)]">
            <CardHeader className="border-b border-error/20 bg-error/5 py-6 flex flex-row items-center gap-4">
                <Scale className="w-6 h-6 text-error" />
                <CardTitle className="text-2xl text-error">{t.disclaimer.notFatwaTitle}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <p className="text-text-muted leading-relaxed text-lg">
                    {t.disclaimer.notFatwaText}
                </p>
            </CardContent>
        </Card>

        <Card islamicPattern>
            <CardHeader className="border-b border-emerald-700 bg-emerald-800/20 py-6 flex flex-row items-center gap-4">
                <ShieldAlert className="w-6 h-6 text-emerald-400" />
                <CardTitle className="text-2xl text-emerald-100">{t.disclaimer.consultScholar}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <p className="text-text-muted leading-relaxed text-lg">
                    {t.disclaimer.consultScholarText}
                </p>
            </CardContent>
        </Card>

        <Card islamicPattern>
            <CardHeader className="border-b border-emerald-700 bg-emerald-800/20 py-6 flex flex-row items-center gap-4">
                <Activity className="w-6 h-6 text-emerald-400" />
                <CardTitle className="text-2xl text-emerald-100">{t.disclaimer.accuracy}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <p className="text-text-muted leading-relaxed text-lg">
                    {t.disclaimer.accuracyText}
                </p>
            </CardContent>
        </Card>

        <Card islamicPattern>
            <CardHeader className="border-b border-emerald-700 bg-emerald-800/20 py-6">
                <CardTitle className="text-2xl text-emerald-100">{t.disclaimer.liability}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <p className="text-text-muted leading-relaxed text-lg">
                    {t.disclaimer.liabilityText}
                </p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
