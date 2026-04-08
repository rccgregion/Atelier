
# Atelier Nova Security Protocol v1.0 (Internal)

## 1. Authentication & API Safety
- **Key Management**: All Gemini and Veo API keys are managed via environment variables (`process.env.API_KEY`). No keys are persisted in local storage or client-side code.
- **Session Isolation**: Every request to the `Factory Connect` dashboard must verify the JWT owner matches the requested `ProductionOrder.id`.

## 2. Injection & Data Integrity
- **XSS Prevention**: All model outputs and search grounding snippets are passed through `SecurityService.sanitize()` before being injected into the DOM.
- **Prompt Injection**: System instructions are hardened with "Negative Constraints" to prevent users from overriding core business logic via agent chat.

## 3. Business Logic (Logic Guard)
- **State Integrity**: `services/logicGuard.ts` enforces that production orders cannot skip the "Sampling" phase, preventing bypass of quality control.
- **Economic Safety**: High-cost models (Gemini Pro/Veo) require user-selected keys to prevent project budget exhaustion attacks.

## 4. Vulnerability Disclosure
- Security vulnerabilities should be reported to `security@ateliernova.com`. 
- **Critical**: Do not document active exploits in the public `CHANGELOG.md`.

## 5. Third-Party Audits
- All dependencies are audited via `npm audit` on every CI/CD run.
- ESM imports are pinned to specific versions to prevent supply chain poisoning.
