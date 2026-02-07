# 🏗️ ScienceChain Technical Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         USER INTERFACES                                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  │
│  │  Researcher  │  │   Provider   │  │     Data     │                  │
│  │   Portal     │  │  Dashboard   │  │  Marketplace │                  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘                  │
│         │                  │                  │                          │
│         └──────────────────┴──────────────────┘                          │
│                            │                                             │
│                            ▼                                             │
│                   React + Ethers.js                                     │
│                   Web3 Integration Layer                                │
└─────────────────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    BLOCKCHAIN LAYER (Ethereum)                           │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌───────────────────────────────────────────────────────────────┐     │
│  │               ScienceChain Smart Contract                      │     │
│  ├───────────────────────────────────────────────────────────────┤     │
│  │                                                                │     │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │     │
│  │  │   Provider   │  │     Task     │  │     Data     │       │     │
│  │  │  Management  │  │  Management  │  │  Marketplace │       │     │
│  │  │              │  │              │  │              │       │     │
│  │  │ • Register   │  │ • Submit     │  │ • List       │       │     │
│  │  │ • Stake      │  │ • Route      │  │ • Purchase   │       │     │
│  │  │ • Update     │  │ • Compute    │  │ • Access     │       │     │
│  │  └──────────────┘  │ • Verify     │  └──────────────┘       │     │
│  │                    │ • Complete   │                          │     │
│  │  ┌──────────────┐  └──────────────┘  ┌──────────────┐       │     │
│  │  │  Reputation  │                     │   Payment    │       │     │
│  │  │    System    │  ┌──────────────┐  │    Escrow    │       │     │
│  │  │              │  │   Dispute    │  │              │       │     │
│  │  │ • Score      │  │  Resolution  │  │ • Lock       │       │     │
│  │  │ • Update     │  │              │  │ • Release    │       │     │
│  │  │ • Slash      │  │ • Raise      │  │ • Refund     │       │     │
│  │  └──────────────┘  │ • Resolve    │  └──────────────┘       │     │
│  │                    │ • Punish     │                          │     │
│  │                    └──────────────┘                          │     │
│  │                                                                │     │
│  └───────────────────────────────────────────────────────────────┘     │
│                                                                          │
│  Events: TaskSubmitted, TaskAssigned, TaskCompleted,                   │
│          PaymentReleased, ProviderSlashed, DisputeRaised               │
└─────────────────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                     OFF-CHAIN INFRASTRUCTURE                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────┐  ┌──────────────────────┐                    │
│  │   AI Task Router     │  │   IPFS Storage       │                    │
│  ├──────────────────────┤  ├──────────────────────┤                    │
│  │                      │  │                      │                    │
│  │ ML Model:            │  │ Encrypted Data:      │                    │
│  │ • PyTorch/TensorFlow │  │ • Research inputs    │                    │
│  │ • Provider analysis  │  │ • Computation results│                    │
│  │ • Task matching      │  │ • Dataset files      │                    │
│  │ • Load balancing     │  │                      │                    │
│  │                      │  │ Pinned via:          │                    │
│  │ Scoring Algorithm:   │  │ • Pinata             │                    │
│  │ score =              │  │ • Web3.Storage       │                    │
│  │   reputation * 0.4 + │  │ • Filebase           │                    │
│  │   specialty * 0.3 +  │  │                      │                    │
│  │   availability * 0.2 │  └──────────────────────┘                    │
│  │   + price * 0.1      │                                              │
│  │                      │  ┌──────────────────────┐                    │
│  │ API: FastAPI         │  │  ZK Proof System     │                    │
│  │ Endpoint: /route     │  ├──────────────────────┤                    │
│  └──────────────────────┘  │                      │                    │
│                             │ Circuit: Circom      │                    │
│  ┌──────────────────────┐  │ Prover: SnarkJS      │                    │
│  │  Cross-Chain Bridge  │  │                      │                    │
│  ├──────────────────────┤  │ Verification:        │                    │
│  │                      │  │ • Compute correctness│                    │
│  │ • Wormhole           │  │ • Data integrity     │                    │
│  │ • LayerZero          │  │ • Privacy guarantees │                    │
│  │ • Axelar             │  │                      │                    │
│  │                      │  │ On-chain verification│                    │
│  │ Supported Chains:    │  │ Groth16 verifier     │                    │
│  │ • Ethereum           │  └──────────────────────┘                    │
│  │ • Polygon            │                                              │
│  │ • Solana             │  ┌──────────────────────┐                    │
│  │ • Bitcoin (Lightning)│  │ Monitoring & Alerts  │                    │
│  │                      │  ├──────────────────────┤                    │
│  └──────────────────────┘  │                      │                    │
│                             │ • Task status tracker│                    │
│                             │ • Provider uptime    │                    │
│                             │ • Network metrics    │                    │
│                             │ • Anomaly detection  │                    │
│                             └──────────────────────┘                    │
└─────────────────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    COMPUTE PROVIDER NODES                                │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐         │
│  │   University    │  │    Research     │  │   Individual    │         │
│  │     Cluster     │  │    Institute    │  │    Provider     │         │
│  ├─────────────────┤  ├─────────────────┤  ├─────────────────┤         │
│  │                 │  │                 │  │                 │         │
│  │ Hardware:       │  │ Hardware:       │  │ Hardware:       │         │
│  │ • 100+ GPUs     │  │ • 50+ GPUs      │  │ • 1-10 GPUs     │         │
│  │ • 500GB+ RAM    │  │ • 200GB+ RAM    │  │ • 32GB+ RAM     │         │
│  │ • High-speed    │  │ • Dedicated     │  │ • Consumer      │         │
│  │   networking    │  │   servers       │  │   hardware      │         │
│  │                 │  │                 │  │                 │         │
│  │ Security:       │  │ Security:       │  │ Security:       │         │
│  │ • Intel SGX     │  │ • AMD SEV       │  │ • Optional TEE  │         │
│  │ • Isolated env  │  │ • Secure boot   │  │ • Encryption    │         │
│  │ • Audit logs    │  │ • Access control│  │                 │         │
│  │                 │  │                 │  │                 │         │
│  │ Software:       │  │ Software:       │  │ Software:       │         │
│  │ • Docker        │  │ • Kubernetes    │  │ • Provider SDK  │         │
│  │ • Provider SDK  │  │ • Provider SDK  │  │ • Python/Go     │         │
│  │ • Auto-scaling  │  │ • Load balancer │  │                 │         │
│  │                 │  │                 │  │                 │         │
│  │ Stake: 5+ ETH   │  │ Stake: 5+ ETH   │  │ Stake: 1+ ETH   │         │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘         │
│                                                                          │
│  Execution Flow:                                                        │
│  1. Listen for TaskAssigned events                                     │
│  2. Download encrypted data from IPFS                                  │
│  3. Execute computation in secure environment                          │
│  4. Generate ZK proof of correct execution                             │
│  5. Encrypt results with researcher's public key                       │
│  6. Upload to IPFS                                                     │
│  7. Submit result hash + proof to blockchain                           │
│  8. Receive payment after verification                                 │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow: Task Lifecycle

```
RESEARCHER                 BLOCKCHAIN              AI ROUTER              PROVIDER
    │                          │                        │                     │
    │                          │                        │                     │
    ├─1. Submit Task──────────>│                        │                     │
    │   (encrypted data,       │                        │                     │
    │    payment, specs)       │                        │                     │
    │                          │                        │                     │
    │                          ├─2. Emit Event─────────>│                     │
    │                          │   TaskSubmitted        │                     │
    │                          │                        │                     │
    │                          │                        ├─3. Analyze────────> │
    │                          │                        │    Providers        │
    │                          │                        │                     │
    │                          │<─4. Route Task─────────┤                     │
    │                          │   (optimal provider)   │                     │
    │                          │                        │                     │
    │                          ├─5. Emit Event─────────────────────────────> │
    │                          │   TaskAssigned                              │
    │                          │                                             │
    │                          │                   6. Download Encrypted Data │
    │                          │                      from IPFS               │
    │                          │                                             │
    │                          │                   7. Execute Computation    │
    │                          │                      in TEE/Secure Env      │
    │                          │                                             │
    │                          │                   8. Generate ZK Proof      │
    │                          │                                             │
    │                          │                   9. Upload Results to IPFS │
    │                          │                                             │
    │                          │<─10. Submit Result──────────────────────────┤
    │                          │     (hash + proof)                          │
    │                          │                                             │
    │<─11. Notification────────┤                                             │
    │     Result Ready         │                                             │
    │                          │                                             │
    ├─12. Verify Result───────>│                                             │
    │                          │                                             │
    │                          ├─13. Release Payment────────────────────────>│
    │                          │                                             │
    │                          ├─14. Update Reputation──────────────────────>│
    │                          │     (+100 points)                           │
```

---

## Security Architecture

### Encryption Layer
```
┌────────────────────────────────────────────────────────────────┐
│                     Data Encryption Flow                        │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. RESEARCHER SIDE                                            │
│     ┌──────────────────────────────────────────────┐          │
│     │ Research Data (plaintext)                    │          │
│     │ • Genomic sequences                          │          │
│     │ • Medical images                             │          │
│     │ • Proprietary algorithms                     │          │
│     └───────────────┬──────────────────────────────┘          │
│                     │                                          │
│                     ▼                                          │
│     ┌──────────────────────────────────────────────┐          │
│     │ Public Key Encryption (NaCl Box)             │          │
│     │ • Generate keypair (ed25519)                 │          │
│     │ • Encrypt with provider's public key         │          │
│     │ • Nonce for additional security              │          │
│     └───────────────┬──────────────────────────────┘          │
│                     │                                          │
│                     ▼                                          │
│     ┌──────────────────────────────────────────────┐          │
│     │ Upload to IPFS                               │          │
│     │ • Encrypted blob                             │          │
│     │ • Get content hash (CID)                     │          │
│     │ • Store CID on blockchain                    │          │
│     └──────────────────────────────────────────────┘          │
│                                                                 │
│  2. PROVIDER SIDE                                              │
│     ┌──────────────────────────────────────────────┐          │
│     │ Download from IPFS (via CID)                 │          │
│     └───────────────┬──────────────────────────────┘          │
│                     │                                          │
│                     ▼                                          │
│     ┌──────────────────────────────────────────────┐          │
│     │ Decrypt in Trusted Execution Environment     │          │
│     │ • Intel SGX enclave                          │          │
│     │ • AMD SEV isolated memory                    │          │
│     │ • Provider's private key never leaves TEE    │          │
│     └───────────────┬──────────────────────────────┘          │
│                     │                                          │
│                     ▼                                          │
│     ┌──────────────────────────────────────────────┐          │
│     │ Compute on Decrypted Data                    │          │
│     │ • Runs inside secure enclave                 │          │
│     │ • Memory encrypted                           │          │
│     │ • No external access                         │          │
│     └───────────────┬──────────────────────────────┘          │
│                     │                                          │
│                     ▼                                          │
│     ┌──────────────────────────────────────────────┐          │
│     │ Re-encrypt Results                           │          │
│     │ • Use researcher's public key                │          │
│     │ • Generate ZK proof of computation           │          │
│     │ • Upload encrypted result to IPFS            │          │
│     └──────────────────────────────────────────────┘          │
│                                                                 │
│  3. RESEARCHER SIDE (RESULT)                                   │
│     ┌──────────────────────────────────────────────┐          │
│     │ Download Encrypted Result                    │          │
│     │ • Decrypt with private key                   │          │
│     │ • Verify ZK proof                            │          │
│     │ • Accept or dispute result                   │          │
│     └──────────────────────────────────────────────┘          │
└────────────────────────────────────────────────────────────────┘
```

### Zero-Knowledge Proof System
```
Circuit: computation_verification.circom

template ComputationVerifier() {
    signal input encryptedDataHash;
    signal input computationCode;
    signal input resultHash;
    signal input providerID;
    
    signal output isValid;
    
    // Verify:
    // 1. Provider executed correct algorithm
    // 2. Output matches expected format
    // 3. No data tampering occurred
    
    component hashCheck = Poseidon(3);
    hashCheck.inputs[0] <== encryptedDataHash;
    hashCheck.inputs[1] <== computationCode;
    hashCheck.inputs[2] <== providerID;
    
    isValid <== hashCheck.out === resultHash;
}

component main = ComputationVerifier();
```

---

## Economic Model

### Pricing Dynamics
```
Task Payment = Base Price + Urgency Premium + Specialty Premium

Base Price = Compute Hours * Provider Rate
Urgency Premium = (Deadline < 24h) ? Base * 0.5 : 0
Specialty Premium = (Genomics/Medical) ? Base * 0.3 : 0

Provider Earnings = Payment * (1 - Platform Fee) * Reputation Multiplier
Reputation Multiplier = 1 + (Reputation Score / 10000) * 0.2

Example:
- Task: 10 GPU hours
- Provider rate: 0.01 ETH/hour
- Base: 0.1 ETH
- Urgent (12h deadline): +0.05 ETH
- Genomics specialty: +0.03 ETH
- Total: 0.18 ETH

- Platform fee (3%): -0.0054 ETH
- Provider base: 0.1746 ETH
- Reputation (8500): +0.0297 ETH
- FINAL EARNINGS: 0.2043 ETH
```

---

## Scalability Solutions

### Layer 2 Integration
```
Polygon (MATIC) for:
- Fast task submissions (<2s finality)
- Low gas fees (~$0.01 per transaction)
- 100x throughput vs Ethereum mainnet

Bridge Architecture:
1. Lock funds on Ethereum L1
2. Mint wrapped tokens on Polygon L2
3. Execute tasks on L2 (cheap & fast)
4. Withdraw to L1 when needed

Optimistic Rollups:
- Batch 1000 tasks into single L1 transaction
- Challenge period for disputes
- Fraud proofs for invalid computations
```

---

## Future Enhancements

### 1. Federated Learning Support
```
Multiple providers train different parts of ML model
├─ Provider A: Trains layers 1-5
├─ Provider B: Trains layers 6-10
├─ Provider C: Trains layers 11-15
└─ Aggregator: Combines gradients on-chain
```

### 2. Compute Derivatives Market
```
- Futures contracts for compute resources
- Options to buy compute at fixed price
- Hedge against price volatility
- Liquidity pools for instant compute
```

### 3. DAO Governance
```
- SCIENCE token holders vote on:
  • Platform fee adjustments
  • Slashing percentages
  • New specialty categories
  • Provider verification criteria
```

---

This architecture enables secure, scalable, privacy-preserving scientific computation while maintaining blockchain's trust guarantees.
