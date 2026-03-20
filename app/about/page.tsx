'use client';

import { useTranslation } from '@/hooks/useTranslation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-32">
      <div className="text-center space-y-4 mb-12 mt-12">
        <h1 className="text-4xl md:text-5xl font-display font-semibold text-gold-400 leading-tight">
           {t.about.title}
        </h1>
        <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
           {t.about.subtitle}
        </p>
      </div>

      <div className="grid gap-8">
        <Card islamicPattern>
            <CardHeader className="border-b border-emerald-700 bg-emerald-800/20 py-6">
                <CardTitle className="text-2xl text-emerald-100">{t.about.mission}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <p className="text-text-muted leading-relaxed text-lg">
                    {t.about.missionText}
                </p>
            </CardContent>
        </Card>

        <Card islamicPattern>
            <CardHeader className="border-b border-emerald-700 bg-emerald-800/20 py-6">
                <CardTitle className="text-2xl text-emerald-100">{t.about.methodology}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <p className="text-text-muted leading-relaxed text-lg">
                    {t.about.methodologyText}
                </p>
            </CardContent>
        </Card>

        <Card islamicPattern>
            <CardHeader className="border-b border-emerald-700 bg-emerald-800/20 py-6">
                <CardTitle className="text-2xl text-emerald-100">{t.about.openSource}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
                <p className="text-text-muted leading-relaxed text-lg">
                    {t.about.openSourceText}
                </p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
