import { InteractionState } from '../redux/interactionSlice';

const WORD_NUM: Record<string, number> = {
  one: 1, two: 2, three: 3, four: 4, five: 5,
  six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
};

export const parseInteractionText = (
  rawText: string,
  currentState: InteractionState
): Partial<InteractionState> => {
  const t = rawText.trim();
  const lo = t.toLowerCase();
  const result: Partial<InteractionState> = {};

  // ── Detect correction intent ──
  const correctionPatterns = [
    /actually/i, /change the/i, /it was (a |an )?(phone|video|email|meeting|conference)/i,
    /doctor.?s? name is/i, /not a meeting/i, /instead/i,
  ];
  const isCorrection = correctionPatterns.some(p => p.test(t));

  // ── Direct field commands (e.g. "Topics: Tablet", "Attendees: John") ──
  const directField = lo.match(/^(topics?|attendees?|outcome|summary|follow.?up|materials?|samples?|sentiment|hcp|name|type|date|time)\s*[:\-]\s*(.+)/i);
  if (directField) {
    const field = directField[1].toLowerCase();
    const val = directField[2].trim();

    if (field.startsWith('topic')) {
      result.topicsDiscussed = currentState.topicsDiscussed
        ? `${currentState.topicsDiscussed}, ${val}` : val;
      return result;
    }
    if (field.startsWith('attendee')) { result.attendees = val; return result; }
    if (field.startsWith('outcome')) { result.outcomes = val; return result; }
    if (field.startsWith('summary')) { result.summary = val; return result; }
    if (field.startsWith('follow')) { result.followUpActions = val; result.followUpRequired = true; return result; }
    if (field.startsWith('material')) {
      result.materialsShared = [...new Set([...(currentState.materialsShared || []), val])];
      return result;
    }
    if (field.startsWith('sample')) {
      result.samplesDistributed = [...new Set([...(currentState.samplesDistributed || []), val])];
      return result;
    }
    if (field.startsWith('sentiment')) {
      if (/positive/i.test(val)) result.sentiment = 'Positive';
      else if (/negative/i.test(val)) result.sentiment = 'Negative';
      else if (/neutral/i.test(val)) result.sentiment = 'Neutral';
      return result;
    }
    if (field === 'hcp' || field === 'name') { result.hcpName = val; return result; }
    if (field === 'type') { result.interactionType = val; return result; }
  }

  // ── Also handle "add X to topics/attendees/materials" ──
  const addToField = lo.match(/(?:add|include|also)\s+(.+?)\s+(?:to|in|under)\s+(topics?|attendees?|materials?|samples?)/i);
  if (addToField) {
    const val = addToField[1].trim();
    const field = addToField[2].toLowerCase();
    if (field.startsWith('topic')) {
      result.topicsDiscussed = currentState.topicsDiscussed
        ? `${currentState.topicsDiscussed}, ${val}` : val;
    } else if (field.startsWith('attendee')) {
      result.attendees = currentState.attendees
        ? `${currentState.attendees}, ${val}` : val;
    } else if (field.startsWith('material')) {
      result.materialsShared = [...new Set([...(currentState.materialsShared || []), val])];
    } else if (field.startsWith('sample')) {
      result.samplesDistributed = [...new Set([...(currentState.samplesDistributed || []), val])];
    }
    return result;
  }

  // ================================================================
  // 1. HCP NAME
  // ================================================================
  const hcpPat = [
    /\b(?:Dr\.?|Doctor)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/,
    /(?:met|met with|visited|saw|spoke(?:\s+to)?|talked\s+to)\s+(?:Dr\.?\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/,
    /doctor.?s?\s+name\s+is\s+(?:Dr\.?\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
    /name\s+is\s+(?:Dr\.?\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
    /(?:actually|it)\s+was\s+(?:Dr\.?\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i,
  ];
  for (const pat of hcpPat) {
    const m = t.match(pat);
    if (m) { result.hcpName = `Dr. ${m[1].trim()}`; break; }
  }

  // ================================================================
  // 2. HOSPITAL
  // ================================================================
  const hospitalMatch = t.match(/at\s+([A-Z][a-zA-Z\s]+(?:Hospital|Clinic|Centre|Center|Medical|Institute))/);
  if (hospitalMatch) result.hospital = hospitalMatch[1].trim();

  // ================================================================
  // 3. INTERACTION TYPE
  // ================================================================
  if (/phone\s*call|called|over\s+the\s+phone|telephonic/i.test(t)) result.interactionType = 'Phone Call';
  else if (/video\s*call|zoom|teams|virtual|online\s+meeting/i.test(t)) result.interactionType = 'Video Call';
  else if (/\bsent\s+an?\s+email|via\s+email|emailed\b/i.test(t)) result.interactionType = 'Email';
  else if (/\bconference\b/i.test(t)) result.interactionType = 'Conference';
  else if (/\b(?:met|meeting|visited|face.to.face|in.person)\b/i.test(t)) result.interactionType = 'Meeting';

  // ================================================================
  // 4. DATE
  // ================================================================
  const today = new Date();
  if (/\btoday\b/i.test(t)) {
    result.interactionDate = today.toISOString().split('T')[0];
  } else if (/\byesterday\b/i.test(t)) {
    const d = new Date(today); d.setDate(d.getDate() - 1);
    result.interactionDate = d.toISOString().split('T')[0];
  } else {
    const dp1 = t.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Z][a-z]+)\s+(\d{4})/);
    const dp2 = t.match(/([A-Z][a-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/);
    const months = ['january','february','march','april','may','june','july','august','september','october','november','december'];
    if (dp1) {
      const mi = months.findIndex(m => m.startsWith(dp1[2].toLowerCase())) + 1;
      if (mi > 0) result.interactionDate = `${dp1[3]}-${String(mi).padStart(2,'0')}-${dp1[1].padStart(2,'0')}`;
    } else if (dp2) {
      const mi = months.findIndex(m => m.startsWith(dp2[1].toLowerCase())) + 1;
      if (mi > 0) result.interactionDate = `${dp2[3]}-${String(mi).padStart(2,'0')}-${dp2[2].padStart(2,'0')}`;
    }
  }

  // ================================================================
  // 5. TIME
  // ================================================================
  const tp = t.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i);
  if (tp) {
    let h = parseInt(tp[1]); const m = tp[2] || '00'; const ap = tp[3].toLowerCase();
    if (ap === 'pm' && h < 12) h += 12; if (ap === 'am' && h === 12) h = 0;
    result.interactionTime = `${String(h).padStart(2,'0')}:${m}`;
  }

  // ================================================================
  // 6. TOPICS DISCUSSED — extract only topic keywords, not raw text
  // ================================================================
  const topicPat = t.match(/(?:discussed|talked about|covered|spoke about|went over)\s+([^.]+)/i);
  if (topicPat) {
    const extracted = topicPat[1].trim().replace(/\s+and\s+/g, ', ');
    result.topicsDiscussed = isCorrection ? extracted
      : currentState.topicsDiscussed ? `${currentState.topicsDiscussed}, ${extracted}` : extracted;
  }

  // ================================================================
  // 7. MATERIALS SHARED
  // ================================================================
  const matList: string[] = [];
  if (/visual\s*aid/i.test(t)) matList.push('Visual Aid');
  if (/clinical\s*stud/i.test(t)) matList.push('Clinical Study');
  if (/brochure/i.test(t)) matList.push((/email/i.test(t)) ? 'Product Brochure (Email)' : 'Product Brochure');
  if (/detail\s*aid/i.test(t)) matList.push('Detail Aid');
  if (/flyer|leaflet/i.test(t)) matList.push('Flyer');
  if (/slide|presentation/i.test(t)) matList.push('Presentation');
  if (/shared\s+(?:a\s+)?(\w[\w\s]*?)(?:\.|,|$)/i.test(t) && matList.length === 0) {
    const sm = t.match(/shared\s+(?:a\s+)?(\w[\w\s]*?)(?:\.|,|$)/i);
    if (sm) matList.push(sm[1].trim());
  }
  if (matList.length > 0) {
    result.materialsShared = isCorrection ? matList
      : [...new Set([...(currentState.materialsShared || []), ...matList])];
  }

  // ================================================================
  // 8. SAMPLES DISTRIBUTED
  // ================================================================
  const sp = t.match(/(?:gave|distributed|provided|handed out)\s+(\w+)\s+(sample\s*kits?|physician\s*samples?|samples?)/i);
  if (sp) {
    const rawQ = sp[1].toLowerCase();
    const qty = WORD_NUM[rawQ] ?? (parseInt(rawQ) || rawQ);
    const typ = sp[2].split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
    const ss = `${qty} ${typ}`;
    result.samplesDistributed = isCorrection ? [ss]
      : [...new Set([...(currentState.samplesDistributed || []), ss])];
  }

  // ================================================================
  // 9. ATTENDEES
  // ================================================================
  const ap = t.match(/(?:along with|accompanied by|attended by)\s+([A-Z][\w\s,]+)/i);
  if (ap) result.attendees = ap[1].trim();

  // ================================================================
  // 10. SENTIMENT
  // ================================================================
  if (/\bpositive\b|very\s+receptive|enthusiastic|interested|happy/i.test(t)) result.sentiment = 'Positive';
  if (/\bnegative\b|resistant|reluctant|dismissive|unhappy/i.test(t)) result.sentiment = 'Negative';
  if (/\bneutral\b|indifferent/i.test(t)) result.sentiment = 'Neutral';

  // ================================================================
  // 11. OUTCOMES
  // ================================================================
  const op = t.match(/(?:(?:she|he|they|doctor)\s+(?:agreed to|decided to|will|plans to|committed to)|outcome[:\s]+)([^.]+)/i);
  if (op) result.outcomes = op[1].trim();

  // ================================================================
  // 12. FOLLOW-UP
  // ================================================================
  const fp = t.match(/follow.?up\s+(?:in|on|by|next)?\s*([^.,]+)/i);
  if (fp || /next\s+week/i.test(t) || /next\s+month/i.test(t)) {
    result.followUpRequired = true;
    if (fp) {
      result.followUpActions = `Follow up ${fp[1].trim()}`;
      const fd = new Date(today);
      const iw = fp[1].match(/(\d+)\s*week/i);
      const id = fp[1].match(/(\d+)\s*day/i);
      const im = fp[1].match(/(\d+)\s*month/i);
      if (iw) fd.setDate(fd.getDate() + parseInt(iw[1]) * 7);
      else if (id) fd.setDate(fd.getDate() + parseInt(id[1]));
      else if (im) fd.setMonth(fd.getMonth() + parseInt(im[1]));
      else if (/next\s+week/i.test(t)) fd.setDate(fd.getDate() + 7);
      result.followUpDate = fd.toISOString().split('T')[0];
    }
  }

  // ================================================================
  // 13. SUMMARY
  // ================================================================
  const who = result.hcpName || currentState.hcpName;
  const where = result.hospital || currentState.hospital;
  const type = result.interactionType || currentState.interactionType;
  const topics = result.topicsDiscussed || currentState.topicsDiscussed;
  if (who || type) {
    const parts: string[] = [];
    if (type) parts.push(type);
    if (who) parts.push(`with ${who}`);
    if (where) parts.push(`at ${where}`);
    if (topics) parts.push(`Topics: ${topics}`);
    result.summary = parts.join(' ');
  }

  return result;
};
