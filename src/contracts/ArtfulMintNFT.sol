// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract ArtfulMintNFT is ERC721, ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIdCounter;

    // Events
    event NFTMinted(address indexed to, uint256 indexed tokenId, string tokenURI);
    event MintingFeeUpdated(uint256 newFee);

    // State variables
    uint256 public mintingFee = 0.0005 ether; // 0.0005 ETH (~$0.50 at $2000/ETH)
    uint256 public maxSupply = 10000;
    string public baseURI;

    // Mappings
    mapping(address => uint256) public userMintCount;
    mapping(uint256 => address) public tokenCreators;

    constructor() ERC721("ArtfulMint", "ARTM") {}

    // Mint NFT function
    function mintNFT(address to, string memory tokenURI) public payable returns (uint256) {
        require(msg.value >= mintingFee, "Insufficient payment for minting fee");
        require(_tokenIdCounter.current() < maxSupply, "Max supply reached");
        require(bytes(tokenURI).length > 0, "Token URI cannot be empty");

        _tokenIdCounter.increment();
        uint256 tokenId = _tokenIdCounter.current();

        _safeMint(to, tokenId);
        _setTokenURI(tokenId, tokenURI);

        // Track creator and mint count
        tokenCreators[tokenId] = to;
        userMintCount[to]++;

        emit NFTMinted(to, tokenId, tokenURI);

        return tokenId;
    }

    // Batch mint function for efficiency
    function batchMintNFT(address to, string[] memory tokenURIs) public payable returns (uint256[] memory) {
        require(tokenURIs.length > 0, "Must provide at least one token URI");
        require(msg.value >= mintingFee * tokenURIs.length, "Insufficient payment for minting fees");
        require(_tokenIdCounter.current() + tokenURIs.length <= maxSupply, "Would exceed max supply");

        uint256[] memory tokenIds = new uint256[](tokenURIs.length);

        for (uint256 i = 0; i < tokenURIs.length; i++) {
            require(bytes(tokenURIs[i]).length > 0, "Token URI cannot be empty");

            _tokenIdCounter.increment();
            uint256 tokenId = _tokenIdCounter.current();

            _safeMint(to, tokenId);
            _setTokenURI(tokenId, tokenURIs[i]);

            tokenCreators[tokenId] = to;
            tokenIds[i] = tokenId;

            emit NFTMinted(to, tokenId, tokenURIs[i]);
        }

        userMintCount[to] += tokenURIs.length;

        return tokenIds;
    }

    // Override functions required by Solidity
    function _burn(uint256 tokenId) internal override(ERC721, ERC721URIStorage) {
        super._burn(tokenId);
    }

    function tokenURI(uint256 tokenId) public view override(ERC721, ERC721URIStorage) returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId) public view override(ERC721, ERC721URIStorage) returns (bool) {
        return super.supportsInterface(interfaceId);
    }

    // Admin functions
    function setMintingFee(uint256 _mintingFee) public onlyOwner {
        mintingFee = _mintingFee;
        emit MintingFeeUpdated(_mintingFee);
    }

    function setMaxSupply(uint256 _maxSupply) public onlyOwner {
        require(_maxSupply >= _tokenIdCounter.current(), "Cannot set max supply below current supply");
        maxSupply = _maxSupply;
    }

    function setBaseURI(string memory _baseURI) public onlyOwner {
        baseURI = _baseURI;
    }

    function withdrawFunds() public onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No funds to withdraw");
        payable(owner()).transfer(balance);
    }

    // View functions
    function getMintingFee() public view returns (uint256) {
        return mintingFee;
    }

    function totalSupply() public view returns (uint256) {
        return _tokenIdCounter.current();
    }

    function getUserMintCount(address user) public view returns (uint256) {
        return userMintCount[user];
    }

    function getTokenCreator(uint256 tokenId) public view returns (address) {
        require(_exists(tokenId), "Token does not exist");
        return tokenCreators[tokenId];
    }

    // Emergency pause functionality
    bool public paused = false;

    modifier whenNotPaused() {
        require(!paused, "Contract is paused");
        _;
    }

    function pause() public onlyOwner {
        paused = true;
    }

    function unpause() public onlyOwner {
        paused = false;
    }

    // Apply pause modifier to minting functions
    function mintNFT(address to, string memory tokenURI) public payable whenNotPaused returns (uint256) {
        // ... existing mintNFT logic
    }

    function batchMintNFT(address to, string[] memory tokenURIs) public payable whenNotPaused returns (uint256[] memory) {
        // ... existing batchMintNFT logic
    }
}

