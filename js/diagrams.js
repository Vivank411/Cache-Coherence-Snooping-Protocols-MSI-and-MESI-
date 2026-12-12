/**
 * Clean academic SVG diagrams for the Theory section:
 * - Multiprocessor Snooping Bus Architecture
 * - MSI State Transition Diagram
 * - MESI State Transition Diagram
 */
(function (global) {
  const VLab = (global.VLab = global.VLab || {});

  VLab.DIAGRAMS = {
    snoopingArchitectureSvg() {
      return `
        <svg viewBox="0 0 720 260" width="720" height="260" role="img" aria-label="Shared-bus snooping multiprocessor architecture">
          <defs>
            <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" fill="#1a4e8a"></path>
            </marker>
          </defs>
          <!-- Processors -->
          <rect x="40" y="20" width="120" height="44" rx="4" fill="#eef5fc" stroke="#1a4e8a" stroke-width="1.5"/>
          <text x="100" y="47" text-anchor="middle" font-size="14" font-weight="600" fill="#143b69">Processor P0</text>

          <rect x="210" y="20" width="120" height="44" rx="4" fill="#eef5fc" stroke="#1a4e8a" stroke-width="1.5"/>
          <text x="270" y="47" text-anchor="middle" font-size="14" font-weight="600" fill="#143b69">Processor P1</text>

          <rect x="380" y="20" width="120" height="44" rx="4" fill="#eef5fc" stroke="#1a4e8a" stroke-width="1.5"/>
          <text x="440" y="47" text-anchor="middle" font-size="14" font-weight="600" fill="#143b69">Processor P2</text>

          <rect x="550" y="20" width="120" height="44" rx="4" fill="#eef5fc" stroke="#1a4e8a" stroke-width="1.5"/>
          <text x="610" y="47" text-anchor="middle" font-size="14" font-weight="600" fill="#143b69">Processor P3</text>

          <!-- Private Caches + Snooping Controllers -->
          <rect x="40" y="86" width="120" height="54" rx="4" fill="#ffffff" stroke="#57606a" stroke-width="1.5"/>
          <text x="100" y="108" text-anchor="middle" font-size="13" font-weight="600" fill="#24292f">Private Cache 0</text>
          <text x="100" y="127" text-anchor="middle" font-size="11.5" fill="#57606a">Snoop Controller</text>

          <rect x="210" y="86" width="120" height="54" rx="4" fill="#ffffff" stroke="#57606a" stroke-width="1.5"/>
          <text x="270" y="108" text-anchor="middle" font-size="13" font-weight="600" fill="#24292f">Private Cache 1</text>
          <text x="270" y="127" text-anchor="middle" font-size="11.5" fill="#57606a">Snoop Controller</text>

          <rect x="380" y="86" width="120" height="54" rx="4" fill="#ffffff" stroke="#57606a" stroke-width="1.5"/>
          <text x="440" y="108" text-anchor="middle" font-size="13" font-weight="600" fill="#24292f">Private Cache 2</text>
          <text x="440" y="127" text-anchor="middle" font-size="11.5" fill="#57606a">Snoop Controller</text>

          <rect x="550" y="86" width="120" height="54" rx="4" fill="#ffffff" stroke="#57606a" stroke-width="1.5"/>
          <text x="610" y="108" text-anchor="middle" font-size="13" font-weight="600" fill="#24292f">Private Cache 3</text>
          <text x="610" y="127" text-anchor="middle" font-size="11.5" fill="#57606a">Snoop Controller</text>

          <!-- CPU-Cache Connectors -->
          <line x1="100" y1="64" x2="100" y2="86" stroke="#1a4e8a" stroke-width="1.5"/>
          <line x1="270" y1="64" x2="270" y2="86" stroke="#1a4e8a" stroke-width="1.5"/>
          <line x1="440" y1="64" x2="440" y2="86" stroke="#1a4e8a" stroke-width="1.5"/>
          <line x1="610" y1="64" x2="610" y2="86" stroke="#1a4e8a" stroke-width="1.5"/>

          <!-- Cache-Bus Connectors -->
          <line x1="100" y1="140" x2="100" y2="174" stroke="#f26522" stroke-width="2"/>
          <line x1="270" y1="140" x2="270" y2="174" stroke="#f26522" stroke-width="2"/>
          <line x1="440" y1="140" x2="440" y2="174" stroke="#f26522" stroke-width="2"/>
          <line x1="610" y1="140" x2="610" y2="174" stroke="#f26522" stroke-width="2"/>

          <!-- Shared Bus -->
          <rect x="30" y="174" width="660" height="24" rx="4" fill="#fff7f2" stroke="#f26522" stroke-width="2"/>
          <text x="360" y="191" text-anchor="middle" font-size="13" font-weight="700" fill="#d95212">Shared Snooping System Bus (BusRd / BusRdX / BusUpgr / Flush)</text>

          <!-- Bus-Memory Connector -->
          <line x1="360" y1="198" x2="360" y2="216" stroke="#1a4e8a" stroke-width="2"/>

          <!-- Main Memory -->
          <rect x="210" y="216" width="300" height="36" rx="4" fill="#eef3f8" stroke="#1a4e8a" stroke-width="1.5"/>
          <text x="360" y="239" text-anchor="middle" font-size="14" font-weight="600" fill="#143b69">Shared Main Memory</text>
        </svg>
      `;
    },

    msiDiagramSvg() {
      return `
        <svg viewBox="0 0 640 250" width="640" height="250" role="img" aria-label="MSI state transition diagram">
          <defs>
            <marker id="msiArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" fill="#1a4e8a"></path>
            </marker>
            <marker id="msiArrowOrange" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" fill="#d95212"></path>
            </marker>
          </defs>

          <!-- States -->
          <circle cx="110" cy="135" r="36" fill="#f3f4f6" stroke="#4b5563" stroke-width="2"/>
          <text x="110" y="132" text-anchor="middle" font-size="17" font-weight="700" fill="#1f2937">I</text>
          <text x="110" y="149" text-anchor="middle" font-size="11" fill="#4b5563">Invalid</text>

          <circle cx="320" cy="58" r="36" fill="#def7ec" stroke="#03543f" stroke-width="2"/>
          <text x="320" y="55" text-anchor="middle" font-size="17" font-weight="700" fill="#03543f">S</text>
          <text x="320" y="72" text-anchor="middle" font-size="11" fill="#03543f">Shared</text>

          <circle cx="530" cy="135" r="36" fill="#fde8e8" stroke="#9b1c1c" stroke-width="2"/>
          <text x="530" y="132" text-anchor="middle" font-size="17" font-weight="700" fill="#9b1c1c">M</text>
          <text x="530" y="149" text-anchor="middle" font-size="11" fill="#9b1c1c">Modified</text>

          <!-- I -> S -->
          <path d="M 140 112 Q 210 66 280 58" fill="none" stroke="#1a4e8a" stroke-width="1.7" marker-end="url(#msiArrow)"/>
          <text x="200" y="68" text-anchor="middle" font-size="11.5" fill="#143b69">PrRd / BusRd</text>

          <!-- S -> I (snoop) -->
          <path d="M 288 78 Q 225 112 148 128" fill="none" stroke="#d95212" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#msiArrowOrange)"/>
          <text x="232" y="119" text-anchor="middle" font-size="11" fill="#d95212">BusRdX, BusUpgr</text>

          <!-- S -> M -->
          <path d="M 356 62 Q 445 72 500 108" fill="none" stroke="#1a4e8a" stroke-width="1.7" marker-end="url(#msiArrow)"/>
          <text x="442" y="68" text-anchor="middle" font-size="11.5" fill="#143b69">PrWr / BusUpgr</text>

          <!-- M -> S (snoop BusRd) -->
          <path d="M 495 122 Q 418 106 355 78" fill="none" stroke="#d95212" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#msiArrowOrange)"/>
          <text x="415" y="114" text-anchor="middle" font-size="11" fill="#d95212">BusRd / Flush</text>

          <!-- I -> M -->
          <path d="M 145 148 Q 320 198 492 148" fill="none" stroke="#1a4e8a" stroke-width="1.7" marker-end="url(#msiArrow)"/>
          <text x="320" y="185" text-anchor="middle" font-size="11.5" fill="#143b69">PrWr / BusRdX</text>

          <!-- M -> I (snoop BusRdX) -->
          <path d="M 498 160 Q 320 232 142 162" fill="none" stroke="#d95212" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#msiArrowOrange)"/>
          <text x="320" y="218" text-anchor="middle" font-size="11" fill="#d95212">BusRdX / Flush</text>

          <!-- Legend -->
          <line x1="30" y1="236" x2="65" y2="236" stroke="#1a4e8a" stroke-width="2"/>
          <text x="72" y="240" font-size="11.5" fill="#24292f">Local processor request (PrRd / PrWr)</text>
          <line x1="320" y1="236" x2="355" y2="236" stroke="#d95212" stroke-width="2" stroke-dasharray="5,3"/>
          <text x="362" y="240" font-size="11.5" fill="#24292f">Snooped remote bus transaction</text>
        </svg>
      `;
    },

    mesiDiagramSvg() {
      return `
        <svg viewBox="0 0 680 300" width="680" height="300" role="img" aria-label="MESI state transition diagram">
          <defs>
            <marker id="mesiArrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" fill="#1a4e8a"></path>
            </marker>
            <marker id="mesiArrowOrange" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" fill="#d95212"></path>
            </marker>
          </defs>

          <!-- States -->
          <circle cx="105" cy="145" r="35" fill="#f3f4f6" stroke="#4b5563" stroke-width="2"/>
          <text x="105" y="142" text-anchor="middle" font-size="17" font-weight="700" fill="#1f2937">I</text>
          <text x="105" y="159" text-anchor="middle" font-size="11" fill="#4b5563">Invalid</text>

          <circle cx="340" cy="58" r="35" fill="#e1effe" stroke="#1e429f" stroke-width="2"/>
          <text x="340" y="55" text-anchor="middle" font-size="17" font-weight="700" fill="#1e429f">E</text>
          <text x="340" y="72" text-anchor="middle" font-size="11" fill="#1e429f">Exclusive</text>

          <circle cx="340" cy="222" r="35" fill="#def7ec" stroke="#03543f" stroke-width="2"/>
          <text x="340" y="219" text-anchor="middle" font-size="17" font-weight="700" fill="#03543f">S</text>
          <text x="340" y="236" text-anchor="middle" font-size="11" fill="#03543f">Shared</text>

          <circle cx="575" cy="145" r="35" fill="#fde8e8" stroke="#9b1c1c" stroke-width="2"/>
          <text x="575" y="142" text-anchor="middle" font-size="17" font-weight="700" fill="#9b1c1c">M</text>
          <text x="575" y="159" text-anchor="middle" font-size="11" fill="#9b1c1c">Modified</text>

          <!-- I -> E (no other copy) -->
          <path d="M 134 122 Q 210 66 302 58" fill="none" stroke="#1a4e8a" stroke-width="1.7" marker-end="url(#mesiArrow)"/>
          <text x="200" y="68" text-anchor="middle" font-size="11" fill="#143b69">PrRd (no other copy) / BusRd</text>

          <!-- I -> S (shared copy exists) -->
          <path d="M 136 168 Q 212 216 302 222" fill="none" stroke="#1a4e8a" stroke-width="1.7" marker-end="url(#mesiArrow)"/>
          <text x="195" y="217" text-anchor="middle" font-size="11" fill="#143b69">PrRd (other copy) / BusRd</text>

          <!-- E -> M (Silent transition!) -->
          <path d="M 374 64 Q 478 74 544 118" fill="none" stroke="#1a4e8a" stroke-width="2.1" marker-end="url(#mesiArrow)"/>
          <text x="476" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#143b69">PrWr / None (Silent E→M)</text>

          <!-- S -> M -->
          <path d="M 376 218 Q 478 206 544 170" fill="none" stroke="#1a4e8a" stroke-width="1.7" marker-end="url(#mesiArrow)"/>
          <text x="478" y="214" text-anchor="middle" font-size="11" fill="#143b69">PrWr / BusUpgr</text>

          <!-- E -> S (snoop BusRd) -->
          <path d="M 340 94 L 340 184" fill="none" stroke="#d95212" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#mesiArrowOrange)"/>
          <text x="346" y="142" text-anchor="start" font-size="11" fill="#d95212">BusRd</text>

          <!-- M -> S (snoop BusRd) -->
          <path d="M 540 154 Q 456 176 378 206" fill="none" stroke="#d95212" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#mesiArrowOrange)"/>
          <text x="462" y="172" text-anchor="middle" font-size="11" fill="#d95212">BusRd / Flush</text>

          <!-- I -> M -->
          <path d="M 142 145 L 536 145" fill="none" stroke="#1a4e8a" stroke-width="1.6" marker-end="url(#mesiArrow)"/>
          <text x="242" y="138" text-anchor="middle" font-size="11" fill="#143b69">PrWr / BusRdX</text>

          <!-- M/S/E -> I on BusRdX (note) -->
          <path d="M 556 178 Q 340 290 124 178" fill="none" stroke="#d95212" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#mesiArrowOrange)"/>
          <text x="340" y="272" text-anchor="middle" font-size="11" fill="#d95212">Snoop BusRdX (from M/E/S → I) or BusUpgr (from S → I)</text>

          <!-- Legend -->
          <line x1="25" y1="290" x2="60" y2="290" stroke="#1a4e8a" stroke-width="2"/>
          <text x="67" y="294" font-size="11.5" fill="#24292f">Local processor request</text>
          <line x1="255" y1="290" x2="290" y2="290" stroke="#d95212" stroke-width="2" stroke-dasharray="5,3"/>
          <text x="297" y="294" font-size="11.5" fill="#24292f">Snooped remote bus transaction</text>
        </svg>
      `;
    },
  };
})(window);
