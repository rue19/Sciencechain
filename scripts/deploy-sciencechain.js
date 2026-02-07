const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  // For testnet deployment, it's okay to use the same address for deployer, AI router, and dispute resolver
  const aiRouterAddress = deployer.address;
  const disputeResolverAddress = deployer.address;

  const ScienceChain = await ethers.getContractFactory("ScienceChain");
  const scienceChain = await ScienceChain.deploy(aiRouterAddress, disputeResolverAddress);

  console.log("ScienceChain deployed to:", scienceChain.target);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
