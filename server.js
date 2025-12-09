import express from "express";
import { ethers } from "ethers";

const app = express();
app.use(express.json());

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const ERC20_ABI = [ "function balanceOf(address) view returns (uint256)", "function decimals() view returns (uint8)" ];

app.get("/balance", async (req, res) => {
  try {
    const { token, wallet } = req.query;
    const contract = new ethers.Contract(token, ERC20_ABI, provider);
    const [raw, decimals] = await Promise.all([
      contract.balanceOf(wallet),
      contract.decimals()
    ]);
    const balance = Number(ethers.formatUnits(raw, decimals));
    res.json({ wallet, token, balance });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch balance" });
  }
});

app.listen(3000, () => console.log("Token dashboard demo running on :3000"));
