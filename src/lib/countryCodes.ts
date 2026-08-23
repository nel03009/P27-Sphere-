export interface CountryCode {
  code: string;
  name: string;
  dial: string;
}

export const countryCodes: CountryCode[] = [
  { code: "US", name: "United States", dial: "+1" },
  { code: "CA", name: "Canada", dial: "+1" },
  { code: "GB", name: "United Kingdom", dial: "+44" },
  { code: "AU", name: "Australia", dial: "+61" },
  { code: "DE", name: "Germany", dial: "+49" },
  { code: "FR", name: "France", dial: "+33" },
  { code: "IN", name: "India", dial: "+91" },
  { code: "JP", name: "Japan", dial: "+81" },
  { code: "MX", name: "Mexico", dial: "+52" },
  { code: "BR", name: "Brazil", dial: "+55" },
];

export function getCountryByCode(code: string): CountryCode | undefined {
  return countryCodes.find(
    (country) => country.code.toLowerCase() === code.toLowerCase(),
  );
}
