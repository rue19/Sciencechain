# 🚀 ScienceChain Quick Start Guide

Get your decentralized scientific computing network running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- MetaMask browser extension
- Basic understanding of blockchain/Web3

---

## Step 1: Install Dependencies

```bash
npm install
```

This installs:
- React 18 + Vite (frontend)
- Ethers.js (Web3 library)
- Hardhat (smart contract development)
- All required dependencies

---

## Step 2: Start Local Blockchain

Open a terminal and run:

```bash
npx hardhat node
```

Keep this running! You should see:
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
...
```

---

## Step 3: Deploy Smart Contract

Open a NEW terminal and run:

```bash
npx hardhat run scripts/deploy-sciencechain.js --network localhost
```

You'll see:
```
✅ ScienceChain deployed successfully!
📍 Contract Address: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

**IMPORTANT:** Copy the contract address!

---

## Step 4: Update Frontend Config

Open `src/ScienceChainApp.jsx` and find line ~30:

```javascript
const CONTRACT_ADDRESS = "0x..."; // Update after deployment
```

Replace with your actual contract address:

```javascript
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
```

---

## Step 5: Start Frontend

```bash
npm run dev
```

The app will open at `http://localhost:3000`

---

## Step 6: Configure MetaMask

1. **Add Network:**
   - Network Name: `Localhost`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency Symbol: `ETH`

2. **Import Test Account:**
   - Copy private key from terminal where Hardhat is running
   - Example: Account #0's private key
   - MetaMask → Import Account → Paste private key

3. **Connect to App:**
   - Click MetaMask icon in the app
   - Select "Connect"
   - You should see 10000 ETH balance!

---

## 🎉 You're Ready!

### Try These Actions:

#### As a Researcher:
1. Go to **"Submit Task"** tab
2. Fill in task details:
   - Task Type: `DataAnalysis`
   - Specialty: `MachineLearning`
   - Compute Hours: `5`
   - Payment: `0.05 ETH`
3. Click **"Submit Task to Network"**
4. Approve transaction in MetaMask
5. Check Dashboard for task status

#### As a Provider:
1. Go to **"Providers"** tab  
2. Register as a compute provider
3. Set stake amount (min 1 ETH)
4. Define your compute capabilities
5. Start accepting tasks!

#### Explore Data Marketplace:
1. Go to **"Data Marketplace"** tab
2. Browse available datasets
3. Purchase access with crypto
4. Download encrypted data

---

## 🔧 Troubleshooting

### "Transaction Failed"
- Make sure you have enough ETH in MetaMask
- Check you're connected to Localhost network
- Verify contract address is correct

### "MetaMask Not Detected"
- Install MetaMask extension
- Refresh the page
- Enable MetaMask in your browser

### "RPC Error"
- Make sure `npx hardhat node` is still running
- Check the RPC URL is `http://127.0.0.1:8545`
- Try restarting Hardhat node

### "Contract Not Deployed"
- Re-run the deployment script
- Update the contract address in code
- Clear MetaMask transaction history

---

## 📚 Next Steps

1. **Read the full README** - Understand architecture
2. **Explore smart contract** - `ScienceChain.sol`
3. **Customize the UI** - `src/ScienceChainApp.jsx`
4. **Add features** - Implement your ideas!
5. **Deploy to testnet** - Try Sepolia or Mumbai
6. **Join community** - Discord, Twitter

---

## 🌐 Deploy to Testnet (Optional)

### Sepolia Testnet:

1. Get Sepolia ETH from faucet: https://sepoliafaucet.com/

2. Update `hardhat.config.js`:
```javascript
sepolia: {
  url: "https://sepolia.infura.io/v3/YOUR_INFURA_KEY",
  accounts: ["YOUR_PRIVATE_KEY"]
}
```

3. Deploy:
```bash
npx hardhat run scripts/deploy-sciencechain.js --network sepolia
```

4. Update frontend with new contract address

---

## 💡 Pro Tips

- **Gas Optimization:** Batch multiple tasks together
- **Security:** Never commit private keys to Git
- **Testing:** Write unit tests for smart contracts
- **Monitoring:** Use Hardhat console.log for debugging
- **Performance:** Use IPFS for large data files

---

## 🆘 Need Help?

- **Documentation:** Full README.md
- **GitHub Issues:** Report bugs
- **Discord:** Ask questions
- **Email:** team@sciencechain.org

---

**Happy Computing! 🔬**
