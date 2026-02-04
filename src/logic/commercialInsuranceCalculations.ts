export interface CommercialInsuranceInput {
    vehicleType: 'car' | 'van' | 'box_truck' | 'semi';
    businessUseIntensity: 'light' | 'moderate' | 'heavy';
    coverageLevel: 'basic' | 'standard' | 'comprehensive';
    driverCount: 'solo' | 'small' | 'fleet';
    regionCostTier: 'low' | 'moderate' | 'high';
}

export interface CommercialInsuranceResult {
    totalCostLow: number;
    totalCostHigh: number;
    baseCoverageLow: number;
    baseCoverageHigh: number;
    riskSurchargeLow: number;
    riskSurchargeHigh: number;
    avgTotalCost: number;
}

export function calculateCommercialInsurance(input: CommercialInsuranceInput): CommercialInsuranceResult {
    const vehicleBasePremiums = {
        car: { low: 1200, high: 2400 },
        van: { low: 2000, high: 4000 },
        box_truck: { low: 3500, high: 7000 },
        semi: { low: 8000, high: 16000 },
    } as const;

    const useIntensityMultipliers = {
        light: { low: 0.85, high: 0.95 },
        moderate: { low: 1.0, high: 1.15 },
        heavy: { low: 1.20, high: 1.50 },
    } as const;

    const coverageMultipliers = {
        basic: { low: 0.70, high: 0.85 },
        standard: { low: 1.0, high: 1.0 },
        comprehensive: { low: 1.25, high: 1.50 },
    } as const;

    const driverCountMultipliers = {
        solo: { low: 1.0, high: 1.0 },
        small: { low: 1.8, high: 2.5 },
        fleet: { low: 3.5, high: 6.0 },
    } as const;

    const regionMultipliers = {
        low: { low: 0.80, high: 0.90 },
        moderate: { low: 1.0, high: 1.10 },
        high: { low: 1.15, high: 1.40 },
    } as const;

    const riskSurcharges = {
        light: { low: 100, high: 300 },
        moderate: { low: 300, high: 700 },
        heavy: { low: 700, high: 1500 },
    } as const;

    const base = vehicleBasePremiums[input.vehicleType];
    const useMult = useIntensityMultipliers[input.businessUseIntensity];
    const covMult = coverageMultipliers[input.coverageLevel];
    const drvMult = driverCountMultipliers[input.driverCount];
    const regMult = regionMultipliers[input.regionCostTier];

    const baseCoverageLow = Math.round(base.low * useMult.low * covMult.low * drvMult.low * regMult.low);
    const baseCoverageHigh = Math.round(base.high * useMult.high * covMult.high * drvMult.high * regMult.high);

    const risk = riskSurcharges[input.businessUseIntensity];
    const riskSurchargeLow = risk.low;
    const riskSurchargeHigh = risk.high;

    const totalCostLow = baseCoverageLow + riskSurchargeLow;
    const totalCostHigh = baseCoverageHigh + riskSurchargeHigh;
    const avgTotalCost = Math.round((totalCostLow + totalCostHigh) / 2);

    return {
        totalCostLow,
        totalCostHigh,
        baseCoverageLow,
        baseCoverageHigh,
        riskSurchargeLow,
        riskSurchargeHigh,
        avgTotalCost,
    };
}
