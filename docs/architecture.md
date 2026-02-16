# Production Architecture

This system is a provider-agnostic multi-tenant voice sales engine.

Core components:

- Campaign Manager
- Conversation Orchestrator
- Sales Flow Engine
- Session Manager
- Intent Router
- Action Layer
- Integration Interfaces

External systems connect via interfaces:

- Telephony Provider
- STT Provider
- TTS Provider
- CRM Provider
- Calendar Provider

Design principles:

- Fault tolerant
- Provider agnostic
- Multi-tenant safe
- Scalable
- Deterministic flow
