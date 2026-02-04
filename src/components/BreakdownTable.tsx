import { CommercialInsuranceResult, CommercialInsuranceInput } from '../logic/commercialInsuranceCalculations';
interface Props { result: CommercialInsuranceResult; inputs: CommercialInsuranceInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const vehLabels = { car: 'Car / Sedan', van: 'Van', box_truck: 'Box Truck', semi: 'Semi / Heavy Truck' } as const;
    const useLabels = { light: 'Light', moderate: 'Moderate', heavy: 'Heavy' } as const;
    const covLabels = { basic: 'Basic Liability', standard: 'Standard', comprehensive: 'Comprehensive' } as const;
    const drvLabels = { solo: 'Solo (1)', small: 'Small (2–5)', fleet: 'Fleet (6+)' } as const;
    const regLabels = { low: 'Low Cost', moderate: 'Moderate Cost', high: 'High Cost' } as const;
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Vehicle Type</td><td style={{ textAlign: 'right' }}>{vehLabels[inputs.vehicleType]}</td></tr>
        <tr><td>Business Use Intensity</td><td style={{ textAlign: 'right' }}>{useLabels[inputs.businessUseIntensity]}</td></tr>
        <tr><td>Coverage Level</td><td style={{ textAlign: 'right' }}>{covLabels[inputs.coverageLevel]}</td></tr>
        <tr><td>Driver Count</td><td style={{ textAlign: 'right' }}>{drvLabels[inputs.driverCount]}</td></tr>
        <tr><td>Region</td><td style={{ textAlign: 'right' }}>{regLabels[inputs.regionCostTier]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Base Coverage</td><td style={{ textAlign: 'right' }}>{fmt(result.baseCoverageLow)} &ndash; {fmt(result.baseCoverageHigh)}</td></tr>
        <tr><td>Risk Surcharge</td><td style={{ textAlign: 'right' }}>{fmt(result.riskSurchargeLow)} &ndash; {fmt(result.riskSurchargeHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Annual Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</td></tr>
        </tbody></table></div>);
}
