import { CommercialInsuranceInput } from '../logic/commercialInsuranceCalculations';
interface Props { inputs: CommercialInsuranceInput; setInputs: (v: CommercialInsuranceInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: value });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Vehicle Type</label><select value={inputs.vehicleType} onChange={e => u('vehicleType', e.target.value)}><option value="car">Car / Sedan</option><option value="van">Van</option><option value="box_truck">Box Truck</option><option value="semi">Semi / Heavy Truck</option></select></div>
            <div className="input-group"><label>Business Use Intensity</label><select value={inputs.businessUseIntensity} onChange={e => u('businessUseIntensity', e.target.value)}><option value="light">Light</option><option value="moderate">Moderate</option><option value="heavy">Heavy</option></select></div>
            <div className="input-group"><label>Coverage Level</label><select value={inputs.coverageLevel} onChange={e => u('coverageLevel', e.target.value)}><option value="basic">Basic Liability</option><option value="standard">Standard</option><option value="comprehensive">Comprehensive</option></select></div>
            <div className="input-group"><label>Driver Count</label><select value={inputs.driverCount} onChange={e => u('driverCount', e.target.value)}><option value="solo">Solo (1 driver)</option><option value="small">Small (2–5 drivers)</option><option value="fleet">Fleet (6+ drivers)</option></select></div>
            <div className="input-group"><label>Region Cost Tier</label><select value={inputs.regionCostTier} onChange={e => u('regionCostTier', e.target.value)}><option value="low">Low Cost Region</option><option value="moderate">Moderate Cost Region</option><option value="high">High Cost Region</option></select></div>
        </div></div>);
}
