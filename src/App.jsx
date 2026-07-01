import { useState, useMemo } from 'react';
import { Search, MapPin, Briefcase, DollarSign, Building } from 'lucide-react';
import { mockJobs } from './data/jobs';
import './index.css';

function App() {
  const [jobsList, setJobsList] = useState(mockJobs);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  
  const [selectedJob, setSelectedJob] = useState(null);
  const [isApplying, setIsApplying] = useState(false);
  
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);

  // Sign In Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Post Job Form States
  const [newJob, setNewJob] = useState({ title: '', company: '', location: '', salary: '', type: 'Full-Time', description: '' });

  const filteredJobs = useMemo(() => {
    return jobsList.filter((job) => {
      const matchSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchLocation = job.location.toLowerCase().includes(locationFilter.toLowerCase());
      return matchSearch && matchLocation;
    });
  }, [jobsList, searchTerm, locationFilter]);

  const handleApplySubmit = (e) => {
    e.preventDefault();
    alert("Application submitted successfully!");
    setIsApplying(false);
    setSelectedJob(null);
  };

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    alert(`Successfully signed in as ${email}!`);
    setIsSignInOpen(false);
    setEmail('');
    setPassword('');
  };

  const handlePostJobSubmit = (e) => {
    e.preventDefault();
    const jobEntry = {
      id: Date.now(),
      title: newJob.title,
      company: newJob.company,
      location: newJob.location,
      salary: newJob.salary || "Competitive",
      type: newJob.type,
      tags: ["New", "Software"],
      postedAt: "Just now",
      description: newJob.description
    };
    setJobsList([jobEntry, ...jobsList]);
    alert("Job posted successfully!");
    setIsPostJobOpen(false);
    setNewJob({ title: '', company: '', location: '', salary: '', type: 'Full-Time', description: '' });
  };

  return (
    <>
      <header>
        <div className="app-container header-content">
          <div className="logo">
             OrbitJobs
          </div>
          <nav>
            <button className="btn btn-secondary" onClick={() => setIsPostJobOpen(true)}>Post a Job</button>
            <button className="btn" style={{ marginLeft: '12px' }} onClick={() => setIsSignInOpen(true)}>Sign In</button>
          </nav>
        </div>
      </header>

      <main className="app-container">
        {/* Hero Section */}
        <section className="hero">
          <h1>Find your next mission.</h1>
          <p>
            Discover the best remote and hybrid roles at top technology companies around the world.
          </p>
          
          <div className="search-container">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={20} />
              <input 
                type="text" 
                className="search-input" 
                placeholder="Job title, company, or keywords" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="search-input-wrapper">
              <MapPin className="search-icon" size={20} />
              <input 
                type="text" 
                className="search-input" 
                placeholder="Location or 'Remote'" 
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              />
            </div>
            <button className="btn" style={{ padding: '0 32px', borderTopLeftRadius: 0, borderBottomLeftRadius: 0, margin: '-8px -8px -8px 0'}}>
              Search
            </button>
          </div>
        </section>

        {/* Job Listings */}
        <section className="jobs-section">
          <div className="jobs-header">
            <h2>Recommended Jobs</h2>
            <span style={{ color: 'var(--text-secondary)' }}>{filteredJobs.length} opportunities</span>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="jobs-grid">
              {filteredJobs.map(job => (
                <div key={job.id} className="job-card" onClick={() => setSelectedJob(job)}>
                  <div className="job-card-header">
                    <div>
                      <h3 className="job-title">{job.title}</h3>
                      <div className="company-name">
                        <Building size={16} />
                        {job.company}
                      </div>
                    </div>
                    <div className="company-logo">
                      {job.company.substring(0, 1)}
                    </div>
                  </div>
                  
                  <div className="job-meta">
                    <span className="meta-item"><MapPin size={16} /> {job.location}</span>
                    <span className="meta-item"><Briefcase size={16} /> {job.type}</span>
                    <span className="meta-item"><DollarSign size={16} /> {job.salary}</span>
                  </div>

                  <div className="job-tags">
                    {job.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  
                  <div style={{ marginTop: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'right' }}>
                    Posted {job.postedAt}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search className="empty-icon" size={48} />
              <h3>No jobs found</h3>
              <p>Try adjusting your search filters to find what you're looking for.</p>
            </div>
          )}
        </section>
      </main>

      {/* MODALS */}

      {/* 1. Sign In Modal */}
      {isSignInOpen && (
        <div className="modal-overlay" onClick={() => setIsSignInOpen(false)}>
          <div className="modal-content" style={{ maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Sign In</h2>
              <button className="modal-close" onClick={() => setIsSignInOpen(false)}>✕</button>
            </div>
            <div className="modal-body">
              <form className="apply-form" style={{ marginTop: 0 }} onSubmit={handleSignInSubmit}>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" className="form-control" required value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input type="password" className="form-control" required value={password} onChange={e => setPassword(e.target.value)} />
                </div>
                <button type="submit" className="btn" style={{ width: '100%', marginTop: '16px' }}>Sign In to OrbitJobs</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 2. Post a Job Modal */}
      {isPostJobOpen && (
        <div className="modal-overlay" onClick={() => setIsPostJobOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Post a New Role</h2>
              <button className="modal-close" onClick={() => setIsPostJobOpen(false)}>✕</button>
            </div>
            <div className="modal-body">
              <form className="apply-form" style={{ marginTop: 0 }} onSubmit={handlePostJobSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label>Job Title</label>
                    <input type="text" className="form-control" required value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Company Name</label>
                    <input type="text" className="form-control" required value={newJob.company} onChange={e => setNewJob({...newJob, company: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Location (or Remote)</label>
                    <input type="text" className="form-control" required value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Salary Range</label>
                    <input type="text" className="form-control" placeholder="e.g. $120k - $150k" value={newJob.salary} onChange={e => setNewJob({...newJob, salary: e.target.value})} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Job Description</label>
                  <textarea className="form-control" rows="6" required value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})}></textarea>
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                  <button type="submit" className="btn">Publish Job</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setIsPostJobOpen(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* 3. Job Details / Apply Modal */}
      {selectedJob && (
        <div className="modal-overlay" onClick={() => !isApplying && setSelectedJob(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2>{selectedJob.title}</h2>
                <div className="company-name" style={{ marginTop: 8 }}>
                  <Building size={16} /> {selectedJob.company} • {selectedJob.location}
                </div>
              </div>
              <button className="modal-close" onClick={() => { setSelectedJob(null); setIsApplying(false); }}>
                ✕
              </button>
            </div>
            
            <div className="modal-body">
              {!isApplying ? (
                <>
                  <div className="job-meta" style={{ paddingBottom: '20px', borderBottom: '1px solid var(--border-color)' }}>
                    <span className="meta-item"><Briefcase size={16} /> {selectedJob.type}</span>
                    <span className="meta-item"><DollarSign size={16} /> {selectedJob.salary}</span>
                  </div>
                  
                  <div className="job-description">
                    <h3>About the role</h3>
                    {selectedJob.description.split('\n').map((line, idx) => {
                      if (line.trim().startsWith('-')) {
                        return <li key={idx}>{line.replace('-', '').trim()}</li>;
                      }
                      return line.trim() ? <p key={idx}>{line.trim()}</p> : null;
                    })}
                  </div>
                  
                  <div style={{ marginTop: '40px', display: 'flex', gap: '16px' }}>
                    <button className="btn" onClick={() => setIsApplying(true)} style={{ padding: '12px 32px' }}>
                      Apply Now
                    </button>
                    <button className="btn btn-secondary">
                      Save Job
                    </button>
                  </div>
                </>
              ) : (
                <div>
                  <h3 style={{ marginBottom: '8px' }}>Apply for {selectedJob.title}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>at {selectedJob.company}</p>
                  
                  <form className="apply-form" onSubmit={handleApplySubmit}>
                    <div className="form-group">
                      <label>Full Name</label>
                      <input type="text" className="form-control" required placeholder="Jane Doe" />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" className="form-control" required placeholder="jane@example.com" />
                    </div>
                    <div className="form-group">
                      <label>Resume / CV</label>
                      <input type="file" className="form-control" required />
                    </div>
                    <div className="form-group">
                      <label>Cover Letter (Optional)</label>
                      <textarea className="form-control" rows="4" placeholder="Why are you a good fit?"></textarea>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                      <button type="submit" className="btn">
                        Submit Application
                      </button>
                      <button type="button" className="btn btn-secondary" onClick={() => setIsApplying(false)}>
                        Back
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
