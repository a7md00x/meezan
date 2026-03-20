import { Card, CardContent } from '@/components/ui/Card';

export default function ZakatMethodology() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8 pb-32">
      <div className="space-y-4 mb-10">
        <a href="/methodology" className="text-sm font-medium text-emerald-500 hover:text-emerald-400">← Back to Methodology</a>
        <h1 className="text-4xl font-display font-semibold text-gold-400">Zakat Calculation Methodology</h1>
        <p className="text-text-muted text-lg">Detailed breakdown of the rules and formulas used in the Meezan Zakat Calculator.</p>
      </div>

      <section className="space-y-4">
         <h2 className="text-2xl font-semibold text-emerald-100 border-b border-emerald-800 pb-2">The Nisab Threshold</h2>
         <p className="text-text-muted leading-relaxed">
            Zakat is only obligatory when net wealth reaches the minimum threshold known as <em>Nisab</em>, and remains above it for one lunar year (Hawl).
         </p>
         <ul className="list-disc pl-6 text-text-muted space-y-2">
            <li><strong>Gold Standard:</strong> 85 grams of pure gold. Used primarily by the Maliki, Shafi'i, and Hanbali schools.</li>
            <li><strong>Silver Standard:</strong> 595 grams of pure silver. Preferred by the Hanafi school and generally recommended by contemporary scholars as it is lower, thus benefiting the poor.</li>
         </ul>
         <p className="text-text-muted leading-relaxed mt-2">
            <strong>In Meezan:</strong> The user selects their school of thought. Hanafi selection defaults to the silver standard; others default to gold.
         </p>
      </section>

      <section className="space-y-4">
         <h2 className="text-2xl font-semibold text-emerald-100 border-b border-emerald-800 pb-2">Treatment of Jewelry</h2>
         <Card className="bg-emerald-900/30 border-emerald-800 mb-4">
             <CardContent className="p-4 text-sm text-text-muted">
                 There is a well-known difference of opinion among the four Madhahib (schools of jurisprudence) regarding Zakat on personal gold/silver jewelry primarily used for adornment.
             </CardContent>
         </Card>
         <ul className="list-disc pl-6 text-text-muted space-y-2">
            <li><strong>Hanafi School:</strong> Zakat is absolutely obligatory on all gold and silver jewelry, regardless of whether it is worn or stored.</li>
            <li><strong>Maliki, Shafi'i, & Hanbali Schools:</strong> Personal jewelry meant for permissible adornment and actual use is generally exempt from Zakat.</li>
         </ul>
         <p className="text-text-muted leading-relaxed mt-2">
            <strong>In Meezan:</strong> If the Hanafi school is selected, gold items are fully zakatable. Otherwise, they are excluded from the core "cash/savings" Zakat calculation unless intended for hoarding/business.
         </p>
      </section>

      <section className="space-y-4">
         <h2 className="text-2xl font-semibold text-emerald-100 border-b border-emerald-800 pb-2">Investments & Stocks</h2>
         <p className="text-text-muted leading-relaxed">
            The ruling on shares depends heavily on the intention of the investor, per the resolutions of the OIC Fiqh Academy and AAOIFI standards.
         </p>
         <ul className="list-disc pl-6 text-text-muted space-y-2">
            <li><strong>Trading Intent (Capital Gains):</strong> If the shares were bought to be sold later for a higher price, their entire market value is subject to Zakat (2.5%).</li>
            <li><strong>Investment Intent (Dividends/Long-term):</strong> If shares are held for their dividend yield, Zakat is not due on the market value of the shares themselves. Instead, Zakat is due on the <em>zakatable assets</em> of the company.</li>
         </ul>
         <p className="text-text-muted leading-relaxed mt-2">
            <strong>The 30% Proxy Rule:</strong> Because it is very difficult for retail investors to determine the exact zakatable assets (cash, receivables, inventory) within a company's balance sheet, many contemporary scholars (including those at the Zakat Foundation) recommend using a proxy of 30% of the market value when specific balance sheet data is unavailable.
         </p>
         <p className="text-text-muted leading-relaxed">
            <strong>In Meezan:</strong> The calculator asks for the investor's intent. If "Trading," 100% of the value is added to zakatable wealth. If "Long-term Investment," Meezan calculates 30% of the inputted value.
         </p>
      </section>

      <section className="space-y-4">
         <h2 className="text-2xl font-semibold text-emerald-100 border-b border-emerald-800 pb-2">Debts and Deductions</h2>
         <p className="text-text-muted leading-relaxed">
            Debts that are currently due and must be paid immediately or within the lunar year can be deducted from the total zakatable assets.
         </p>
         <ul className="list-disc pl-6 text-text-muted space-y-2">
            <li><strong>Short-term Debts:</strong> Credit card balances, utility bills, immediate personal loans. These are fully deductible.</li>
            <li><strong>Long-term Debts (Mortgages, Auto Loans):</strong> Only the installments due within the upcoming lunar year should be deducted, not the entire principal of the multi-year loan.</li>
         </ul>
      </section>
      
      <div className="pt-8">
           <a href="/calculator/zakat" className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-gold-500 text-emerald-950 hover:bg-gold-400 h-10 px-4 py-2 w-full sm:w-auto">
               Go to Zakat Calculator
           </a>
      </div>
    </div>
  );
}
