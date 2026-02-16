# Fuvii AI Sales Voice Engine

Production-grade backend logic for a multi-tenant AI sales voice platform.

This engine powers inbound and outbound sales calls for multiple businesses.

---

# Key Capabilities

- inbound sales call handling
- outbound lead generation calls
- multi-tenant architecture
- stage-based sales flow
- demo booking logic
- escalation handling
- provider-agnostic integration

---

# What This Repository Contains

Core business logic engine only.

Includes:

- conversation orchestrator
- sales flow engine
- session management
- intent routing
- booking logic
- escalation logic

---

# What This Repository Does NOT Contain

Integration team must implement:

- telephony integration
- STT integration
- TTS integration
- CRM integration
- calendar integration

Interface contracts are provided in:

src/interfaces/

---

# Architecture

Audio Input
→ Speech-to-Text
→ Conversation Engine
→ Sales Flow
→ Action Layer
→ Text-to-Speech
→ Audio Output

---

# Run Local Demo

npm install
node src/index.js


---

# Integration Instructions

Integration team must implement provider logic inside:

src/interfaces/

Do not modify core engine files.

---

# Production Design Principles

- provider-agnostic
- multi-tenant safe
- deterministic sales flow
- scalable architecture
- integration-ready

---

# Production Safety Features

This engine includes:

- full error handling
- safe fallback responses
- structured logging
- provider abstraction
- session isolation
- campaign tracking

Engine will not crash on integration failures.
