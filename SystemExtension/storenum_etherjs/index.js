import { ethers } from "ethers";

const contractAddress = "0x5Cf875EDb100aD40dD402311C9252Af9c8e8a5fd";

const contractABI = [
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_number",
        "type": "uint256"
      }
    ],
    "name": "updateNumber",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "number",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

let provider;
let signer;
let contract;

window.connectWallet = async function () {

    if (!window.ethereum) {
        alert("Install MetaMask");
        return;
    }

    await window.ethereum.request({ method: "eth_requestAccounts" });

    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();

    contract = new ethers.Contract(contractAddress, contractABI, signer);

    alert("Wallet Connected");
};

window.getNumber = async function () {

    if (!contract) {
        alert("Connect wallet first");
        return;
    }

    const number = await contract.number();

    alert("Stored Number: " + number.toString());
};