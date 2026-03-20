import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(request: Request) {
   try {
    const { searchParams } = new URL(request.url);
    const forceRefresh = searchParams.get('refresh') === 'true';

    // 1. Check cache first
    if (!forceRefresh) {
      const { data: cacheData, error: cacheError } = await supabase
        .from('exchange_rates_cache')
        .select('*')
        .eq('base', 'USD')
        .order('fetched_at', { ascending: false })
        .limit(1)
        .single();

      if (!cacheError && cacheData) {
         const fetchDate = new Date(cacheData.fetched_at);
         const ageInHours = (new Date().getTime() - fetchDate.getTime()) / (1000 * 60 * 60);

         if (ageInHours < 24) {
           return NextResponse.json({
             base: 'USD',
             rates: cacheData.rates,
             fetched_at: cacheData.fetched_at,
             is_cached: true
           });
         }
      }
    }

    // 2. Fetch from API
    // Using default mock rates if API key missing (free tier exchangerate-api)
    const apiKey = process.env.EXCHANGE_RATE_API_KEY;
    let rates = { "GBP": 0.79, "SAR": 3.75, "EUR": 0.92, "AED": 3.67, "PKR": 278.50 };
    
    if (apiKey) {
       const res = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`);
       if (res.ok) {
           const data = await res.json();
           rates = data.conversion_rates;
       }
    }
    
    const fetched_at = new Date().toISOString();

    // 3. Upsert into Supabase cache
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
       const adminSupabase = require('@supabase/supabase-js').createClient(
         process.env.NEXT_PUBLIC_SUPABASE_URL,
         process.env.SUPABASE_SERVICE_ROLE_KEY
       );
       
       await adminSupabase.from('exchange_rates_cache').upsert([
          { base: 'USD', rates, fetched_at }
       ], { onConflict: 'base' });
    }

    return NextResponse.json({
       base: 'USD',
       rates,
       fetched_at,
       is_cached: false
    });

  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    return NextResponse.json({ error: 'Failed to fetch exchange rates' }, { status: 500 });
  }
}
