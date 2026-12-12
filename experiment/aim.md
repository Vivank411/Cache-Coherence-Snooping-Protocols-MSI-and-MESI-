## Cache Coherence: Snooping Protocols (MSI and MESI)

### Aim

To study and understand cache coherence in shared-memory multiprocessor systems using snooping-based write-invalidate protocols, particularly **MSI** (Modified, Shared, Invalid) and **MESI** (Modified, Exclusive, Shared, Invalid).

The experiment aims to simulate cache read and write operations performed by multiple processors, observe cache-state transitions, understand bus transactions and invalidation mechanisms, and compare the performance characteristics of MSI and MESI protocols.

### Learning Objectives

After completing this experiment, students should be able to:

1. Understand the need for cache coherence in shared-memory multiprocessor systems.
2. Explain the working principles of snooping-based cache-coherence protocols.
3. Identify and explain the MSI and MESI cache states.
4. Observe state transitions during processor read and write operations.
5. Understand `BusRd`, `BusRdX`, and `BusUpgr` transactions.
6. Study cache invalidation and dirty-data write-back.
7. Explain the role of the Exclusive state in MESI.
8. Compare MSI and MESI in terms of bus transactions and coherence overhead.

### Expected Outcome

Students will be able to explain and simulate cache-coherence operations in a multiprocessor environment and identify the differences between MSI and MESI protocols.
