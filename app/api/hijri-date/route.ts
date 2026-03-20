import { NextResponse } from 'next/server';

export async function GET() {
  const today = new Date();
  const dateString = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
  
  try {
    const res = await fetch(`https://api.aladhan.com/v1/gToH/${dateString}`, {
      next: { revalidate: 86400 } // Cache for 24 hours
    });
    
    if (!res.ok) {
        throw new Error('Failed to fetch Hijri date');
    }
    
    const data = await res.json();
    const hijri = data.data.hijri;
    
    return NextResponse.json({
      hijri_year: hijri.year,
      hijri_month: hijri.month.en,
      hijri_day: hijri.day,
      hijri_date_formatted: `${hijri.day} ${hijri.month.en} ${hijri.year}`,
    });
  } catch (error) {
    console.error('Error fetching Hijri Date:', error);
    return NextResponse.json({ error: 'Failed to fetch Hijri date' }, { status: 500 });
  }
}
