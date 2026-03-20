import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

export default function MethodologyIndex() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
      <div className="text-center space-y-4">
        <h3 className="text-sm font-arabic font-medium opacity-60 text-gold-500">منهجيتنا</h3>
        <h1 className="text-4xl md:text-5xl font-display font-semibold text-gold-400">Our Methodology</h1>
        <p className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
          Meezan's calculators are built on primary scholarly sources and institutional standards. 
          This page documents the exact formulas, scholarly references, and areas of juristic disagreement 
          used in each calculator.
        </p>
      </div>

      <Card className="bg-emerald-900 border-gold-500/30">
        <CardContent className="p-6 text-sm text-text-muted leading-relaxed">
           <strong className="text-gold-400">Disclaimer:</strong> Meezan is an estimation and educational tool. Results are not a fatwa (religious ruling). Individual circumstances vary and scholarly opinions differ on specific asset categories. We strongly recommend consulting a qualified Islamic scholar or your local Zakat authority for personal rulings.
        </CardContent>
      </Card>

      <div className="space-y-6">
          <h2 className="text-2xl font-display font-semibold text-emerald-100">Core Source Documents</h2>
          <div className="overflow-x-auto rounded-lg border border-emerald-700">
            <table className="w-full text-sm text-left text-text-muted">
                <thead className="text-xs text-text uppercase bg-emerald-800/80 border-b border-emerald-700">
                    <tr>
                        <th className="px-6 py-3">Standard</th>
                        <th className="px-6 py-3">Authority</th>
                        <th className="px-6 py-3">Relevance</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-emerald-800">
                    <tr className="bg-surface">
                        <td className="px-6 py-4 font-medium text-emerald-100">Shariah Standard No. 35 — Zakah</td>
                        <td className="px-6 py-4">AAOIFI</td>
                        <td className="px-6 py-4">Zakat on contemporary financial assets</td>
                    </tr>
                    <tr className="bg-surface">
                        <td className="px-6 py-4 font-medium text-emerald-100">Shariah Standard No. 9 — Ijarah</td>
                        <td className="px-6 py-4">AAOIFI</td>
                        <td className="px-6 py-4">Ijara calculator structure</td>
                    </tr>
                    <tr className="bg-surface">
                        <td className="px-6 py-4 font-medium text-emerald-100">Shariah Standard No. 8 — Murabahah</td>
                        <td className="px-6 py-4">AAOIFI</td>
                        <td className="px-6 py-4">Murabaha calculator structure</td>
                    </tr>
                    <tr className="bg-surface">
                        <td className="px-6 py-4 font-medium text-emerald-100">Fiqh al-Zakah (2 vols.)</td>
                        <td className="px-6 py-4">Sheikh Yusuf al-Qaradawi</td>
                        <td className="px-6 py-4">Zakat on stocks, business assets, modern wealth</td>
                    </tr>
                </tbody>
            </table>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <Link href="/methodology/zakat">
            <Card className="hover:border-gold-500/50 transition-colors cursor-pointer h-full">
                <CardHeader>
                    <CardTitle className="text-xl">Zakat Methodology & Formulas →</CardTitle>
                </CardHeader>
                <CardContent className="text-text-muted text-sm">
                    Detailed breakdown of the gold vs silver Nisab standard, school of thought exemptions (jewelry), and the 30% rule for long-term investments.
                </CardContent>
            </Card>
          </Link>
          
          <Link href="/calculator/zakat">
            <Card className="bg-emerald-800 hover:bg-emerald-700 transition-colors cursor-pointer h-full border-dashed border-emerald-600 flex items-center justify-center p-6 text-center">
                 <span className="text-gold-400 font-medium">Open Zakat Calculator</span>
            </Card>
          </Link>
      </div>

    </div>
  );
}
