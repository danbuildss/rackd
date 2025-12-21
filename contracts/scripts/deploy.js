const hre = require("hardhat");

async function main() {
  // Get the contract factory
  const Rackd = await hre.ethers.getContractFactory("Rackd");

  // Base Mainnet USDC: 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913
  // Base Sepolia USDC: 0x036CbD53842c5426634e7929541eC2318f3dCF7e
  
  // TODO: Replace with your USDC address and admin address
  const usdcAddress = process.env.USDC_ADDRESS || "0x036CbD53842c5426634e7929541eC2318f3dCF7e"; // Base Sepolia default
  const adminAddress = process.env.ADMIN_ADDRESS || ""; // Set your admin address

  if (!adminAddress) {
    throw new Error("Please set ADMIN_ADDRESS environment variable");
  }

  console.log("Deploying Rackd contract...");
  console.log("USDC Address:", usdcAddress);
  console.log("Admin Address:", adminAddress);

  // Deploy the contract
  const rackd = await Rackd.deploy(usdcAddress, adminAddress);

  await rackd.waitForDeployment();

  const contractAddress = await rackd.getAddress();
  console.log("Rackd deployed to:", contractAddress);
  console.log("\nSave this address for your frontend integration!");

  // Verify contract on BaseScan (optional)
  if (process.env.BASESCAN_API_KEY) {
    console.log("\nWaiting for block confirmations...");
    await rackd.deploymentTransaction().wait(5);

    console.log("Verifying contract on BaseScan...");
    try {
      await hre.run("verify:verify", {
        address: contractAddress,
        constructorArguments: [usdcAddress, adminAddress],
      });
      console.log("Contract verified!");
    } catch (error) {
      console.log("Verification failed:", error.message);
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

