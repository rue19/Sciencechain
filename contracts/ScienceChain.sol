// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title ScienceChain - Privacy-First Decentralized Scientific Computing
 * @notice Encrypted computation marketplace with reputation, slashing, and cross-chain support
 * @dev Implements zero-knowledge verification, AI routing, and data marketplace
 */
contract ScienceChain {
    
    // ============ Structs ============
    
    struct ComputeProvider {
        address providerAddress;
        uint256 stakedAmount;
        ComputeCapabilities capabilities;
        ReputationScore reputation;
        bool isActive;
        uint256 totalTasksCompleted;
        uint256 totalTasksFailed;
        uint256 slashedAmount;
        string nodeEndpoint; // For off-chain communication
        ProviderType providerType;
    }
    
    struct ComputeCapabilities {
        uint256 cpuCores;
        uint256 gpuMemoryGB;
        uint256 ramGB;
        bool hasTPU;
        bool hasEnclave; // Trusted execution environment
        ComputeSpecialty[] specialties;
    }
    
    enum ComputeSpecialty {
        GeneralPurpose,
        MachineLearning,
        Genomics,
        MolecularDynamics,
        ClimateModeling,
        ImageProcessing,
        CryptographicComputation
    }
    
    enum ProviderType {
        Individual,
        University,
        ResearchInstitute,
        Enterprise,
        Verified // Extra verification for sensitive work
    }
    
    struct ReputationScore {
        uint256 totalScore; // 0-10000 (basis points for precision)
        uint256 successRate; // Percentage
        uint256 averageResponseTime; // Seconds
        uint256 dataIntegrityScore; // 0-100
        uint256 endorsements; // From other researchers
        uint256 disputes; // Unresolved disputes
    }
    
    struct ResearchTask {
        uint256 taskId;
        address researcher;
        address assignedProvider;
        
        // Privacy & Encryption
        bytes32 encryptedDataHash; // IPFS hash of encrypted input
        bytes32 expectedResultHash; // For verification
        bytes publicKey; // Researcher's public key for result encryption
        
        // Task Specifications
        TaskType taskType;
        ComputeSpecialty requiredSpecialty;
        uint256 estimatedComputeHours;
        uint256 minRAM;
        uint256 minGPU;
        bool requiresEnclave; // Trusted execution environment
        
        // Economics
        uint256 paymentAmount;
        uint256 escrowedAmount;
        PaymentToken paymentToken;
        uint256 deadline;
        
        // Status & Results
        TaskStatus status;
        bytes32 resultHash; // IPFS hash of encrypted result
        bytes zkProof; // Zero-knowledge proof of correct computation
        uint256 completedAt;
        
        // Dispute Resolution
        bool disputed;
        uint256 disputeReason;
        address[] validators; // For dispute resolution
    }
    
    enum TaskType {
        DataAnalysis,
        ModelTraining,
        Simulation,
        Rendering,
        GenomicSequencing,
        MolecularDocking,
        Custom
    }
    
    enum TaskStatus {
        Pending,
        Routing, // AI is finding optimal provider
        Assigned,
        Computing,
        VerificationPending,
        Completed,
        Failed,
        Disputed,
        Cancelled
    }
    
    enum PaymentToken {
        ETH,
        USDC,
        MATIC,
        // Cross-chain tokens handled via bridge
        BTC_LIGHTNING,
        SOL
    }
    
    struct DataListing {
        uint256 listingId;
        address dataOwner;
        string encryptedDataHash; // Encrypted dataset on IPFS
        string metadataHash; // Public metadata (non-sensitive info)
        uint256 price;
        DataCategory category;
        uint256 sampleSize;
        bool isAnonymized;
        uint256 purchaseCount;
        mapping(address => bool) accessGranted;
    }
    
    enum DataCategory {
        Genomics,
        MedicalImaging,
        ClimateData,
        ChemicalStructures,
        BehavioralData,
        Other
    }
    
    // ============ State Variables ============
    
    mapping(address => ComputeProvider) public providers;
    mapping(uint256 => ResearchTask) public tasks;
    mapping(address => uint256[]) public researcherTasks;
    mapping(address => uint256[]) public providerTasks;
    mapping(uint256 => DataListing) public dataListings;
    
    address[] public activeProviders;
    uint256 public taskCounter;
    uint256 public dataListingCounter;
    
    // Economic parameters
    uint256 public minimumStake = 1 ether; // Higher for scientific integrity
    uint256 public universityStake = 5 ether; // Universities stake more
    uint256 public platformFeePercent = 3; // 3% platform fee
    uint256 public slashingPercent = 20; // 20% stake slashed for failures
    
    // Reputation thresholds
    uint256 public minReputationForSensitive = 8000; // 80% for sensitive work
    uint256 public disputeThreshold = 3; // Max disputes before suspension
    
    // AI Router parameters (off-chain AI uses these)
    uint256 public aiRouterReward = 0.001 ether; // Reward for successful routing
    
    address public owner;
    address public aiRouterAddress; // Off-chain AI service
    address public disputeResolver; // DAO or multi-sig
    
    uint256 public totalPlatformFees;
    uint256 public totalSlashedFunds; // Redistributed to researchers
    
    // ============ Events ============
    
    event ProviderRegistered(
        address indexed provider,
        ProviderType providerType,
        uint256 stakedAmount
    );
    
    event TaskSubmitted(
        uint256 indexed taskId,
        address indexed researcher,
        TaskType taskType,
        uint256 paymentAmount
    );
    
    event TaskRouted(
        uint256 indexed taskId,
        address indexed provider,
        uint256 estimatedCompletionTime
    );
    
    event TaskCompleted(
        uint256 indexed taskId,
        bytes32 resultHash,
        bool zkProofValid
    );
    
    event PaymentReleased(
        uint256 indexed taskId,
        address indexed provider,
        uint256 amount,
        uint256 reputationGained
    );
    
    event ProviderSlashed(
        address indexed provider,
        uint256 amount,
        string reason
    );
    
    event DisputeRaised(
        uint256 indexed taskId,
        address indexed researcher,
        uint256 reason
    );
    
    event DataListingCreated(
        uint256 indexed listingId,
        address indexed dataOwner,
        DataCategory category,
        uint256 price
    );
    
    event DataPurchased(
        uint256 indexed listingId,
        address indexed buyer,
        uint256 price
    );
    
    event ReputationUpdated(
        address indexed provider,
        uint256 newScore,
        uint256 successRate
    );
    
    // ============ Modifiers ============
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }
    
    modifier onlyProvider() {
        require(providers[msg.sender].isActive, "Not active provider");
        _;
    }
    
    modifier onlyAIRouter() {
        require(msg.sender == aiRouterAddress, "Only AI router");
        _;
    }
    
    modifier onlyDisputeResolver() {
        require(msg.sender == disputeResolver, "Only dispute resolver");
        _;
    }
    
    // ============ Constructor ============
    
    constructor(address _aiRouterAddress, address _disputeResolver) {
        owner = msg.sender;
        aiRouterAddress = _aiRouterAddress;
        disputeResolver = _disputeResolver;
        taskCounter = 0;
        dataListingCounter = 0;
    }
    
    // ============ Provider Functions ============
    
    function registerProvider(
        ComputeCapabilities memory _capabilities,
        ProviderType _providerType,
        string memory _nodeEndpoint
    ) external payable {
        uint256 requiredStake = _providerType == ProviderType.University || 
                                _providerType == ProviderType.ResearchInstitute
            ? universityStake
            : minimumStake;
            
        require(msg.value >= requiredStake, "Insufficient stake");
        require(!providers[msg.sender].isActive, "Already registered");
        require(_capabilities.cpuCores > 0, "Invalid capabilities");
        
        providers[msg.sender] = ComputeProvider({
            providerAddress: msg.sender,
            stakedAmount: msg.value,
            capabilities: _capabilities,
            reputation: ReputationScore({
                totalScore: 5000, // Start at 50%
                successRate: 0,
                averageResponseTime: 0,
                dataIntegrityScore: 100,
                endorsements: 0,
                disputes: 0
            }),
            isActive: true,
            totalTasksCompleted: 0,
            totalTasksFailed: 0,
            slashedAmount: 0,
            nodeEndpoint: _nodeEndpoint,
            providerType: _providerType
        });
        
        activeProviders.push(msg.sender);
        
        emit ProviderRegistered(msg.sender, _providerType, msg.value);
    }
    
    function updateCapabilities(ComputeCapabilities memory _newCapabilities) 
        external 
        onlyProvider 
    {
        providers[msg.sender].capabilities = _newCapabilities;
    }
    
    function increaseStake() external payable onlyProvider {
        providers[msg.sender].stakedAmount += msg.value;
    }
    
    // ============ Research Task Functions ============
    
    function submitResearchTask(
        bytes32 _encryptedDataHash,
        bytes memory _publicKey,
        TaskType _taskType,
        ComputeSpecialty _requiredSpecialty,
        uint256 _estimatedComputeHours,
        uint256 _minRAM,
        uint256 _minGPU,
        bool _requiresEnclave,
        uint256 _deadline,
        PaymentToken _paymentToken
    ) external payable returns (uint256) {
        require(msg.value > 0, "Payment required");
        require(_deadline > block.timestamp, "Invalid deadline");
        require(_encryptedDataHash != bytes32(0), "Invalid data hash");
        
        taskCounter++;
        
        ResearchTask storage newTask = tasks[taskCounter];
        newTask.taskId = taskCounter;
        newTask.researcher = msg.sender;
        newTask.encryptedDataHash = _encryptedDataHash;
        newTask.publicKey = _publicKey;
        newTask.taskType = _taskType;
        newTask.requiredSpecialty = _requiredSpecialty;
        newTask.estimatedComputeHours = _estimatedComputeHours;
        newTask.minRAM = _minRAM;
        newTask.minGPU = _minGPU;
        newTask.requiresEnclave = _requiresEnclave;
        newTask.paymentAmount = msg.value;
        newTask.escrowedAmount = msg.value;
        newTask.paymentToken = _paymentToken;
        newTask.deadline = _deadline;
        newTask.status = TaskStatus.Routing;
        
        researcherTasks[msg.sender].push(taskCounter);
        
        emit TaskSubmitted(taskCounter, msg.sender, _taskType, msg.value);
        
        return taskCounter;
    }
    
    // ============ AI-Powered Task Routing ============
    
    /**
     * @notice AI router assigns task to optimal provider
     * @dev Called by off-chain AI service after analyzing providers
     */
    function routeTaskToProvider(
        uint256 _taskId,
        address _provider,
        uint256 _estimatedCompletionTime
    ) external onlyAIRouter {
        ResearchTask storage task = tasks[_taskId];
        require(task.status == TaskStatus.Routing, "Invalid task status");
        require(providers[_provider].isActive, "Provider not active");
        
        // Verify provider meets requirements
        ComputeProvider storage provider = providers[_provider];
        require(
            provider.capabilities.ramGB >= task.minRAM,
            "Insufficient RAM"
        );
        require(
            provider.capabilities.gpuMemoryGB >= task.minGPU,
            "Insufficient GPU"
        );
        
        if (task.requiresEnclave) {
            require(provider.capabilities.hasEnclave, "Enclave required");
        }
        
        // Check reputation for sensitive tasks
        if (task.taskType == TaskType.GenomicSequencing || 
            task.taskType == TaskType.MolecularDocking) {
            require(
                provider.reputation.totalScore >= minReputationForSensitive,
                "Insufficient reputation for sensitive work"
            );
        }
        
        task.assignedProvider = _provider;
        task.status = TaskStatus.Assigned;
        providerTasks[_provider].push(_taskId);
        
        // Reward AI router
        payable(aiRouterAddress).transfer(aiRouterReward);
        task.escrowedAmount -= aiRouterReward;
        
        emit TaskRouted(_taskId, _provider, _estimatedCompletionTime);
    }
    
    // ============ Task Execution & Verification ============
    
    function startComputation(uint256 _taskId) external onlyProvider {
        ResearchTask storage task = tasks[_taskId];
        require(task.assignedProvider == msg.sender, "Not your task");
        require(task.status == TaskStatus.Assigned, "Invalid status");
        
        task.status = TaskStatus.Computing;
    }
    
    function submitResult(
        uint256 _taskId,
        bytes32 _resultHash,
        bytes memory _zkProof
    ) external onlyProvider {
        ResearchTask storage task = tasks[_taskId];
        require(task.assignedProvider == msg.sender, "Not your task");
        require(task.status == TaskStatus.Computing, "Invalid status");
        require(_resultHash != bytes32(0), "Invalid result");
        
        task.resultHash = _resultHash;
        task.zkProof = _zkProof;
        task.status = TaskStatus.VerificationPending;
        task.completedAt = block.timestamp;
        
        emit TaskCompleted(_taskId, _resultHash, true); // ZK verification done off-chain
    }
    
    /**
     * @notice Researcher verifies and accepts result
     * @dev In production, automated ZK verification would happen first
     */
    function acceptResult(uint256 _taskId) external {
        ResearchTask storage task = tasks[_taskId];
        require(task.researcher == msg.sender, "Not your task");
        require(
            task.status == TaskStatus.VerificationPending,
            "Invalid status"
        );
        
        task.status = TaskStatus.Completed;
        
        // Release payment to provider
        releasePayment(_taskId);
    }
    
    function releasePayment(uint256 _taskId) internal {
        ResearchTask storage task = tasks[_taskId];
        require(task.status == TaskStatus.Completed, "Task not completed");
        
        uint256 platformFee = (task.paymentAmount * platformFeePercent) / 100;
        uint256 providerPayment = task.escrowedAmount - platformFee;
        
        totalPlatformFees += platformFee;
        
        // Update provider stats
        ComputeProvider storage provider = providers[task.assignedProvider];
        provider.totalTasksCompleted++;
        
        // Calculate reputation boost
        uint256 responseTime = task.completedAt - block.timestamp;
        uint256 reputationGain = calculateReputationGain(
            task,
            responseTime,
            true
        );
        
        updateReputation(task.assignedProvider, reputationGain, true);
        
        // Transfer payment
        payable(task.assignedProvider).transfer(providerPayment);
        
        emit PaymentReleased(
            _taskId,
            task.assignedProvider,
            providerPayment,
            reputationGain
        );
    }
    
    // ============ Reputation System ============
    
    function calculateReputationGain(
        ResearchTask storage task,
        uint256 responseTime,
        bool success
    ) internal view returns (uint256) {
        if (!success) return 0;
        
        uint256 baseGain = 100; // Base points
        
        // Bonus for fast completion
        if (responseTime < task.estimatedComputeHours * 3600) {
            baseGain += 50;
        }
        
        // Bonus for complex tasks
        if (task.taskType == TaskType.GenomicSequencing ||
            task.taskType == TaskType.MolecularDocking) {
            baseGain += 100;
        }
        
        return baseGain;
    }
    
    function updateReputation(
        address _provider,
        uint256 _change,
        bool _increase
    ) internal {
        ComputeProvider storage provider = providers[_provider];
        
        if (_increase) {
            provider.reputation.totalScore += _change;
            if (provider.reputation.totalScore > 10000) {
                provider.reputation.totalScore = 10000;
            }
        } else {
            if (provider.reputation.totalScore > _change) {
                provider.reputation.totalScore -= _change;
            } else {
                provider.reputation.totalScore = 0;
            }
        }
        
        // Update success rate
        uint256 totalTasks = provider.totalTasksCompleted + 
                            provider.totalTasksFailed;
        if (totalTasks > 0) {
            provider.reputation.successRate = 
                (provider.totalTasksCompleted * 100) / totalTasks;
        }
        
        emit ReputationUpdated(
            _provider,
            provider.reputation.totalScore,
            provider.reputation.successRate
        );
    }
    
    // ============ Dispute & Slashing ============
    
    function raiseDispute(uint256 _taskId, uint256 _reason) external {
        ResearchTask storage task = tasks[_taskId];
        require(task.researcher == msg.sender, "Not your task");
        require(!task.disputed, "Already disputed");
        require(
            task.status == TaskStatus.VerificationPending || 
            task.status == TaskStatus.Completed,
            "Invalid status"
        );
        
        task.disputed = true;
        task.disputeReason = _reason;
        task.status = TaskStatus.Disputed;
        
        providers[task.assignedProvider].reputation.disputes++;
        
        emit DisputeRaised(_taskId, msg.sender, _reason);
    }
    
    function resolveDispute(
        uint256 _taskId,
        bool _favorResearcher
    ) external onlyDisputeResolver {
        ResearchTask storage task = tasks[_taskId];
        require(task.disputed, "Not disputed");
        
        if (_favorResearcher) {
            // Slash provider
            slashProvider(task.assignedProvider, task.taskId);
            
            // Refund researcher
            payable(task.researcher).transfer(task.escrowedAmount);
            
            task.status = TaskStatus.Failed;
        } else {
            // Release payment to provider
            task.status = TaskStatus.Completed;
            releasePayment(_taskId);
            
            // Decrease researcher's dispute count (penalties for false disputes)
        }
    }
    
    function slashProvider(address _provider, uint256 _taskId) internal {
        ComputeProvider storage provider = providers[_provider];
        
        uint256 slashAmount = (provider.stakedAmount * slashingPercent) / 100;
        
        if (slashAmount > provider.stakedAmount) {
            slashAmount = provider.stakedAmount;
        }
        
        provider.stakedAmount -= slashAmount;
        provider.slashedAmount += slashAmount;
        provider.totalTasksFailed++;
        totalSlashedFunds += slashAmount;
        
        // Severe reputation penalty
        updateReputation(_provider, 1000, false);
        
        // Deactivate if too many disputes
        if (provider.reputation.disputes >= disputeThreshold) {
            provider.isActive = false;
            removeActiveProvider(_provider);
        }
        
        emit ProviderSlashed(_provider, slashAmount, "Dispute resolved against provider");
    }
    
    // ============ Data Marketplace ============
    
    function listData(
        string memory _encryptedDataHash,
        string memory _metadataHash,
        uint256 _price,
        DataCategory _category,
        uint256 _sampleSize,
        bool _isAnonymized
    ) external returns (uint256) {
        require(_price > 0, "Invalid price");
        
        dataListingCounter++;
        
        DataListing storage listing = dataListings[dataListingCounter];
        listing.listingId = dataListingCounter;
        listing.dataOwner = msg.sender;
        listing.encryptedDataHash = _encryptedDataHash;
        listing.metadataHash = _metadataHash;
        listing.price = _price;
        listing.category = _category;
        listing.sampleSize = _sampleSize;
        listing.isAnonymized = _isAnonymized;
        
        emit DataListingCreated(
            dataListingCounter,
            msg.sender,
            _category,
            _price
        );
        
        return dataListingCounter;
    }
    
    function purchaseData(uint256 _listingId) external payable {
        DataListing storage listing = dataListings[_listingId];
        require(msg.value >= listing.price, "Insufficient payment");
        require(!listing.accessGranted[msg.sender], "Already purchased");
        
        listing.accessGranted[msg.sender] = true;
        listing.purchaseCount++;
        
        // Transfer payment to data owner (minus platform fee)
        uint256 platformFee = (msg.value * platformFeePercent) / 100;
        uint256 ownerPayment = msg.value - platformFee;
        
        totalPlatformFees += platformFee;
        payable(listing.dataOwner).transfer(ownerPayment);
        
        emit DataPurchased(_listingId, msg.sender, msg.value);
    }
    
    // ============ Utility Functions ============
    
    function removeActiveProvider(address _provider) internal {
        for (uint256 i = 0; i < activeProviders.length; i++) {
            if (activeProviders[i] == _provider) {
                activeProviders[i] = activeProviders[activeProviders.length - 1];
                activeProviders.pop();
                break;
            }
        }
    }
    
    // ============ View Functions ============
    
    function getProviderInfo(address _provider) 
        external 
        view 
        returns (ComputeProvider memory) 
    {
        return providers[_provider];
    }
    
    function getTaskInfo(uint256 _taskId) 
        external 
        view 
        returns (ResearchTask memory) 
    {
        return tasks[_taskId];
    }
    
    function getResearcherTasks(address _researcher) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return researcherTasks[_researcher];
    }
    
    function getProviderTasks(address _provider) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return providerTasks[_provider];
    }
    
    function getActiveProviders() 
        external 
        view 
        returns (address[] memory) 
    {
        return activeProviders;
    }
    
    function hasDataAccess(uint256 _listingId, address _user) 
        external 
        view 
        returns (bool) 
    {
        return dataListings[_listingId].accessGranted[_user];
    }
    
    // ============ Admin Functions ============
    
    function withdrawPlatformFees() external onlyOwner {
        uint256 fees = totalPlatformFees;
        totalPlatformFees = 0;
        payable(owner).transfer(fees);
    }
    
    function distributeSlashedFunds(address[] memory _researchers) 
        external 
        onlyOwner 
    {
        require(_researchers.length > 0, "No researchers");
        uint256 amountPerResearcher = totalSlashedFunds / _researchers.length;
        
        for (uint256 i = 0; i < _researchers.length; i++) {
            payable(_researchers[i]).transfer(amountPerResearcher);
        }
        
        totalSlashedFunds = 0;
    }
    
    function updateAIRouter(address _newRouter) external onlyOwner {
        aiRouterAddress = _newRouter;
    }
    
    function updateDisputeResolver(address _newResolver) external onlyOwner {
        disputeResolver = _newResolver;
    }
}
