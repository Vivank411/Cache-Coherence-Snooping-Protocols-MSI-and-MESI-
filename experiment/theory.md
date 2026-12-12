### 1. Introduction to Cache Memory

Cache memory is a small, high-speed memory located close to or within the processor. It stores frequently accessed data and instructions to reduce average memory access time.

Modern processors use multiple levels of cache, commonly L1, L2, and L3.

In a multiprocessor system, each processor may have its own private cache while sharing main memory. This improves performance but introduces a problem when multiple processors access and modify the same memory location.

---

### 2. What is Cache Coherence?

Cache coherence is the mechanism that maintains a consistent view of shared memory across multiple processor caches.

Consider two processors, **P0** and **P1**, both holding a cached copy of memory location **X**. If **P0** modifies **X**, the copy stored in **P1** may become outdated. Without a coherence mechanism, **P1** might continue reading an old value.

Cache-coherence protocols prevent this problem by controlling how cached copies are shared, modified, and invalidated.

---

### 3. Snooping-Based Cache Coherence

Snooping is a cache-coherence mechanism in which each cache controller monitors transactions broadcast on a shared communication bus.

When a processor performs a memory operation, other cache controllers observe the bus transaction and update their cache states when necessary.

Two principal approaches are:

- **Write-invalidate:** Other cached copies are invalidated before a processor modifies a shared block.
- **Write-update:** Other cached copies are updated when a processor modifies a block.

This experiment focuses on **write-invalidate snooping protocols**.

---

### 4. MSI Protocol

MSI is a three-state cache-coherence protocol.

#### MSI Cache States

| State | Name | Meaning |
| :--- | :--- | :--- |
| **M** | Modified | The cache holds the only valid copy of the block, and the copy is dirty. Main memory may contain an older value. |
| **S** | Shared | The cache contains a clean copy. Other processors may also have a copy. |
| **I** | Invalid | The cache line does not contain a valid copy of the requested memory block. |

#### MSI Local Processor Transitions

| Current State | Processor Event | Bus Transaction | Next State |
| :--- | :--- | :--- | :--- |
| I | Read | BusRd | S |
| I | Write | BusRdX | M |
| S | Read | None | S |
| S | Write | BusUpgr | M |
| M | Read | None | M |
| M | Write | None | M |

#### MSI Snooped Bus Transitions

| Observed Bus Transaction | Current State in Snooping Cache | Next State |
| :--- | :--- | :--- |
| BusRd | M | S |
| BusRd | S | S |
| BusRd | I | I |
| BusRdX | M | I |
| BusRdX | S | I |
| BusRdX | I | I |
| BusUpgr | S | I |
| BusUpgr | I | I |

When another processor reads a block held in **Modified** state, the owner must supply or write back dirty data according to the selected system model before the block can be shared.

---

### 5. MESI Protocol

MESI extends MSI by introducing an additional state called **Exclusive**.

#### MESI Cache States

| State | Name | Meaning |
| :--- | :--- | :--- |
| **M** | Modified | The cache holds the only valid dirty copy of the block. |
| **E** | Exclusive | The cache holds the only valid clean copy of the block. Main memory is up to date. |
| **S** | Shared | The cache holds a clean copy that may also exist in other processor caches. |
| **I** | Invalid | The cache line does not contain a valid copy. |

#### MESI Local Processor Transitions

| Current State | Processor Event | Bus Transaction | Next State |
| :--- | :--- | :--- | :--- |
| I | Read, no other cache has a copy | BusRd | E |
| I | Read, another cache has a copy | BusRd | S |
| I | Write | BusRdX | M |
| S | Read | None | S |
| S | Write | BusUpgr | M |
| E | Read | None | E |
| E | Write | None | M |
| M | Read | None | M |
| M | Write | None | M |

#### MESI Snooped Bus Transitions

| Bus Transaction Observed by Another Cache | M | E | S | I |
| :--- | :--- | :--- | :--- | :--- |
| **BusRd** | S | S | S | I |
| **BusRdX** | I | I | I | I |
| **BusUpgr** | Not a legal coexistence with M | Not a legal coexistence with E | I | I |

**Important:** `BusUpgr` is issued by a requester that already holds a Shared copy. A Modified or Exclusive copy cannot legitimately coexist with that requester's Shared copy for the same address under the MESI invariant.

#### Exclusive-State Optimization

When a processor reads a block and no other cache holds a valid copy, MESI can place the block in **Exclusive** state. If that processor subsequently writes the block, it can change locally from **E** to **M** without issuing `BusUpgr`.

This is the central optimization introduced by MESI compared with MSI.

---

### 6. Bus Transactions

| Transaction | Description |
| :--- | :--- |
| **BusRd** | Requests a memory block for reading. |
| **BusRdX** | Requests a block with exclusive write ownership; other cached copies are invalidated. |
| **BusUpgr** | Requests write permission for an already cached Shared block and invalidates other copies. |
| **Flush / Write-back** | Supplies dirty data or writes it back to the memory system. |

The exact timing and destination of dirty-data transfers depend on the bus and memory-system model documented in the simulator.

---

### 7. Difference Between MSI and MESI

| Parameter | MSI | MESI |
| :--- | :--- | :--- |
| Number of states | 3 | 4 |
| Exclusive state | Absent | Present |
| Clean private read | Shared | Exclusive, if no other copy exists |
| Exclusive-to-Modified write | Not applicable | Silent local transition |
| Upgrade overhead | May be required after a Shared read | Avoided for an Exclusive line |
| Complexity | Relatively simple | More complex |

MESI can reduce unnecessary bus transactions by allowing a processor holding an Exclusive clean copy to modify it locally without issuing `BusUpgr`. MESI does not guarantee fewer transactions for every workload.

---

### 8. Example of Cache Coherence

Consider two processors, **P0** and **P1**, accessing the same memory location **X**:

1. P0 reads X.
2. P1 reads X.
3. P0 writes X.
4. P1 reads X again.

Students should observe how the protocols maintain consistency by changing cache states and generating appropriate bus transactions. The actual state transitions and bus events should be explored in the Simulation section.
