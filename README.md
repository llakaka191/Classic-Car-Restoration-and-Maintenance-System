# Classic Car Restoration and Maintenance System

A comprehensive blockchain-based system for managing classic car restoration projects, craftsperson verification, and value certification using Clarity smart contracts.

## Overview

This system provides a decentralized platform for classic car enthusiasts, restoration professionals, and collectors to manage restoration projects with transparency, authentication, and proper documentation.

## Core Features

### 1. Project Management (`restoration-projects.clar`)
- Create and track restoration projects
- Document progress with milestones
- Manage project timelines and budgets
- Link projects to specific vehicles

### 2. Parts Management (`parts-sourcing.clar`)
- Catalog restoration parts and suppliers
- Track part authenticity and provenance
- Manage inventory and pricing
- Coordinate parts sourcing across projects

### 3. Craftsperson Network (`craftsperson-registry.clar`)
- Register qualified restoration professionals
- Verify skills and certifications
- Track work history and ratings
- Manage craftsperson availability

### 4. Authentication & Certification (`vehicle-authentication.clar`)
- Authenticate vehicle identity and history
- Issue restoration certificates
- Verify work quality and completion
- Maintain provenance records

### 5. Insurance & Events (`insurance-coordination.clar`)
- Coordinate with insurance providers
- Manage show participation records
- Track vehicle valuations
- Handle claims and documentation

## Smart Contract Architecture

Each contract is designed to be independent with no cross-contract calls, ensuring maximum security and simplicity.

### Data Types
- **Projects**: Restoration project records with status tracking
- **Parts**: Component catalog with supplier information
- **Craftspeople**: Professional registry with qualifications
- **Vehicles**: Car authentication and certification records
- **Events**: Show participation and insurance coordination

### Key Functions
- Project creation and milestone tracking
- Parts sourcing and inventory management
- Craftsperson registration and verification
- Vehicle authentication and certification
- Insurance coordination and event management

## Getting Started

### Prerequisites
- Clarinet CLI installed
- Node.js and npm for testing
- Basic understanding of Clarity smart contracts

### Installation
\`\`\`bash
npm install
clarinet check
clarinet test
\`\`\`

### Testing
\`\`\`bash
npm test
\`\`\`

## Contract Deployment

Deploy contracts in the following order:
1. `vehicle-authentication.clar`
2. `craftsperson-registry.clar`
3. `parts-sourcing.clar`
4. `restoration-projects.clar`
5. `insurance-coordination.clar`

## Usage Examples

### Creating a Restoration Project
```clarity
(contract-call? .restoration-projects create-project 
  "1967 Mustang Fastback" 
  "Complete frame-off restoration" 
  u50000 
  u365)
