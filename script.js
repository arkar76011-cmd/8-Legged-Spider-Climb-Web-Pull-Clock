const websContainer = document.getElementById('webs-container');
    const animatedGears = [];

    const PITCH_STEP = 17.5;
    const TOOTH_HEIGHT = 8.5;
    const BASE_TEETH_PER_SEC = 0.25;

    function buildGear({ cx, cy, teeth, rings, spokes, opacity = 0.25, dir = 1, phaseDeg = 0 }) {
      const pitchR = (teeth * PITCH_STEP) / (Math.PI * 2);
      const outerR = pitchR + TOOTH_HEIGHT * 0.55;
      const innerR = pitchR - TOOTH_HEIGHT * 0.45;

      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('stroke', `rgba(225, 228, 232, ${opacity})`);

      let gearPath = '';
      const step = (Math.PI * 2) / teeth;

      for (let i = 0; i < teeth; i++) {
        const a0 = i * step;
        const a1 = a0 + step * 0.20;
        const a2 = a0 + step * 0.48;
        const a3 = a0 + step * 0.68;

        const p0x = Math.cos(a0) * innerR;
        const p0y = Math.sin(a0) * innerR;
        const p1x = Math.cos(a1) * outerR;
        const p1y = Math.sin(a1) * outerR;
        const p2x = Math.cos(a2) * outerR;
        const p2y = Math.sin(a2) * outerR;
        const p3x = Math.cos(a3) * innerR;
        const p3y = Math.sin(a3) * innerR;

        gearPath += (i === 0 ? `M ${p0x.toFixed(2)} ${p0y.toFixed(2)} ` : `L ${p0x.toFixed(2)} ${p0y.toFixed(2)} `);
        gearPath += `L ${p1x.toFixed(2)} ${p1y.toFixed(2)} L ${p2x.toFixed(2)} ${p2y.toFixed(2)} L ${p3x.toFixed(2)} ${p3y.toFixed(2)} `;
      }
      gearPath += 'Z';

      const gearEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      gearEl.setAttribute('d', gearPath);
      g.appendChild(gearEl);

      const webMaxR = innerR * 0.94;
      for (let r = 1; r <= rings; r++) {
        const rad = (webMaxR / rings) * r;
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', 0);
        circle.setAttribute('cy', 0);
        circle.setAttribute('r', rad.toFixed(2));
        g.appendChild(circle);
      }

      for (let s = 0; s < spokes; s++) {
        const angle = (Math.PI * 2 / spokes) * s;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', 0);
        line.setAttribute('y1', 0);
        line.setAttribute('x2', (Math.cos(angle) * webMaxR).toFixed(2));
        line.setAttribute('y2', (Math.sin(angle) * webMaxR).toFixed(2));
        g.appendChild(line);
      }

      websContainer.appendChild(g);

      const degPerSec = dir * (BASE_TEETH_PER_SEC * (360 / teeth));
      animatedGears.push({ el: g, cx, cy, phaseDeg, degPerSec });
      return { cx, cy, teeth, pitchR, dir, phaseDeg };
    }

    function normDeg(deg) {
      return ((deg % 360) + 360) % 360;
    }

    function attachGear(parent, contactAngleDeg, teeth, rings, spokes, opacity = 0.25) {
      const childPitchR = (teeth * PITCH_STEP) / (Math.PI * 2);
      const centerDist = parent.pitchR + childPitchR;
      const rad = (contactAngleDeg * Math.PI) / 180;

      const cx = parent.cx + Math.cos(rad) * centerDist;
      const cy = parent.cy + Math.sin(rad) * centerDist;
      const dir = -parent.dir;

      const pStepDeg = 360 / parent.teeth;
      const cStepDeg = 360 / teeth;

      const pLocal = normDeg(contactAngleDeg - parent.phaseDeg);
      const pToothIdx = Math.floor(pLocal / pStepDeg);
      const pFrac = (pLocal - pToothIdx * pStepDeg) / pStepDeg;

      const cValleyCenterLocal = 0.84 * cStepDeg;
      const desiredChildWorldAngle = normDeg(contactAngleDeg + 180);
      const tipOffsetDeg = (pFrac - 0.34) * pStepDeg * (cStepDeg / pStepDeg);
      const phaseDeg = normDeg(desiredChildWorldAngle - cValleyCenterLocal + tipOffsetDeg);

      return buildGear({ cx, cy, teeth, rings, spokes, opacity, dir, phaseDeg });
    }

    const leftGear   = buildGear({ cx: 330, cy: 230, teeth: 24, rings: 4, spokes: 12, opacity: 0.26, dir: 1, phaseDeg: 0 });
    const topGear    = attachGear(leftGear, -52, 14, 3, 10, 0.26);
    const rightGear  = attachGear(topGear,   48, 24, 4, 12, 0.26);
    const botLeft    = attachGear(leftGear,  76, 13, 3, 10, 0.24);
    const botRight   = attachGear(rightGear, 112, 20, 4, 12, 0.26);

    buildGear({ cx: 535, cy: 105, teeth: 26, rings: 4, spokes: 14, opacity: 0.11, dir: -1, phaseDeg: 4 });
    buildGear({ cx: 265, cy: 380, teeth: 24, rings: 4, spokes: 12, opacity: 0.11, dir: 1, phaseDeg: 9 });

    const numbersContainer = document.getElementById('numbers-container');
    const numAngles = {
      12: { x: 50, y: 11, r: -4 },
      1:  { x: 64, y: 15, r: 8 },
      2:  { x: 74, y: 28, r: 6 },
      3:  { x: 77, y: 48, r: -3 },
      4:  { x: 73, y: 69, r: 10 },
      5:  { x: 63, y: 84, r: -6 },
      6:  { x: 50, y: 90, r: -8 },
      7:  { x: 37, y: 84, r: 7 },
      8:  { x: 27, y: 69, r: -5 },
      9:  { x: 23, y: 48, r: 6 },
      10: { x: 27, y: 28, r: -8 },
      11: { x: 37, y: 15, r: 5 }
    };

    for (let n = 1; n <= 12; n++) {
      const el = document.createElement('div');
      el.className = 'num';
      el.textContent = n;
      el.style.left = `${numAngles[n].x}%`;
      el.style.top = `${numAngles[n].y}%`;
      el.style.setProperty('--r', `${numAngles[n].r}deg`);
      numbersContainer.appendChild(el);
    }

    const spiderActor = document.getElementById('spider-actor');
    const tetherGroup = document.getElementById('tether-group');
    const tetherLeft  = document.getElementById('tether-left');
    const tetherMid   = document.getElementById('tether-mid');
    const tetherRight = document.getElementById('tether-right');
    const tetherSnare = document.getElementById('tether-snare');
    const fangL       = document.getElementById('fang-l');
    const fangR       = document.getElementById('fang-r');

    const legL1 = document.getElementById('leg-l1');
    const legR1 = document.getElementById('leg-r1');
    const legL2 = document.getElementById('leg-l2');
    const legR2 = document.getElementById('leg-r2');
    const legL3 = document.getElementById('leg-l3');
    const legR3 = document.getElementById('leg-r3');
    const legL4 = document.getElementById('leg-l4');
    const legR4 = document.getElementById('leg-r4');

    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
    function easeInOutBack(t) {
      const c1 = 1.70158;
      const c2 = c1 * 1.525;
      return t < 0.5
        ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2
        : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2;
    }

    function updateSpiderAction(elapsedSec) {
      const cycle = elapsedSec % 20.0; 
      let dy = 0;
      let dx = 0;
      let gaitPhase = 0;
      let gaitAmp = 0;
      let dragAngle = 0;
      let fangOpen = 0;
      let webReach = 0;
      let webOpacity = 0;
      let tautness = 0;

      if (cycle < 16.8) {
        dy = 0;
        if (cycle > 8.0 && cycle < 8.6) {
          fangOpen = Math.sin(((cycle - 8.0) / 0.6) * Math.PI) * 10;
        }
      } else if (cycle < 17.85) {
        const p = (cycle - 16.8) / 1.05;
        const eased = easeOutCubic(p);
        dy = -132 * eased;
        dx = Math.sin(p * Math.PI * 8) * 3.8 * (1 - p * 0.3);
        gaitPhase = p * Math.PI * 16;
        gaitAmp = 1;
        fangOpen = Math.sin(p * Math.PI) * 22;
      } else if (cycle < 18.25) {
        const p = (cycle - 17.85) / 0.4;
        dy = -132 - Math.sin(p * Math.PI) * 6;
        gaitPhase = p * Math.PI * 8;
        gaitAmp = 0.85;
        fangOpen = 24;
        webReach = easeOutCubic(p);
        webOpacity = Math.min(1, p * 2.5);
        tautness = 0.25;
      } else if (cycle < 19.3) {
        const p = (cycle - 18.25) / 1.05;
        const pull = easeInOutBack(p);
        dy = -132 * (1 - pull);
        dragAngle = Math.sin(p * Math.PI) * 20;
        gaitPhase = p * Math.PI * 6;
        gaitAmp = 0.35 * (1 - p);
        fangOpen = 18 * (1 - p);
        webReach = 1;
        webOpacity = 1;
        tautness = 1;
      } else {
        const p = (cycle - 19.3) / 0.7;
        dy = Math.sin(p * Math.PI * 2) * 3 * (1 - p);
        webReach = 1 - p;
        webOpacity = 1 - p;
        tautness = 0.5;
      }

      const sx = 400 + dx;
      const sy = 250 + dy;

      spiderActor.setAttribute('transform', `translate(${sx.toFixed(2)} ${sy.toFixed(2)})`);
      fangL.setAttribute('transform', `rotate(${(-fangOpen).toFixed(1)} -5 -18)`);
      fangR.setAttribute('transform', `rotate(${fangOpen.toFixed(1)} 5 -18)`);

      const w1 = Math.sin(gaitPhase) * 24 * gaitAmp;
      const w2 = Math.sin(gaitPhase + Math.PI * 0.5) * 24 * gaitAmp;
      const w3 = Math.sin(gaitPhase + Math.PI) * 24 * gaitAmp;
      const w4 = Math.sin(gaitPhase + Math.PI * 1.5) * 24 * gaitAmp;

      legL1.setAttribute('transform', `rotate(${(w1 + dragAngle).toFixed(1)} -5 -14)`);
      legR1.setAttribute('transform', `rotate(${(-w3 - dragAngle).toFixed(1)} 5 -14)`);

      legL2.setAttribute('transform', `rotate(${(w2 + dragAngle * 0.9).toFixed(1)} -7 -7)`);
      legR2.setAttribute('transform', `rotate(${(-w4 - dragAngle * 0.9).toFixed(1)} 7 -7)`);

      legL3.setAttribute('transform', `rotate(${(w3 + dragAngle * 0.8).toFixed(1)} -7 2)`);
      legR3.setAttribute('transform', `rotate(${(-w1 - dragAngle * 0.8).toFixed(1)} 7 2)`);

      legL4.setAttribute('transform', `rotate(${(w4 + dragAngle * 0.7).toFixed(1)} -5 11)`);
      legR4.setAttribute('transform', `rotate(${(-w2 - dragAngle * 0.7).toFixed(1)} 5 11)`);

      if (webOpacity > 0.01 && dy < -4) {
        tetherGroup.setAttribute('opacity', webOpacity.toFixed(3));

        const targetY = 250 + dy * webReach;
        const targetX = 400 + dx * webReach;
        const midY = (250 + targetY) * 0.5;
        const slack = (1 - tautness) * 26;

        tetherMid.setAttribute('d', `M 400 250 Q ${(400 + slack * 0.3).toFixed(1)} ${midY.toFixed(1)}, ${targetX.toFixed(1)} ${(targetY + 14).toFixed(1)}`);
        tetherLeft.setAttribute('d', `M 392 250 Q ${(382 - slack).toFixed(1)} ${midY.toFixed(1)}, ${(targetX - 13).toFixed(1)} ${(targetY + 6).toFixed(1)}`);
        tetherRight.setAttribute('d', `M 408 250 Q ${(418 + slack).toFixed(1)} ${midY.toFixed(1)}, ${(targetX + 13).toFixed(1)} ${(targetY + 6).toFixed(1)}`);

        tetherSnare.setAttribute('cx', targetX.toFixed(1));
        tetherSnare.setAttribute('cy', (targetY + 8).toFixed(1));
        tetherSnare.setAttribute('opacity', webReach > 0.85 ? ((webReach - 0.85) / 0.15).toFixed(2) : '0');
      } else {
        tetherGroup.setAttribute('opacity', '0');
      }
    }

    const hourHand = document.getElementById('hour-hand');
    const minuteHand = document.getElementById('minute-hand');
    const secondHand = document.getElementById('second-hand');
    const startTime = performance.now();

    function animate(nowMs) {
      const elapsedSec = (nowMs - startTime) / 1000;

      for (let i = 0; i < animatedGears.length; i++) {
        const g = animatedGears[i];
        const angle = g.phaseDeg + elapsedSec * g.degPerSec;
        g.el.setAttribute('transform', `translate(${g.cx.toFixed(2)} ${g.cy.toFixed(2)}) rotate(${angle.toFixed(3)})`);
      }

      updateSpiderAction(elapsedSec);

      const now = new Date();
      const ms = now.getMilliseconds();
      const sec = now.getSeconds() + ms / 1000;
      const min = now.getMinutes() + sec / 60;
      const hr = (now.getHours() % 12) + min / 60;

      hourHand.style.transform = `rotate(${hr * 30}deg)`;
      minuteHand.style.transform = `rotate(${min * 6}deg)`;
      secondHand.style.transform = `rotate(${sec * 6}deg)`;

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
