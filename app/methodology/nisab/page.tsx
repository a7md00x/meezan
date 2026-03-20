import { Card, CardContent } from '@/components/ui/Card';

export default function NisabMethodology() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8 pb-32">
      <div className="space-y-4 mb-10">
        <a href="/methodology" className="text-sm font-medium text-emerald-500 hover:text-emerald-400">← Back to Methodology</a>
        <h1 className="text-4xl font-display font-semibold text-gold-400">Nisab Threshold Details</h1>
        <p className="text-text-muted text-lg">Understanding the minimum wealth requirements for Zakat obligation.</p>
      </div>

      <section className="space-y-4">
         <h2 className="text-2xl font-semibold text-emerald-100 border-b border-emerald-800 pb-2">What is Nisab?</h2>
         <p className="text-text-muted leading-relaxed">
            The Nisab is the minimum amount of wealth a Muslim must own before they are eligible to pay Zakat. Prophet Muhammad (ﷺ) established the Nisab values to ensure that Zakat is only taken from those who have surplus wealth and given to those in need.
         </p>
         <Card className="bg-emerald-900/30 border-emerald-800 my-4">
             <CardContent className="p-4 text-sm text-text-muted italic">
                 "No charity is to be given except from surplus wealth." — Sahih Bukhari
             </CardContent>
         </Card>
      </section>

      <section className="space-y-4">
         <h2 className="text-2xl font-semibold text-emerald-100 border-b border-emerald-800 pb-2">The Two Standards</h2>
         <p className="text-text-muted leading-relaxed">
            During the time of the Prophet (ﷺ), gold and silver served as the standard currencies (Dinars and Dirhams). Their values were roughly par on a 1:10 ratio (1 Dinar = 10 Dirhams).
         </p>
         <ul className="list-disc pl-6 text-text-muted space-y-4">
            <li>
                <strong className="text-gold-400 block mb-1">The Gold Standard (20 Dinars)</strong> 
                The modern equivalent of 20 Dinars is precisely <strong>85 grams of pure (24k) gold</strong>. This standard is currently favored by many scholars in the Maliki, Shafi'i, and Hanbali schools when calculating Zakat on cash and modern fiat currency, as it more closely aligns with the purchasing power of the original Nisab.
            </li>
            <li>
                <strong className="text-silver-400 block mb-1">The Silver Standard (200 Dirhams)</strong> 
                The modern equivalent of 200 Dirhams is precisely <strong>595 grams of pure silver</strong>. Over the centuries, the value of silver has plummeted relative to gold. This standard is strictly adhered to by the Hanafi school.
            </li>
         </ul>
      </section>

      <section className="space-y-4">
         <h2 className="text-2xl font-semibold text-emerald-100 border-b border-emerald-800 pb-2">Which Standard to Choose?</h2>
         <p className="text-text-muted leading-relaxed">
            Because of the historical divergence in the prices of gold and silver, using the silver standard today results in a much lower Nisab threshold (e.g., ~$400 USD vs ~$6,000 USD).
         </p>
         <p className="text-text-muted leading-relaxed">
            Contemporary bodies like the fatwa committees of various Islamic centers globally often recommend using the <strong>Silver Standard</strong>. Their reasoning is based on caution in matters of worship: a lower threshold means more people will pay Zakat, thereby benefiting the poor, which is the ultimate objective (Maqasid) of the injunction.
         </p>
         <p className="text-text-muted leading-relaxed">
            However, others argue that $400 USD is not a true measure of "surplus wealth" in modern economies, and thus the Gold Standard (approx. $6,000 USD) should be used to exempt those who are struggling themselves.
         </p>
         <Card className="border-gold-500/30 my-4">
             <CardContent className="p-4 text-sm text-text-muted">
                 <strong>In Meezan:</strong> We display both live thresholds. Within the Zakat Calculator tool, the user's selected school of thought dictates which threshold serves as the baseline variable for their calculation.
             </CardContent>
         </Card>
      </section>
      
      <div className="pt-8">
           <a href="/calculator/nisab" className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-gold-500 text-emerald-950 hover:bg-gold-400 h-10 px-4 py-2 w-full sm:w-auto">
               View Live Nisab Rates
           </a>
      </div>
    </div>
  );
}
