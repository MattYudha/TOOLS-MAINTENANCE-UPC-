
import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { normalizeBatteryRows } from '../utils/normalizer';
import { TOTAL_BATTERIES } from '../utils/types';
import '../styles/print.css';

export function ReportPreview() {
    const { state } = useApp();
    const { config, batteryRows, logoDataUrl } = state;

    const normalizedData = useMemo(() => normalizeBatteryRows(batteryRows), [batteryRows]);

    // Header Helper
    const Header = () => (
        <div className="report-header">
            {logoDataUrl ? <img src={logoDataUrl} alt="Logo" /> : <div style={{ width: 50 }}></div>}
            <div className="report-header-text">
                <b>MAINTENANCE REPORT</b><br />
                {config.unitName} - {config.lokasi}<br />
                {config.tanggal}
            </div>
        </div>
    );

    // Photo Pages Logic: Chunks of 4
    const pageChunks = [];
    for (let i = 0; i < TOTAL_BATTERIES; i += 4) {
        pageChunks.push({
            start: i,
            end: Math.min(i + 4, TOTAL_BATTERIES),
            indices: [i, i + 1, i + 2, i + 3].filter(idx => idx < TOTAL_BATTERIES)
        });
    }

    return (
        <div id="print-root">
            {/* 
         NOTE: This container is usually hidden by CSS (display:none) 
         and only shown during @media print (display:block).
         However, the legacy CSS uses .print-only { display: block !important }.
         We must ensure this structure matches the legacy JS string concatenation.
      */}

            {/* --- PAGE 1: COVER --- */}
            <div className="page">
                <Header />
                <div style={{ textAlign: 'center', marginTop: '80px' }}>
                    <h1 className="report-title-main">MAINTENANCE REPORT</h1>
                    <h2 className="report-title-sub">UNINTERRUPTIBLE POWER SUPPLY (UPS)</h2>

                    <div style={{ borderBottom: '4px solid #333', width: '60%', margin: '30px auto' }}></div>

                    <table style={{ width: '75%', margin: '50px auto', fontSize: '16px', textAlign: 'left', lineHeight: 2, borderCollapse: 'collapse' }}>
                        <tbody>
                            <tr><td width="200" style={{ color: '#7f8c8d' }}>Location</td><td>: <b>{config.lokasi}</b></td></tr>
                            <tr><td style={{ color: '#7f8c8d' }}>Unit Identifier</td><td>: <b>{config.unitName}</b></td></tr>
                            <tr><td style={{ color: '#7f8c8d' }}>Specification</td><td>: <b>{config.specs}</b></td></tr>
                            <tr><td style={{ color: '#7f8c8d' }}>Date of Inspection</td><td>: <b>{config.tanggal}</b></td></tr>
                        </tbody>
                    </table>

                    <br /><br /><br />
                    <p style={{ color: '#7f8c8d' }}>Prepared by Facility Team:</p>
                    <h3 style={{ fontSize: '18px' }}>{config.team}</h3>
                </div>
            </div>

            {/* --- PAGE 2...N: PHOTOS --- */}
            {pageChunks.map((chunk, pIdx) => (
                <div className="page" key={`p - ${pIdx} `}>
                    <Header />
                    <h3 className="photo-page-header">Dokumentasi Foto - Battery {chunk.start + 1} to {chunk.end}</h3>

                    <div className="photo-grid">
                        {chunk.indices.map(idx => {
                            const src = state.compressedImages[idx];
                            const d = normalizedData[idx];

                            // Exact Legacy Caption Format:
                            // Battery - 01
                            // Healthy : 100% (300CCA)
                            // Charge : 100% (13.5 V)
                            // Resistance : 12.5 mΩ
                            // Status : GOOD BATTERY

                            return (
                                <div className="photo-card" key={idx}>
                                    <div className="img-container">
                                        {src ? <img src={src} alt={`B${idx} `} /> : null}
                                    </div>
                                    <div className="data-text">
                                        Battery - {String(idx + 1).padStart(2, '0')}
                                        <br />
                                        Healthy : {d.h_fmt} ({d.cca_fmt}CCA)
                                        <br />
                                        Charge : {d.c_fmt} ({d.v_fmt})
                                        <br />
                                        Resistance : {d.r_fmt}
                                        <br />
                                        Status : {d.stat}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))}

            {/* --- LAST PAGE: REKAP --- */}
            <div className="page">
                <Header />
                <h3 className="rekap-title">Hasil Pengecekan Baterai (Total {TOTAL_BATTERIES} Unit)<br />{config.unitName} - {config.lokasi}</h3>

                <table className="rekap">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Healthy</th>
                            <th>Charge</th>
                            <th>Voltage</th>
                            <th>CCA</th>
                            <th>Res (mΩ)</th>
                            <th>Rated</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {normalizedData.map((d, k) => {
                            const s = d.stat.toUpperCase();
                            let c = "black";
                            if (s.includes('GOOD')) c = "green";
                            if (s.includes('BAD') || s.includes('REPLACE')) c = "red";

                            return (
                                <tr key={k}>
                                    <td><b>{k + 1}</b></td>
                                    <td>{d.h_fmt}</td>
                                    <td>{d.c_fmt}</td>
                                    <td>{d.v_fmt}</td>
                                    <td>{d.cca_fmt}</td>
                                    <td>{d.r_fmt}</td>
                                    <td>{d.rated_fmt}</td>
                                    <td style={{ color: c, fontWeight: 'bold' }}>{d.stat}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
