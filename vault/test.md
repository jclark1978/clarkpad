# J&J Snack Foods – FortiPAM Discovery Summary
**Date:** 11/19/2025  
**Topic:** FortiPAM requirements and Delinea replacement  

## Attendees

### J&J Snack Foods
- Bryan Galvan – Systems Administration Manager  
- Charles Johnson – IT Manager  
- Paul Schwartzkopf – Systems Administrator  
- Tyler Smallwood – Systems Administrator  
- Yitbarek Teklemariam – Systems Team  
- Mike Skreczowski – Network  

### Fortinet
- Jeff Clark – Systems Engineer  
- John Quinn – Account Manager  

---

## Current Situation

### Existing / Prior Solution: Delinea (Secret Server / PAM)
- Purchased for two primary reasons:  
  1. Privileged Access Management (PAM).  
  2. Secret Server as a password manager (LastPass replacement).  
- Implementation challenges:  
  - Nearly a year to configure.  
  - Documentation scattered and inconsistent.  
  - Troubleshooting required frequent back-and-forth with CDW and Delinea.  
  - Not user-friendly enough to deploy as a full password manager.  
- Current state:  
  - PAM was never fully rolled out.  
  - Team reverted to LastPass.  
  - Delinea viewed internally as a failed project.

### Current Direction
- PAM and password management now treated as two separate needs.  
- J&J focuses on PAM replacement only.  
- Other solutions will be evaluated for credential/password management.

---

## Environment & Access Patterns

### User Populations
- ~30 users today, growing.  
- Primary users: Systems Team, ERP Team, contractors.

### Devices
- Mix of J&J‑managed laptops and contractor-owned devices.

### Access Types
- RDP to servers.  
- Some web applications.  
- Contractors currently connect via VPN.  
- Desired future: controlled access without requiring a full VPN tunnel.

### Server Counts
- Systems Team: 200–300 servers.  
- ERP/Consultants: ~60 servers.

---

## Identity, MFA, and Integration Points

- Azure Entra ID for identity and MFA.  
- NPS RADIUS with Entra NPS Extension.  
- FortiClient sometimes uses direct Entra MFA.  
- Delinea integration existed but was slow and poorly documented.

---

## Key Requirements for FortiPAM

### Functional Requirements
- Privileged session access for RDP and web applications.  
- Break glass capability.  
- Session recording and over-the-shoulder monitoring.  
- Detailed auditing and logs (who, what, when).  
- Credential rotation, storage, and least-privilege enforcement.

### User / Device Requirements
- Must support corporate and contractor devices.

### Integration Requirements
- Clean integration with Azure Entra ID + NPS + MFA.  
- Clear documentation to avoid Delinea-like troubleshooting cycles.

### Deployment Preferences
- Open to cloud or on-prem.  
- Leaning cloud if requirements are met.

---

## Definition of Success
J&J will consider FortiPAM successful if it:
1. Deploys cleanly without extended configuration cycles.  
2. Integrates smoothly with Azure MFA/NPS.  
3. Provides high-quality session auditability.  
4. Eliminates shared passwords in practice.  
5. Can be operated and maintained by the Systems Team.

---

## FortiPAM Positioning

### Why FortiPAM for J&J?
- Reduces credential compromise risk.  
- Centralized audit trails and session recordings.  
- Real-time privileged session oversight.  
- Strong controls for contractor and third‑party access.

---

## FortiPAM POC / Licensing Status

- POC includes 10 seats for two months.  
- Includes FortiClient VRS agent.  
- FortiPAM image deployed and configured.  
- Trial license expired.  
- Registration code: **9476BX696717**.  
- License registration completed.  
- Demo lab access and documentation sent.

---

## Next Steps & Action Items

| Item | Owner | Status |
|------|-------|--------|
| Register FortiPAM license | Jeff (with Tom) | DONE |
| Provide demo documentation | Jeff | DONE |
| Apply FortiPAM license in environment | J&J Systems Team | PENDING |
| Test use cases (RDP, web, logging, MFA) | J&J Teams | PENDING |
| Schedule deep dive with FortiPAM expert | Jeff | Scheduled for Dec 2 |
| Define POC success criteria | Jeff + J&J | OPEN |
