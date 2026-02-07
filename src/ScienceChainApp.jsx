import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

// ScienceChain - Scientific Computing Interface
// Aesthetic: Clean Scientific + Data Visualization + Trust Indicators

const ScienceChainApp = () => {
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('0');
  const [activeView, setActiveView] = useState('dashboard');
  
  // Provider state
  const [providerInfo, setProviderInfo] = useState(null);
  const [providerTasks, setProviderTasks] = useState([]);
  
  // Researcher state
  const [researcherTasks, setResearcherTasks] = useState([]);
  
  // Network state
  const [activeProviders, setActiveProviders] = useState([]);
  const [networkStats, setNetworkStats] = useState({
    totalProviders: 0,
    totalTasks: 0,
    totalCompute: 0
  });
  
  // Data marketplace
  const [dataListings, setDataListings] = useState([]);
  
  // Form states
  const [taskForm, setTaskForm] = useState({
    taskType: 'DataAnalysis',
    specialty: 'MachineLearning',
    computeHours: 1,
    minRAM: 8,
    minGPU: 4,
    requiresEnclave: false,
    payment: '0.05',
    dataFile: null
  });

  const CONTRACT_ADDRESS = "0xCF70D5a793F7b3F7977E3C80f0B79d8B0eF80901";

  const styles = {
    app: {
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #0a1128 0%, #1b2845 50%, #2e4057 100%)',
      fontFamily: '"Source Sans Pro", -apple-system, system-ui, sans-serif',
      color: '#e8edf3',
      position: 'relative',
      overflow: 'hidden'
    },
    backgroundPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `
        radial-gradient(circle at 20% 50%, rgba(0, 176, 255, 0.03) 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, rgba(138, 43, 226, 0.03) 0%, transparent 50%),
        linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.01) 50%, transparent 100%)
      `,
      backgroundSize: '100% 100%, 100% 100%, 100% 2px',
      pointerEvents: 'none',
      zIndex: 0
    },
    container: {
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '30px 20px',
      position: 'relative',
      zIndex: 1
    },
    header: {
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(20px)',
      borderRadius: '24px',
      padding: '32px 40px',
      marginBottom: '30px',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
      position: 'relative',
      overflow: 'hidden'
    },
    headerGlow: {
      position: 'absolute',
      top: '-50%',
      left: '-50%',
      width: '200%',
      height: '200%',
      background: 'radial-gradient(circle, rgba(0, 176, 255, 0.15) 0%, transparent 70%)',
      animation: 'pulse 8s ease-in-out infinite',
      pointerEvents: 'none'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '24px'
    },
    logoIcon: {
      width: '48px',
      height: '48px',
      background: 'linear-gradient(135deg, #00b0ff 0%, #8a2be2 100%)',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '24px',
      boxShadow: '0 4px 16px rgba(0, 176, 255, 0.4)'
    },
    title: {
      fontSize: '32px',
      fontWeight: '700',
      letterSpacing: '-0.5px',
      background: 'linear-gradient(135deg, #ffffff 0%, #b8c6db 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      margin: 0
    },
    subtitle: {
      color: '#8b95a5',
      fontSize: '14px',
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
      margin: 0
    },
    accountInfo: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      marginTop: '20px'
    },
    infoCard: {
      background: 'rgba(255, 255, 255, 0.04)',
      borderRadius: '12px',
      padding: '16px',
      border: '1px solid rgba(255, 255, 255, 0.06)'
    },
    infoLabel: {
      fontSize: '11px',
      color: '#6b7785',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      marginBottom: '6px',
      fontWeight: '600'
    },
    infoValue: {
      fontSize: '18px',
      fontWeight: '600',
      fontFamily: '"SF Mono", "Monaco", monospace',
      color: '#00b0ff'
    },
    nav: {
      display: 'flex',
      gap: '12px',
      marginBottom: '30px',
      padding: '8px',
      background: 'rgba(255, 255, 255, 0.02)',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.05)'
    },
    navButton: (active) => ({
      flex: 1,
      padding: '14px 24px',
      background: active ? 'linear-gradient(135deg, #00b0ff 0%, #0087cc 100%)' : 'transparent',
      border: 'none',
      borderRadius: '12px',
      color: active ? '#ffffff' : '#8b95a5',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: active ? '0 4px 16px rgba(0, 176, 255, 0.3)' : 'none',
      transform: active ? 'translateY(-2px)' : 'none'
    }),
    content: {
      background: 'rgba(255, 255, 255, 0.02)',
      backdropFilter: 'blur(20px)',
      borderRadius: '24px',
      padding: '32px',
      border: '1px solid rgba(255, 255, 255, 0.06)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
    },
    sectionTitle: {
      fontSize: '24px',
      fontWeight: '700',
      marginTop: 0,
      marginBottom: '24px',
      color: '#ffffff',
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    statusBadge: (status) => {
      const colors = {
        'Pending': '#ff9800',
        'Routing': '#2196f3',
        'Assigned': '#00bcd4',
        'Computing': '#9c27b0',
        'Completed': '#4caf50',
        'Failed': '#f44336',
        'Disputed': '#f44336'
      };
      return {
        display: 'inline-block',
        padding: '6px 14px',
        background: `${colors[status] || '#666'}22`,
        border: `1px solid ${colors[status] || '#666'}`,
        borderRadius: '20px',
        fontSize: '11px',
        fontWeight: '700',
        color: colors[status] || '#666',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      };
    },
    input: {
      width: '100%',
      padding: '14px 16px',
      background: 'rgba(255, 255, 255, 0.04)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      color: '#ffffff',
      fontSize: '14px',
      fontFamily: 'inherit',
      transition: 'all 0.3s',
      outline: 'none',
      boxSizing: 'border-box'
    },
    button: {
      padding: '16px 32px',
      background: 'linear-gradient(135deg, #00b0ff 0%, #8a2be2 100%)',
      border: 'none',
      borderRadius: '12px',
      color: '#ffffff',
      fontSize: '15px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 4px 20px rgba(0, 176, 255, 0.3)',
      position: 'relative',
      overflow: 'hidden'
    },
    formGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '24px'
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    label: {
      fontSize: '12px',
      fontWeight: '600',
      color: '#8b95a5',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    taskCard: {
      background: 'rgba(255, 255, 255, 0.03)',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '16px',
      border: '1px solid rgba(255, 255, 255, 0.08)',
      transition: 'all 0.3s',
      cursor: 'pointer'
    },
    providerCard: {
      background: 'linear-gradient(135deg, rgba(0, 176, 255, 0.05) 0%, rgba(138, 43, 226, 0.05) 100%)',
      borderRadius: '16px',
      padding: '24px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      marginBottom: '16px'
    },
    reputationBar: (score) => ({
      width: '100%',
      height: '8px',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '4px',
      overflow: 'hidden',
      marginTop: '8px'
    }),
    reputationFill: (score) => ({
      height: '100%',
      width: `${(score / 10000) * 100}%`,
      background: score > 7000 ? 'linear-gradient(90deg, #4caf50 0%, #8bc34a 100%)' : 
                  score > 4000 ? 'linear-gradient(90deg, #ff9800 0%, #ffc107 100%)' :
                  'linear-gradient(90deg, #f44336 0%, #e91e63 100%)',
      borderRadius: '4px',
      transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
    }),
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    statCard: {
      background: 'linear-gradient(135deg, rgba(0, 176, 255, 0.1) 0%, rgba(138, 43, 226, 0.1) 100%)',
      borderRadius: '16px',
      padding: '24px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      position: 'relative',
      overflow: 'hidden'
    },
    statLabel: {
      fontSize: '12px',
      color: '#8b95a5',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      fontWeight: '600',
      marginBottom: '8px'
    },
    statValue: {
      fontSize: '32px',
      fontWeight: '700',
      color: '#ffffff',
      lineHeight: 1
    },
    checkbox: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px',
      background: 'rgba(255, 255, 255, 0.03)',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s'
    },
    select: {
      width: '100%',
      padding: '14px 16px',
      background: 'rgba(255, 255, 255, 0.04)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      color: '#ffffff',
      fontSize: '14px',
      cursor: 'pointer',
      outline: 'none'
    },
    dataListingCard: {
      background: 'linear-gradient(135deg, rgba(76, 175, 80, 0.05) 0%, rgba(0, 176, 255, 0.05) 100%)',
      borderRadius: '16px',
      padding: '24px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      marginBottom: '16px'
    },
    enclaveBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '6px 12px',
      background: 'rgba(138, 43, 226, 0.2)',
      border: '1px solid rgba(138, 43, 226, 0.5)',
      borderRadius: '20px',
      fontSize: '11px',
      fontWeight: '700',
      color: '#c77dff',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }
  };

  useEffect(() => {
    initWeb3();
  }, []);

  const initWeb3 = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
        await web3Provider.send("eth_requestAccounts", []);
        const signer = web3Provider.getSigner();
        const address = await signer.getAddress();
        
        setProvider(web3Provider);
        setAccount(address);
        
        const bal = await web3Provider.getBalance(address);
        setBalance(ethers.utils.formatEther(bal));
        
        // Mock data for demo
        setNetworkStats({
          totalProviders: 47,
          totalTasks: 312,
          totalCompute: 8450
        });
        
        setActiveProviders([
          {
            address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
            type: 'University',
            stake: '5.0',
            reputation: 8900,
            specialty: 'Genomics',
            tasks: 45,
            gpuMemory: 80
          },
          {
            address: '0x89205A3A3b2A69De6Dbf7f01ED13B2108B2c43e7',
            type: 'ResearchInstitute',
            stake: '5.0',
            reputation: 9200,
            specialty: 'MachineLearning',
            tasks: 78,
            gpuMemory: 40
          },
          {
            address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
            type: 'Individual',
            stake: '1.5',
            reputation: 7600,
            specialty: 'ClimateModeling',
            tasks: 23,
            gpuMemory: 24
          }
        ]);
        
        setDataListings([
          {
            id: 1,
            owner: '0x742d35...',
            category: 'Genomics',
            price: '0.5',
            samples: 50000,
            anonymized: true,
            description: 'Human genome sequencing data - cancer research'
          },
          {
            id: 2,
            owner: '0x89205A...',
            category: 'ClimateData',
            price: '0.2',
            samples: 1000000,
            anonymized: true,
            description: 'Global temperature readings 1950-2024'
          }
        ]);
        
      } catch (error) {
        console.error("Web3 init error:", error);
        alert("Please install MetaMask!");
      }
    }
  };

  const renderDashboard = () => (
    <div>
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Active Providers</div>
          <div style={styles.statValue}>{networkStats.totalProviders}</div>
          <div style={{ fontSize: '12px', color: '#4caf50', marginTop: '8px' }}>↑ 12% this week</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Tasks Completed</div>
          <div style={styles.statValue}>{networkStats.totalTasks}</div>
          <div style={{ fontSize: '12px', color: '#4caf50', marginTop: '8px' }}>↑ 23% this week</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Compute (GPU Hours)</div>
          <div style={styles.statValue}>{networkStats.totalCompute.toLocaleString()}</div>
          <div style={{ fontSize: '12px', color: '#00b0ff', marginTop: '8px' }}>Real-time tracking</div>
        </div>
      </div>

      <h2 style={styles.sectionTitle}>
        <span>🔬</span> Recent Research Tasks
      </h2>
      
      {[1, 2, 3].map((_, idx) => (
        <div key={idx} style={styles.taskCard} onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
          e.currentTarget.style.transform = 'translateX(4px)';
        }} onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
          e.currentTarget.style.transform = 'translateX(0)';
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
            <div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', marginBottom: '4px' }}>
                Task #{1000 + idx}
              </div>
              <div style={{ fontSize: '13px', color: '#8b95a5' }}>
                {['Genomic Sequencing', 'Climate Model Training', 'Drug Discovery Simulation'][idx]}
              </div>
            </div>
            <div style={styles.statusBadge(['Computing', 'Completed', 'Routing'][idx])}>
              {['Computing', 'Completed', 'Routing'][idx]}
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
            <div>
              <div style={styles.infoLabel}>Payment</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#00b0ff' }}>
                {['0.08', '0.05', '0.12'][idx]} ETH
              </div>
            </div>
            <div>
              <div style={styles.infoLabel}>Compute Hours</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>
                {[8, 3, 15][idx]}h
              </div>
            </div>
            <div>
              <div style={styles.infoLabel}>Provider</div>
              <div style={{ fontSize: '12px', fontFamily: '"SF Mono", monospace', color: '#8b95a5' }}>
                {['0x742d35...', '0x89205A...', 'Pending'][idx]}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderSubmitTask = () => (
    <div>
      <h2 style={styles.sectionTitle}>
        <span>📤</span> Submit Research Task
      </h2>
      
      <div style={styles.formGrid}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Task Type</label>
          <select 
            style={styles.select}
            value={taskForm.taskType}
            onChange={(e) => setTaskForm({...taskForm, taskType: e.target.value})}
          >
            <option>DataAnalysis</option>
            <option>ModelTraining</option>
            <option>GenomicSequencing</option>
            <option>MolecularDocking</option>
            <option>Simulation</option>
          </select>
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label}>Specialty Required</label>
          <select 
            style={styles.select}
            value={taskForm.specialty}
            onChange={(e) => setTaskForm({...taskForm, specialty: e.target.value})}
          >
            <option>MachineLearning</option>
            <option>Genomics</option>
            <option>MolecularDynamics</option>
            <option>ClimateModeling</option>
            <option>ImageProcessing</option>
          </select>
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label}>Estimated Compute Hours</label>
          <input 
            type="number"
            style={styles.input}
            value={taskForm.computeHours}
            onChange={(e) => setTaskForm({...taskForm, computeHours: e.target.value})}
            placeholder="Hours"
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label}>Minimum RAM (GB)</label>
          <input 
            type="number"
            style={styles.input}
            value={taskForm.minRAM}
            onChange={(e) => setTaskForm({...taskForm, minRAM: e.target.value})}
            placeholder="GB"
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label}>Minimum GPU Memory (GB)</label>
          <input 
            type="number"
            style={styles.input}
            value={taskForm.minGPU}
            onChange={(e) => setTaskForm({...taskForm, minGPU: e.target.value})}
            placeholder="GB"
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label}>Payment (ETH)</label>
          <input 
            type="number"
            step="0.001"
            style={styles.input}
            value={taskForm.payment}
            onChange={(e) => setTaskForm({...taskForm, payment: e.target.value})}
            placeholder="ETH"
          />
        </div>
      </div>
      
      <div style={{ marginBottom: '24px' }}>
        <label style={styles.label}>Encrypted Research Data</label>
        <div style={{
          marginTop: '8px',
          padding: '32px',
          background: 'rgba(255, 255, 255, 0.03)',
          borderRadius: '12px',
          border: '2px dashed rgba(255, 255, 255, 0.1)',
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>🔒</div>
          <div style={{ fontSize: '14px', color: '#8b95a5' }}>
            Drop encrypted file or click to upload
          </div>
          <div style={{ fontSize: '12px', color: '#6b7785', marginTop: '4px' }}>
            Your data will be encrypted end-to-end
          </div>
        </div>
      </div>
      
      <div style={{ 
        ...styles.checkbox,
        border: taskForm.requiresEnclave ? '1px solid #8a2be2' : '1px solid rgba(255,255,255,0.1)'
      }} onClick={() => setTaskForm({...taskForm, requiresEnclave: !taskForm.requiresEnclave})}>
        <input 
          type="checkbox" 
          checked={taskForm.requiresEnclave}
          onChange={() => {}}
          style={{ cursor: 'pointer' }}
        />
        <div>
          <div style={{ fontSize: '14px', fontWeight: '600' }}>Require Trusted Execution Environment (TEE)</div>
          <div style={{ fontSize: '12px', color: '#8b95a5' }}>Extra security for highly sensitive data</div>
        </div>
      </div>
      
      <button 
        style={{
          ...styles.button,
          width: '100%',
          marginTop: '24px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 176, 255, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 176, 255, 0.3)';
        }}
        onClick={() => alert('Task submission will be implemented with smart contract integration')}
      >
        Submit Task to Network
      </button>
    </div>
  );

  const renderProviders = () => (
    <div>
      <h2 style={styles.sectionTitle}>
        <span>⚡</span> Active Compute Providers
      </h2>
      
      {activeProviders.map((provider, idx) => (
        <div key={idx} style={styles.providerCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', fontFamily: '"SF Mono", monospace' }}>
                  {provider.address.substring(0, 10)}...
                </div>
                <div style={{
                  padding: '4px 10px',
                  background: 'rgba(0, 176, 255, 0.2)',
                  border: '1px solid rgba(0, 176, 255, 0.5)',
                  borderRadius: '12px',
                  fontSize: '10px',
                  fontWeight: '700',
                  color: '#00b0ff'
                }}>
                  {provider.type}
                </div>
              </div>
              <div style={{ fontSize: '13px', color: '#8b95a5' }}>
                Specialty: {provider.specialty}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={styles.infoLabel}>Reputation Score</div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: '#4caf50' }}>
                {(provider.reputation / 100).toFixed(1)}%
              </div>
            </div>
          </div>
          
          <div style={styles.reputationBar()}>
            <div style={styles.reputationFill(provider.reputation)} />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginTop: '16px' }}>
            <div>
              <div style={styles.infoLabel}>Staked</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>
                {provider.stake} ETH
              </div>
            </div>
            <div>
              <div style={styles.infoLabel}>Tasks Done</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>
                {provider.tasks}
              </div>
            </div>
            <div>
              <div style={styles.infoLabel}>GPU Memory</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>
                {provider.gpuMemory} GB
              </div>
            </div>
            <div>
              <div style={styles.infoLabel}>Status</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#4caf50' }}>
                ● Online
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderDataMarketplace = () => (
    <div>
      <h2 style={styles.sectionTitle}>
        <span>📊</span> Research Data Marketplace
      </h2>
      
      <div style={{ marginBottom: '24px', padding: '20px', background: 'rgba(76, 175, 80, 0.1)', borderRadius: '12px', border: '1px solid rgba(76, 175, 80, 0.3)' }}>
        <div style={{ fontSize: '14px', fontWeight: '600', color: '#81c784', marginBottom: '8px' }}>
          🔒 Privacy-First Data Sharing
        </div>
        <div style={{ fontSize: '13px', color: '#b9d9bb' }}>
          All datasets are encrypted and anonymized. Access is granted via smart contracts with usage tracking.
        </div>
      </div>
      
      {dataListings.map((listing, idx) => (
        <div key={idx} style={styles.dataListingCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
            <div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', marginBottom: '4px' }}>
                {listing.description}
              </div>
              <div style={{ fontSize: '12px', color: '#8b95a5' }}>
                Listed by {listing.owner}
              </div>
            </div>
            <div style={{
              padding: '6px 14px',
              background: 'rgba(76, 175, 80, 0.2)',
              border: '1px solid rgba(76, 175, 80, 0.5)',
              borderRadius: '20px',
              fontSize: '11px',
              fontWeight: '700',
              color: '#81c784',
              textTransform: 'uppercase'
            }}>
              {listing.category}
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px', marginBottom: '16px' }}>
            <div>
              <div style={styles.infoLabel}>Sample Size</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#ffffff' }}>
                {listing.samples.toLocaleString()}
              </div>
            </div>
            <div>
              <div style={styles.infoLabel}>Price</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: '#00b0ff' }}>
                {listing.price} ETH
              </div>
            </div>
            <div>
              <div style={styles.infoLabel}>Privacy</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: listing.anonymized ? '#4caf50' : '#ff9800' }}>
                {listing.anonymized ? '✓ Anonymized' : 'Raw Data'}
              </div>
            </div>
          </div>
          
          <button 
            style={{
              ...styles.button,
              width: '100%',
              background: 'linear-gradient(135deg, #4caf50 0%, #81c784 100%)',
              boxShadow: '0 4px 20px rgba(76, 175, 80, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(76, 175, 80, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(76, 175, 80, 0.3)';
            }}
          >
            Purchase Access
          </button>
        </div>
      ))}
    </div>
  );

  return (
    <div style={styles.app}>
      <div style={styles.backgroundPattern} />
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Sans+Pro:wght@400;600;700&display=swap');
        
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
        
        input:focus, select:focus, textarea:focus {
          border-color: rgba(0, 176, 255, 0.5) !important;
          box-shadow: 0 0 0 3px rgba(0, 176, 255, 0.1) !important;
        }
        
        button:active {
          transform: translateY(0px) !important;
        }
        
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
        }
        
        *::-webkit-scrollbar {
          width: 8px;
        }
        
        *::-webkit-scrollbar-track {
          background: transparent;
        }
        
        *::-webkit-scrollbar-thumb {
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
        }
      `}</style>
      
      <div style={styles.container}>
        <div style={styles.header}>
          <div style={styles.headerGlow} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={styles.logo}>
              <div style={styles.logoIcon}>🔬</div>
              <div>
                <h1 style={styles.title}>ScienceChain</h1>
                <p style={styles.subtitle}>Privacy-First Scientific Computing Network</p>
              </div>
            </div>
            
            <div style={styles.accountInfo}>
              <div style={styles.infoCard}>
                <div style={styles.infoLabel}>Connected Wallet</div>
                <div style={styles.infoValue}>
                  {account ? `${account.substring(0, 6)}...${account.substring(38)}` : 'Not Connected'}
                </div>
              </div>
              <div style={styles.infoCard}>
                <div style={styles.infoLabel}>Balance</div>
                <div style={styles.infoValue}>
                  {parseFloat(balance).toFixed(4)} ETH
                </div>
              </div>
              <div style={styles.infoCard}>
                <div style={styles.infoLabel}>Network Status</div>
                <div style={{ fontSize: '14px', fontWeight: '600', color: '#4caf50', marginTop: '4px' }}>
                  ● Connected to Ethereum
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <nav style={styles.nav}>
          <button style={styles.navButton(activeView === 'dashboard')} onClick={() => setActiveView('dashboard')}>
            Dashboard
          </button>
          <button style={styles.navButton(activeView === 'submit')} onClick={() => setActiveView('submit')}>
            Submit Task
          </button>
          <button style={styles.navButton(activeView === 'providers')} onClick={() => setActiveView('providers')}>
            Providers
          </button>
          <button style={styles.navButton(activeView === 'marketplace')} onClick={() => setActiveView('marketplace')}>
            Data Marketplace
          </button>
        </nav>
        
        <div style={styles.content}>
          {activeView === 'dashboard' && renderDashboard()}
          {activeView === 'submit' && renderSubmitTask()}
          {activeView === 'providers' && renderProviders()}
          {activeView === 'marketplace' && renderDataMarketplace()}
        </div>
      </div>
    </div>
  );
};

export default ScienceChainApp;
