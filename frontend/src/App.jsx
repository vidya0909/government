import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, User, Briefcase, IndianRupee, MapPin, ChevronRight, CheckCircle } from 'lucide-react';

const App = () => {
    const [formData, setFormData] = useState({
        age: '',
        gender: 'All',
        income: '',
        category: 'General'
    });
    const [schemes, setSchemes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [hasChecked, setHasChecked] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('/api/schemes/check', formData);
            setSchemes(response.data);
            setHasChecked(true);
        } catch (error) {
            console.error('Error checking eligibility:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <header>
                <div className="logo">GovScheme</div>
                <div className="nav-links">
                    <button style={{ width: 'auto', padding: '0.5rem 1.5rem' }}>Login</button>
                </div>
            </header>

            <section className="hero">
                <h1>Find Government Schemes <br /> You Are Eligible For</h1>
                <p>Enter your details below to discover benefits, subsidies, and support programs tailored to your profile.</p>
            </section>

            <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="input-group">
                            <label>Age</label>
                            <input
                                type="number"
                                placeholder="e.g. 25"
                                required
                                value={formData.age}
                                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label>Gender</label>
                            <select
                                value={formData.gender}
                                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                            >
                                <option value="All">All</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Annual Income (₹)</label>
                            <input
                                type="number"
                                placeholder="e.g. 500000"
                                required
                                value={formData.income}
                                onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label>Category</label>
                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="General">General</option>
                                <option value="OBC">OBC</option>
                                <option value="SC/ST">SC/ST</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Checking...' : 'Check Eligibility'}
                    </button>
                </form>
            </div>

            {hasChecked && (
                <section className="schemes-grid">
                    {schemes.length > 0 ? (
                        schemes.map((scheme) => (
                            <div key={scheme._id} className="glass-card scheme-card">
                                <span className="badge">{scheme.category}</span>
                                <h3 style={{ marginBottom: '1rem' }}>{scheme.name}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                                    {scheme.description}
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center', color: 'var(--accent)', fontSize: '0.875rem' }}>
                                    <CheckCircle size={16} style={{ marginRight: '0.5rem' }} />
                                    Eligible
                                </div>
                                <hr style={{ margin: '1.5rem 0', border: 'none', borderTop: '1px solid var(--border)' }} />
                                <a
                                    href={scheme.applicationLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: 'var(--primary)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600' }}
                                >
                                    Apply Now <ChevronRight size={14} style={{ verticalAlign: 'middle' }} />
                                </a>
                            </div>
                        ))
                    ) : (
                        <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem' }}>
                            <p style={{ color: 'var(--text-muted)' }}>No eligible schemes found for your profile.</p>
                        </div>
                    )}
                </section>
            )}
        </div>
    );
};

export default App;
