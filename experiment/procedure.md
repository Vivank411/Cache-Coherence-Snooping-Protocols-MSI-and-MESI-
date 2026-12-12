### Procedure

Follow the steps below to understand and perform the cache-coherence experiment:

1. **Step 1: Initialize the virtual laboratory**  
   Open the Cache Coherence Virtual Lab and navigate to the Simulation section. Familiarize yourself with the processor units, private caches, shared bus, and main memory.

2. **Step 2: Select the coherence protocol**  
   Select MSI or MESI from the protocol selection control. Observe the available cache states and understand their meanings.

3. **Step 3: Configure the processor environment**  
   Configure the number of processors, initially using two processors, P0 and P1. Select a memory address, such as `X`, and initialize its value in main memory.

4. **Step 4: Perform a read operation**  
   Select P0 and perform a Read operation on address `X`. Observe the generated `BusRd` transaction and resulting cache state. Repeat the read operation using P1 and observe how the cache states change.

5. **Step 5: Perform a write operation**  
   Select one processor and perform a Write operation on `X`. Observe whether `BusRdX` or `BusUpgr` is generated. Check whether other processors' cached copies are invalidated.

6. **Step 6: Observe snooping behaviour**  
   Monitor how other cache controllers respond to bus transactions. Observe changes in cache states and any dirty-data transfers.

7. **Step 7: Perform the MESI experiment**  
   Repeat the same read and write operations using MESI. Pay particular attention to the Exclusive state and the silent `E`-to-`M` transition.

8. **Step 8: Compare both protocols**  
   Run identical processor-operation sequences under MSI and MESI. Compare bus transactions, cache-state transitions, cache hits and misses, and write-back activity.

9. **Step 9: Record observations**  
   Record the cache states and bus activities after each operation. Use the generated simulation log to prepare the observation table.

10. **Step 10: Analyze and conclude**  
    Analyze the differences between MSI and MESI and explain how the Exclusive state can reduce unnecessary bus traffic.
