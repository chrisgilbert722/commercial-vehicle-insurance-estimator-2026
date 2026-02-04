import { CommercialInsuranceResult } from '../logic/commercialInsuranceCalculations';
interface Props { result: CommercialInsuranceResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Annual Commercial Insurance Cost</h2>
        <div className="hero-number">{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</div>
        <div className="hero-label">Estimated annual insurance premium</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.baseCoverageLow)}</div><div className="stat-label">Base Coverage Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgTotalCost)}</div><div className="stat-label">Midpoint Estimate</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.riskSurchargeHigh)}</div><div className="stat-label">Risk Surcharge</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not an official insurance quote.</p>
    </div>);
}
