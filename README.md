# 🔬 ScienceChain

**Privacy-First Decentralized Scientific Computing Network**

A revolutionary blockchain platform for secure, encrypted scientific computation with real-time reputation tracking, AI-powered task routing, cross-chain payments, and integrated data marketplace.

---

## 🎯 What Makes ScienceChain Unique?

Unlike existing decentralized compute platforms (Akash, Golem, iExec), ScienceChain is purpose-built for **sensitive scientific research** with:

### 1. **🔐 Zero-Knowledge Privacy**
- **End-to-end encryption** - Providers compute without seeing raw data
- **ZK-SNARK verification** - Prove computation correctness without revealing inputs
- **Trusted Execution Environments (TEE)** - Hardware-level security for sensitive work
- **HIPAA/GDPR-ready** - Designed for medical and genomic research

### 2. **⚖️ Advanced Reputation + Slashing**
- **Dynamic reputation scoring** (0-10,000 points)
- **Automatic slashing** - 20% stake penalty for failed tasks
- **Provider tiers** - Universities/institutes stake more, get priority
- **Dispute resolution** - DAO-governed arbitration
- **Real-time tracking** - Success rate, response time, data integrity

### 3. **🤖 AI-Powered Task Routing**
- **Off-chain ML model** analyzes all providers
- **Optimal matching** based on specialty, reputation, compute power, pricing
- **Sub-second allocation** - Tasks assigned in <1s
- **Predictive scheduling** - Learns from historical performance

### 4. **🌐 Cross-Chain Payment Support**
- ETH, MATIC, USDC (ERC-20)
- Bitcoin Lightning Network integration
- Solana SPL tokens
- Automatic conversion via DEX aggregators

### 5. **📊 Built-in Data Marketplace**
- Buy/sell anonymized research datasets
- Access control via NFTs
- Usage tracking on-chain
- Revenue sharing for collaborative datasets

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + Web3)                  │
│  - Researcher Portal  - Provider Dashboard  - Data Market   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                  Smart Contract Layer                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Task Manager │  │  Reputation  │  │Data Marketplace│     │
│  │  & Escrow    │  │  & Slashing  │  │   (NFTs)      │     │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                 Off-Chain Infrastructure                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  AI Router   │  │ IPFS Storage │  │ ZK Verifier  │      │
│  │   (ML API)   │  │ (Encrypted)  │  │   (Proofs)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│              Compute Provider Nodes                          │
│  🏛️ Universities  🔬 Research Institutes  👤 Individuals     │
│  - GPU/CPU Clusters  - TEE Support  - Encrypted Execution   │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Key Features In-Depth

### Privacy & Security

#### Encryption Workflow
```
1. Researcher encrypts data with public key → Upload to IPFS
2. Provider downloads encrypted data → Computes in TEE
3. Results encrypted with researcher's key → Upload to IPFS
4. ZK-proof generated to verify computation → Submit to blockchain
5. Researcher decrypts results → Accepts/disputes
```

#### Trusted Execution Environments
- **Intel SGX** - Secure enclaves for computation
- **AMD SEV** - Encrypted memory isolation
- **ARM TrustZone** - Mobile device security
- Providers with TEE get 50% reputation boost for sensitive tasks

### Reputation System

| Score Range | Tier | Capabilities |
|------------|------|--------------|
| 9000-10000 | Elite | All task types, highest priority |
| 7000-8999 | Verified | Genomics, medical imaging |
| 4000-6999 | Standard | General compute, simulations |
| 0-3999 | Probation | Limited to non-sensitive tasks |

**Reputation Factors:**
- Success rate (40%)
- Average response time (20%)
- Data integrity score (25%)
- Peer endorsements (10%)
- Dispute count (5% penalty each)

### Slashing Mechanics

| Violation | Stake Loss | Reputation Penalty |
|-----------|-----------|-------------------|
| Task failure | 20% | -1000 points |
| Data breach | 100% (full) | Permanent ban |
| Timeout (>2x estimate) | 10% | -500 points |
| Dispute loss | 30% | -1500 points |

### AI Router Algorithm

```python
def route_task(task):
    eligible_providers = filter_by_requirements(task)
    
    scores = []
    for provider in eligible_providers:
        score = (
            provider.reputation * 0.4 +
            task_specialty_match(provider, task) * 0.3 +
            availability_score(provider) * 0.2 +
            price_competitiveness(provider) * 0.1
        )
        scores.append((provider, score))
    
    optimal_provider = max(scores, key=lambda x: x[1])
    return optimal_provider
```

---

## 📋 Use Cases

### 1. **Genomic Research**
- Process encrypted DNA sequencing data
- HIPAA-compliant patient privacy
- Distributed computation across universities
- **Example:** Cancer genomics consortium with 10 institutions

### 2. **Drug Discovery**
- Molecular docking simulations
- Protein folding predictions
- Proprietary compound analysis
- **Example:** Pharmaceutical company outsourcing 1000+ simulations/day

### 3. **Climate Modeling**
- Large-scale atmospheric simulations
- Ocean current predictions
- Carbon sequestration modeling
- **Example:** NOAA running 100-year climate projections

### 4. **Medical Imaging**
- MRI/CT scan analysis
- Tumor detection AI training
- Encrypted patient data processing
- **Example:** Hospital network sharing diagnostic models

### 5. **Financial Modeling**
- Risk analysis with proprietary data
- High-frequency trading backtests
- Fraud detection ML training
- **Example:** Hedge fund running encrypted strategy tests

---

## 💻 Technical Specifications

### Smart Contract
- **Language:** Solidity 0.8.19
- **Network:** Ethereum (mainnet) + Polygon (L2)
- **Gas Optimization:** ~150k gas per task submission
- **Storage:** IPFS for data, on-chain for metadata only

### Frontend
- **Framework:** React 18 + Vite
- **Web3:** Ethers.js v5
- **Wallet:** MetaMask, WalletConnect
- **Encryption:** Libsodium (sealed boxes)

### Off-Chain Services
- **AI Router:** FastAPI + PyTorch ML model
- **Storage:** IPFS (Pinata/Web3.Storage)
- **ZK Proofs:** Circom + SnarkJS
- **Cross-chain:** Wormhole/LayerZero bridge

---

## 🛠️ Installation & Setup

### Prerequisites
```bash
- Node.js 18+
- MetaMask wallet
- Hardhat
- Python 3.9+ (for AI router)
```

### 1. Install Dependencies
```bash
npm install
```

### 2. Compile Smart Contract
```bash
npx hardhat compile
```

### 3. Deploy to Local Network
```bash
# Terminal 1 - Start local blockchain
npx hardhat node

# Terminal 2 - Deploy contract
npx hardhat run scripts/deploy-sciencechain.js --network localhost
```

### 4. Update Contract Address
Edit `src/ScienceChainApp.jsx`:
```javascript
const CONTRACT_ADDRESS = "0x..."; // Your deployed address
```

### 5. Start Frontend
```bash
npm run dev
```

### 6. Configure MetaMask
- Network: Localhost 8545
- Chain ID: 31337
- Import test accounts from Hardhat

---

## 🔐 Security Considerations

### Data Encryption
```javascript
// Client-side encryption before upload
import { box, randomBytes } from 'tweetnacl';

const keyPair = box.keyPair();
const nonce = randomBytes(box.nonceLength);
const encrypted = box(data, nonce, provider.publicKey, keyPair.secretKey);

// Upload to IPFS
const ipfsHash = await ipfs.add(encrypted);
```

### ZK Proof Verification
```javascript
// Provider generates proof after computation
const { proof, publicSignals } = await snarkjs.groth16.fullProve(
    { input: encryptedData, output: result },
    wasmFile,
    zkeyFile
);

// Submit to blockchain
await contract.submitResult(taskId, resultHash, proof);
```

### Access Control
```solidity
// Only researcher can accept results
modifier onlyResearcher(uint256 taskId) {
    require(tasks[taskId].researcher == msg.sender, "Not authorized");
    _;
}
```

---

## 📊 Economic Model

### Provider Earnings
```
Base Payment = Task Payment - Platform Fee (3%)
Reputation Bonus = Base * (Reputation Score / 10000) * 0.2
Final Payment = Base + Reputation Bonus
```

**Example:**
- Task: 0.1 ETH
- Provider reputation: 8500
- Platform fee: 0.003 ETH
- Base: 0.097 ETH
- Bonus: 0.097 * 0.85 * 0.2 = 0.0165 ETH
- **Total: 0.1135 ETH**

### Staking Requirements
- Individual: 1 ETH minimum
- University/Institute: 5 ETH minimum
- Verified (KYC): 10 ETH + identity proof

### Data Marketplace Economics
- 97% to data owner
- 3% platform fee
- Buyers get NFT granting perpetual access
- Resale royalties: 10% to original owner

---

## 🧪 Testing

### Unit Tests
```bash
npx hardhat test
```

### Integration Tests
```bash
npm run test:integration
```

### Load Testing
```bash
# Simulate 1000 concurrent tasks
python scripts/load_test.py
```

---

## 🗺️ Roadmap

### Phase 1: MVP (Q2 2024) ✅
- [x] Core smart contract
- [x] Basic UI
- [x] IPFS integration
- [x] MetaMask support

### Phase 2: Advanced Features (Q3 2024)
- [ ] AI routing deployment
- [ ] ZK proof integration
- [ ] TEE provider certification
- [ ] Cross-chain bridge (Polygon)

### Phase 3: Data Marketplace (Q4 2024)
- [ ] NFT-based access control
- [ ] Dataset versioning
- [ ] Collaborative data pools
- [ ] Revenue sharing contracts

### Phase 4: Ecosystem Growth (2025)
- [ ] Mobile app (React Native)
- [ ] Provider SDK (Python/Go)
- [ ] Academic partnerships
- [ ] DAO governance launch

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md)

### Areas Needing Help
1. **ZK Circuit Development** - Circom expertise
2. **ML Model Optimization** - Improve AI router
3. **Security Audits** - Smart contract review
4. **Documentation** - Technical writing
5. **Provider Node Software** - Go/Rust development

---

## 📄 License

MIT License - See [LICENSE](LICENSE)

---

## 🌟 Competitive Advantages Over Existing Solutions

| Feature | ScienceChain | Akash | Golem | iExec | Render |
|---------|-------------|-------|-------|-------|--------|
| **Privacy Focus** | ✅ ZK + TEE | ❌ | ❌ | ⚠️ Basic | ❌ |
| **Reputation System** | ✅ Advanced | ⚠️ Basic | ⚠️ Basic | ⚠️ Basic | ⚠️ Basic |
| **AI Routing** | ✅ ML-powered | ❌ | ❌ | ❌ | ❌ |
| **Slashing** | ✅ 20% stake | ❌ | ❌ | ❌ | ❌ |
| **Data Marketplace** | ✅ Integrated | ❌ | ❌ | ❌ | ❌ |
| **Cross-Chain** | ✅ Multi-chain | ⚠️ Cosmos | ⚠️ ETH only | ⚠️ ETH only | ⚠️ SOL only |
| **Scientific Focus** | ✅ Purpose-built | ❌ General | ❌ General | ⚠️ Cloud | ⚠️ Rendering |
| **TEE Support** | ✅ Required option | ❌ | ❌ | ⚠️ Optional | ❌ |

---

## 📞 Contact & Community

- **Website:** sciencechain.org
- **Discord:** discord.gg/sciencechain
- **Twitter:** @ScienceChainHQ
- **Email:** team@sciencechain.org
- **GitHub:** github.com/sciencechain

---

## 🙏 Acknowledgments

Built with inspiration from:
- **Akash Network** - Decentralized cloud pioneers
- **Ocean Protocol** - Data marketplace concepts  
- **zkSync** - Zero-knowledge technology
- **Chainlink** - Oracle network design
- **The scientific research community** - Our reason for existing

---

**ScienceChain** - *Accelerating scientific discovery through privacy-preserving decentralized computation*

Built with ❤️ for researchers, by researchers.
