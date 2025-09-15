require('dotenv').config();
const { CallAIApi } = require("../../../libraries/ai.service");
const systemPrompt = require('./prompt.service')
const { parse } = require('node-html-parser');
const Grammar = {};


Grammar.correct_text = async (request, callback) => {
  const response = {
    data: { correctedText: '' },
    message: '',
    status: '1',
  };
 
  // let html = request.text;
    // let html = `<b><i><u>appale</u></i></b>`;
  // let html = `${request.text}`;
//   let html = `<h3 data-start="105" data-end="153">📌 Angular Developer – Recruitment Details</h3>
// <p data-start="155" data-end="189"><strong data-start="155" data-end="169">Job Title:</strong> Angular Developer</p>
// <p data-start="191" data-end="235"><strong data-start="191" data-end="204">Location:</strong> [specifi City/remot/hibrid]</p>
// <p data-start="237" data-end="269"><strong data-start="237" data-end="257">Employment Type:</strong> Full-time</p>
// <p data-start="271" data-end="333"><strong data-start="271" data-end="295">Experience Required:</strong> 1–5 years (depending on role level)</p>
// <hr data-start="335" data-end="338">
// <h3 data-start="340" data-end="365">🛠 resposibiliti</h3>
// <ul data-start="366" data-end="810">
// <li data-start="366" data-end="433">
// <p data-start="368" data-end="433">Develop responsive and scalable web applications using Angular.</p>
// </li>
// <li data-start="434" data-end="487">
// <p data-start="436" data-end="487">Build reusable components, modules, and services.</p>
// </li>
// <li data-start="488" data-end="541">
// <p data-start="490" data-end="541">Integrate REST APIs and manage state effectively.</p>
// </li>
// <li data-start="542" data-end="610">
// <p data-start="544" data-end="610">Ensure cross-browser compatibility and optimize app performance.</p>
// </li>
// <li data-start="611" data-end="682">
// <p data-start="613" data-end="682">Collaborate with backend developers, UI/UX designers, and QA teams.</p>
// </li>
// <li data-start="683" data-end="732">
// <p data-start="685" data-end="732">Write clean, maintainable, and testable code.</p>
// </li>
// <li data-start="733" data-end="810">
// <p data-start="735" data-end="810">Stay updated with the latest Angular versions and front-end technologies.</p>
// </li>
// </ul>
// <hr data-start="812" data-end="815">
// <h3 data-start="817" data-end="841">🎯 Required Skills</h3>
// <ul data-start="842" data-end="1232">
// <li data-start="842" data-end="879">
// <p data-start="844" data-end="879">Proficiency in <strong data-start="859" data-end="876">Angular (v8+)</strong>.</p>
// </li>
// <li data-start="880" data-end="950">
// <p data-start="882" data-end="950">Strong knowledge of <strong data-start="902" data-end="947">TypeScript, JavaScript, HTML5, CSS3, SCSS</strong>.</p>
// </li>
// <li data-start="951" data-end="1012">
// <p data-start="953" data-end="1012">Experience with <strong data-start="969" data-end="1009">RxJS, Observables, and Angular Forms</strong>.</p>
// </li>
// <li data-start="1013" data-end="1067">
// <p data-start="1015" data-end="1067">Familiarity with <strong data-start="1032" data-end="1052">REST APIs &amp; JSON</strong> integration.</p>
// </li>
// <li data-start="1068" data-end="1128">
// <p data-start="1070" data-end="1128">Understanding of <strong data-start="1087" data-end="1125">Agile methodologies (Scrum/Kanban)</strong>.</p>
// </li>
// <li data-start="1129" data-end="1181">
// <p data-start="1131" data-end="1181">Knowledge of <strong data-start="1144" data-end="1158">Git/GitHub</strong> for version control.</p>
// </li>
// <li data-start="1182" data-end="1232">
// <p data-start="1184" data-end="1232">Debugging and performance optimization skills.</p>
// </li>
// </ul>
// <hr data-start="1234" data-end="1237">
// <h3 data-start="1239" data-end="1278">✅ Preferred Skills (Good to Have)</h3>
// <ul data-start="1279" data-end="1590">
// <li data-start="1279" data-end="1342">
// <p data-start="1281" data-end="1342">Experience with <strong data-start="1297" data-end="1339">Angular Material / PrimeNG / Bootstrap</strong>.</p>
// </li>
// <li data-start="1343" data-end="1405">
// <p data-start="1345" data-end="1405">Knowledge of <strong data-start="1358" data-end="1402">NgRx or other state management libraries</strong>.</p>
// </li>
// <li data-start="1406" data-end="1473">
// <p data-start="1408" data-end="1473">Exposure to <strong data-start="1420" data-end="1470">unit testing frameworks (Jasmine, Karma, Jest)</strong>.</p>
// </li>
// <li data-start="1474" data-end="1530">
// <p data-start="1476" data-end="1530">Familiarity with <strong data-start="1493" data-end="1512">CI/CD pipelines</strong> and <strong data-start="1517" data-end="1527">Docker</strong>.</p>
// </li>
// <li data-start="1531" data-end="1590">
// <p data-start="1533" data-end="1590">Basic understanding of <strong data-start="1556" data-end="1587">backend (Node.js/Java/.NET)</strong>.</p>
// </li>
// </ul>
// <hr data-start="1592" data-end="1595">
// <h3 data-start="1597" data-end="1615">📚 Education</h3>
// <ul data-start="1616" data-end="1697">
// <li data-start="1616" data-end="1697">
// <p data-start="1618" data-end="1697">Bachelor’s degree in <strong data-start="1639" data-end="1694">Computer Science, Engineering, IT, or related field</strong>.</p>
// </li>
// </ul>
// <hr data-start="1699" data-end="1702">
// <h3 data-start="1704" data-end="1729">💼 Perks &amp; Benefits</h3>
// <ul data-start="1730" data-end="1948">
// <li data-start="1730" data-end="1761">
// <p data-start="1732" data-end="1761">Competitive salary package.</p>
// </li>
// <li data-start="1762" data-end="1805">
// <p data-start="1764" data-end="1805">Health insurance and wellness programs.</p>
// </li>
// <li data-start="1806" data-end="1849">
// <p data-start="1808" data-end="1849">Flexible work timings / Remote options.</p>
// </li>
// <li data-start="1850" data-end="1906">
// <p data-start="1852" data-end="1906">Professional development and training opportunities.</p>
// </li>
// <li data-start="1907" data-end="1948">
// <p data-start="1909" data-end="1948">Team outings and performance bonuses.</p></li></ul>`
  let html = `appale`


  if (!html || html.trim() === '') {
    response.status = '0';
    response.message = 'Text is required';
    return callback(null, json_response(response));
  }
 
  try {
    // ---------- Step 1: Parse DOM & extract text nodes ----------
    const root = parse(html, { comment: true, blockTextElements: { script: false, style: false, pre: false } });
 
    // tags to skip (non-visible or risky)
    const SKIP_INNER = new Set(['script', 'style', 'code', 'pre', 'noscript', 'template']);
 
    // Collect text nodes in traversal order with stable IDs
    let items = [];
    let textNodes = []; // keep node refs in order to reinsert later
 
    // Placeholder masking map (for %...%)
    const placeholderRegex = /%[^%]+%/g;
 
    const walk = (node, inSkipped = false) => {
      const tag = node.tagName ? node.tagName.toLowerCase() : null;
      const skip = inSkipped || (tag && SKIP_INNER.has(tag));
 
      // NodeType 3 = text node in node-html-parser
      if (!skip && node.nodeType === 3) {
        const original = node.rawText ?? '';
        // if text has any non-whitespace (we keep &nbsp; and entities)
        const hasVisible = /[\S\u00A0]/.test(original);
        if (hasVisible) {
          // Mask placeholders so model can't alter them
          const masks = [];
          let masked = original.replace(placeholderRegex, (m) => {
            const key = `__PLH_${masks.length}__`;
            masks.push({ key, val: m });
            return key;
          });
 
          const id = `t${items.length}`;
          items.push({ id, text: masked, masks });
          textNodes.push(node);
        }
      }
 
      if (!skip && node.childNodes && node.childNodes.length) {
        node.childNodes.forEach((c) => walk(c, skip));
      }
    };
    walk(root);
 
    // If nothing to correct, return original
    if (items.length === 0) {
      response.status = '1';
      response.message = 'No visible text nodes found';
      response.data.correctedText = html;
      return callback(null, json_response(response));
    }
 
    // ---------- Step 2: Ask model to correct ONLY the JSON ----------
    // IMPORTANT: We do not send HTML. We send only the array of {id, text}.
    // We instruct strict JSON-only output.
    const inputJson = JSON.stringify(items.map(({ id, text }) => ({ id, text })));
 
    const correctPrompt = 
    `${systemPrompt.correctGrammar}

    INPUT:
    ${inputJson}
    `.trim();
 
    const result = await CallAIApi(request, systemPrompt?.correctGrammar || 'json_correction', inputJson, correctPrompt);
 
    if (!(result?.status == 1 && result?.data?.responseText)) {
      response.status = '0';
      response.message = result?.message || 'Failed to get corrected text from API.';
      response.data.correctedText = html; // fallback
      return callback(null, json_response(response));
    }
 
    // ---------- Step 3: Parse model JSON safely ----------
    let correctedArray;
    try {
      // Some models wrap JSON in code fences—strip them if present
      const raw = String(result.data.responseText).trim()
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```$/i, '')
        .trim();
 
      correctedArray = JSON.parse(raw);
      if (!Array.isArray(correctedArray)) throw new Error('Not an array');
    } catch (e) {
      response.status = '0';
      response.message = 'Model did not return valid JSON.';
      response.data.correctedText = html;
      return callback(null, json_response(response));
    }
 
    // Build map id -> corrected text, then unmask placeholders
    const map = new Map();
    for (const item of correctedArray) {
      if (!item || typeof item.id !== 'string' || typeof item.text !== 'string') {
        response.status = '0';
        response.message = 'Malformed JSON items from model.';
        response.data.correctedText = html;
        return callback(null, json_response(response));
      }
      map.set(item.id, item.text);
    }
 
    // ---------- Step 4: Reinsert corrected strings ----------
    for (let i = 0; i < textNodes.length; i++) {
      const id = `t${i}`;
      if (!map.has(id)) {
        // If any id missing, bail out to be safe
        response.status = '0';
        response.message = 'Model response missing some ids; returned original HTML.';
        response.data.correctedText = html;
        return callback(null, json_response(response));
      }
      let corrected = map.get(id);
 
      // Unmask placeholders back to original %...%
      const { masks } = items[i];
      if (masks?.length) {
        for (const m of masks) {
          // Replace all occurrences of the mask key with original placeholder value
          corrected = corrected.split(m.key).join(m.val);
        }
      }
 
      // Assign back to DOM text node (preserves surrounding tags/attrs)
      textNodes[i].rawText = corrected;
    }
 
    // ---------- Step 5: Serialize DOM ----------
    const finalHtml = root.toString();
    console.log("🚀 ~ finalHtml:", finalHtml)
 
    response.status = '1';
    response.message = 'Successfully corrected text';
    response.data.correctedText = finalHtml;
    return callback(null, json_response(response));
  } catch (err) {
    response.status = '0';
    response.message = err?.message || 'Unexpected error';
    response.data.correctedText = html;
    return callback(null, json_response(response));
  }
};



// Grammar.correct_text = async (request, callback) => {
//   const response = {
//     data: { correctedText: '' },
//     message: '',
//     status: '1',
//   };
 
//   // let html = request.text;
//   //   let html = `<b><i><u>appale</u></i></b>`;
//   // let html = `${request.text}`;
//   let html = `<h3 data-start="105" data-end="153">📌 Angular Developer – Recruitment Details</h3>
// <p data-start="155" data-end="189"><strong data-start="155" data-end="169">Job Title:</strong> Angular Developer</p>
// <p data-start="191" data-end="235"><strong data-start="191" data-end="204">Location:</strong> [specifi City/remot/hibrid]</p>
// <p data-start="237" data-end="269"><strong data-start="237" data-end="257">Employment Type:</strong> Full-time</p>
// <p data-start="271" data-end="333"><strong data-start="271" data-end="295">Experience Required:</strong> 1–5 years (depending on role level)</p>
// <hr data-start="335" data-end="338">
// <h3 data-start="340" data-end="365">🛠 resposibiliti</h3>
// <ul data-start="366" data-end="810">
// <li data-start="366" data-end="433">
// <p data-start="368" data-end="433">Develop responsive and scalable web applications using Angular.</p>
// </li>
// <li data-start="434" data-end="487">
// <p data-start="436" data-end="487">Build reusable components, modules, and services.</p>
// </li>
// <li data-start="488" data-end="541">
// <p data-start="490" data-end="541">Integrate REST APIs and manage state effectively.</p>
// </li>
// <li data-start="542" data-end="610">
// <p data-start="544" data-end="610">Ensure cross-browser compatibility and optimize app performance.</p>
// </li>
// <li data-start="611" data-end="682">
// <p data-start="613" data-end="682">Collaborate with backend developers, UI/UX designers, and QA teams.</p>
// </li>
// <li data-start="683" data-end="732">
// <p data-start="685" data-end="732">Write clean, maintainable, and testable code.</p>
// </li>
// <li data-start="733" data-end="810">
// <p data-start="735" data-end="810">Stay updated with the latest Angular versions and front-end technologies.</p>
// </li>
// </ul>
// <hr data-start="812" data-end="815">
// <h3 data-start="817" data-end="841">🎯 Required Skills</h3>
// <ul data-start="842" data-end="1232">
// <li data-start="842" data-end="879">
// <p data-start="844" data-end="879">Proficiency in <strong data-start="859" data-end="876">Angular (v8+)</strong>.</p>
// </li>
// <li data-start="880" data-end="950">
// <p data-start="882" data-end="950">Strong knowledge of <strong data-start="902" data-end="947">TypeScript, JavaScript, HTML5, CSS3, SCSS</strong>.</p>
// </li>
// <li data-start="951" data-end="1012">
// <p data-start="953" data-end="1012">Experience with <strong data-start="969" data-end="1009">RxJS, Observables, and Angular Forms</strong>.</p>
// </li>
// <li data-start="1013" data-end="1067">
// <p data-start="1015" data-end="1067">Familiarity with <strong data-start="1032" data-end="1052">REST APIs &amp; JSON</strong> integration.</p>
// </li>
// <li data-start="1068" data-end="1128">
// <p data-start="1070" data-end="1128">Understanding of <strong data-start="1087" data-end="1125">Agile methodologies (Scrum/Kanban)</strong>.</p>
// </li>
// <li data-start="1129" data-end="1181">
// <p data-start="1131" data-end="1181">Knowledge of <strong data-start="1144" data-end="1158">Git/GitHub</strong> for version control.</p>
// </li>
// <li data-start="1182" data-end="1232">
// <p data-start="1184" data-end="1232">Debugging and performance optimization skills.</p>
// </li>
// </ul>
// <hr data-start="1234" data-end="1237">
// <h3 data-start="1239" data-end="1278">✅ Preferred Skills (Good to Have)</h3>
// <ul data-start="1279" data-end="1590">
// <li data-start="1279" data-end="1342">
// <p data-start="1281" data-end="1342">Experience with <strong data-start="1297" data-end="1339">Angular Material / PrimeNG / Bootstrap</strong>.</p>
// </li>
// <li data-start="1343" data-end="1405">
// <p data-start="1345" data-end="1405">Knowledge of <strong data-start="1358" data-end="1402">NgRx or other state management libraries</strong>.</p>
// </li>
// <li data-start="1406" data-end="1473">
// <p data-start="1408" data-end="1473">Exposure to <strong data-start="1420" data-end="1470">unit testing frameworks (Jasmine, Karma, Jest)</strong>.</p>
// </li>
// <li data-start="1474" data-end="1530">
// <p data-start="1476" data-end="1530">Familiarity with <strong data-start="1493" data-end="1512">CI/CD pipelines</strong> and <strong data-start="1517" data-end="1527">Docker</strong>.</p>
// </li>
// <li data-start="1531" data-end="1590">
// <p data-start="1533" data-end="1590">Basic understanding of <strong data-start="1556" data-end="1587">backend (Node.js/Java/.NET)</strong>.</p>
// </li>
// </ul>
// <hr data-start="1592" data-end="1595">
// <h3 data-start="1597" data-end="1615">📚 Education</h3>
// <ul data-start="1616" data-end="1697">
// <li data-start="1616" data-end="1697">
// <p data-start="1618" data-end="1697">Bachelor’s degree in <strong data-start="1639" data-end="1694">Computer Science, Engineering, IT, or related field</strong>.</p>
// </li>
// </ul>
// <hr data-start="1699" data-end="1702">
// <h3 data-start="1704" data-end="1729">💼 Perks &amp; Benefits</h3>
// <ul data-start="1730" data-end="1948">
// <li data-start="1730" data-end="1761">
// <p data-start="1732" data-end="1761">Competitive salary package.</p>
// </li>
// <li data-start="1762" data-end="1805">
// <p data-start="1764" data-end="1805">Health insurance and wellness programs.</p>
// </li>
// <li data-start="1806" data-end="1849">
// <p data-start="1808" data-end="1849">Flexible work timings / Remote options.</p>
// </li>
// <li data-start="1850" data-end="1906">
// <p data-start="1852" data-end="1906">Professional development and training opportunities.</p>
// </li>
// <li data-start="1907" data-end="1948">
// <p data-start="1909" data-end="1948">Team outings and performance bonuses.</p></li></ul>`
//   // let html = `<b>hdcvsdcbh</b>`


//   if (!html || html.trim() === '') {
//     response.status = '0';
//     response.message = 'Text is required';
//     return callback(null, json_response(response));
//   }
 
//   try {
//     // ---------- Step 1: Parse DOM & extract text nodes ----------
//     const root = parse(html, { comment: true, blockTextElements: { script: false, style: false, pre: false } });
 
//     // tags to skip (non-visible or risky)
//     const SKIP_INNER = new Set(['script', 'style', 'code', 'pre', 'noscript', 'template']);
 
//     // Collect text nodes in traversal order with stable IDs
//     let items = [];
//     let textNodes = []; // keep node refs in order to reinsert later
 
//     // Placeholder masking map (for %...%)
//     const placeholderRegex = /%[^%]+%/g;
 
//     const walk = (node, inSkipped = false) => {
//       const tag = node.tagName ? node.tagName.toLowerCase() : null;
//       const skip = inSkipped || (tag && SKIP_INNER.has(tag));
 
//       // NodeType 3 = text node in node-html-parser
//       if (!skip && node.nodeType === 3) {
//         const original = node.rawText ?? '';
//         // if text has any non-whitespace (we keep &nbsp; and entities)
//         const hasVisible = /[\S\u00A0]/.test(original);
//         if (hasVisible) {
//           // Mask placeholders so model can't alter them
//           const masks = [];
//           let masked = original.replace(placeholderRegex, (m) => {
//             const key = `__PLH_${masks.length}__`;
//             masks.push({ key, val: m });
//             return key;
//           });
 
//           const id = `t${items.length}`;
//           items.push({ id, text: masked, masks });
//           textNodes.push(node);
//         }
//       }
 
//       if (!skip && node.childNodes && node.childNodes.length) {
//         node.childNodes.forEach((c) => walk(c, skip));
//       }
//     };
//     walk(root);
 
//     // If nothing to correct, return original
//     if (items.length === 0) {
//       response.status = '1';
//       response.message = 'No visible text nodes found';
//       response.data.correctedText = html;
//       return callback(null, json_response(response));
//     }
 
//     // ---------- Step 2: Ask model to correct ONLY the JSON ----------
//     // IMPORTANT: We do not send HTML. We send only the array of {id, text}.
//     // We instruct strict JSON-only output.
//     const inputJson = JSON.stringify(items.map(({ id, text }) => ({ id, text })));
 
//   const correctPrompt = 
// `${systemPrompt.correctGrammar}

// INPUT:
// ${inputJson}
// `.trim();
 
//     const result = await CallAIApi(request, systemPrompt?.correctGrammar || 'json_correction', inputJson, correctPrompt);
 
//     if (!(result?.status == 1 && result?.data?.responseText)) {
//       response.status = '0';
//       response.message = result?.message || 'Failed to get corrected text from API.';
//       response.data.correctedText = html; // fallback
//       return callback(null, json_response(response));
//     }
 
//     // ---------- Step 3: Parse model JSON safely ----------
//     let correctedArray;
//     try {
//       // Some models wrap JSON in code fences—strip them if present
//       const raw = String(result.data.responseText).trim()
//         .replace(/^```json\s*/i, '')
//         .replace(/^```\s*/i, '')
//         .replace(/```$/i, '')
//         .trim();
 
//       correctedArray = JSON.parse(raw);
//       if (!Array.isArray(correctedArray)) throw new Error('Not an array');
//     } catch (e) {
//       response.status = '0';
//       response.message = 'Model did not return valid JSON.';
//       response.data.correctedText = html;
//       return callback(null, json_response(response));
//     }
 
//     // Build map id -> corrected text, then unmask placeholders
//     const map = new Map();
//     for (const item of correctedArray) {
//       if (!item || typeof item.id !== 'string' || typeof item.text !== 'string') {
//         response.status = '0';
//         response.message = 'Malformed JSON items from model.';
//         response.data.correctedText = html;
//         return callback(null, json_response(response));
//       }
//       map.set(item.id, item.text);
//     }
 
//     // ---------- Step 4: Reinsert corrected strings ----------
//     for (let i = 0; i < textNodes.length; i++) {
//       const id = `t${i}`;
//       if (!map.has(id)) {
//         // If any id missing, bail out to be safe
//         response.status = '0';
//         response.message = 'Model response missing some ids; returned original HTML.';
//         response.data.correctedText = html;
//         return callback(null, json_response(response));
//       }
//       let corrected = map.get(id);
 
//       // Unmask placeholders back to original %...%
//       const { masks } = items[i];
//       if (masks?.length) {
//         for (const m of masks) {
//           // Replace all occurrences of the mask key with original placeholder value
//           corrected = corrected.split(m.key).join(m.val);
//         }
//       }
 
//       // Assign back to DOM text node (preserves surrounding tags/attrs)
//       textNodes[i].rawText = corrected;
//     }
 
//     // ---------- Step 5: Serialize DOM ----------
//     const finalHtml = root.toString();
//     console.log("🚀 ~ finalHtml:", finalHtml)
 
//     response.status = '1';
//     response.message = 'Successfully corrected text';
//     response.data.correctedText = finalHtml;
//     return callback(null, json_response(response));
//   } catch (err) {
//     response.status = '0';
//     response.message = err?.message || 'Unexpected error';
//     response.data.correctedText = html;
//     return callback(null, json_response(response));
//   }
// };

Grammar.make_formal = async (request, callback) => {
  var response = {
    'data': { 'correctedText': '' },
    'message': '',
    'status': '1',
  };
  let text = request.text;
  if (text) {
    const prompt = `${systemPrompt.makeFormal}
                        Text to make formal:
                        "${text}"`;

    const result = await CallAIApi(request, systemPrompt.makeFormal, text, prompt);

    // if (result?.status == 1 && result?.data?.responseText) {
    //     let formalText = result.data.responseText
    //   .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
    //   .replace(/###(.*?)###/g, '<h3>$1</h3>')
    //   .replace(/\n+/g, '<br>');
    //     result.data.responseText = formalText;
    // }

    // ...existing code...
    if (result?.status == 1 && result?.data?.responseText) {
      let lines = result.data.responseText.split('\n');
      let html = '';
      let inList = false;

      for (let line of lines) {
        // Heading
        if (/^###\s*(.*)/.test(line)) {
          if (inList) {
            html += '</ul>';
            inList = false;
          }
          html += `<h3>${RegExp.$1.trim()}</h3>`;
          continue;
        }
        // Bold
        line = line.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
        // Underline
        line = line.replace(/__(.*?)__/g, '<u>$1</u>');
        // Bullet
        if (/^\*\s+(.*)/.test(line)) {
          if (!inList) {
            html += '<ul>';
            inList = true;
          }
          html += `<li>${RegExp.$1.trim()}</li>`;
          continue;
        }
        // Numbered list
        if (/^\d+\.\s+(.*)/.test(line)) {
          if (!inList) {
            html += '<ol>';
            inList = true;
          }
          html += `<li>${RegExp.$1.trim()}</li>`;
          continue;
        }
        // Empty line
        if (line.trim() === '') {
          html += '<br>';
          continue;
        }
        // Regular line
        html += line + '<br>';
      }
      if (inList) html += (html.includes('<ol>') ? '</ol>' : '</ul>');

      result.data.responseText = html;
    }

    if (result.status == 1) {
      response['status'] = '1';
      response['message'] = 'Successfully made text formal';
      response['data'].correctedText = result.data.responseText;
    } else {
      console.error('No text found in Gemini API response.');
      response['status'] = '0';
      response['message'] = result.message || 'Failed to get formal text from API. No text content found.';
    }
  } else {
    response['status'] = '0';
    response['message'] = 'Text is required';
  }
  return callback(null, json_response(response));
}


Grammar.summarize_text = async (request, callback) => {
  var response = {
    'data': { 'correctedText': '' },
    'message': '',
    'status': '1',
  };
  let text = request.text;
  if (text) {
    const prompt = `${systemPrompt.summarizeText}
                        Text to process:
                        "${text}"`;

    const result = await CallAIApi(request, systemPrompt.summarizeText, text, prompt);
    if (result.status == 1) {
      response['status'] = '1';
      response['message'] = 'Successfully summarized text';
      response['data'].correctedText = result.data.responseText;
    } else {
      console.error('No text found in Gemini API response.');
      response['status'] = '0';
      response['message'] = result.message || 'Failed to get summarized text from API. No text content found.';
    }
  } else {
    response['status'] = '0';
    response['message'] = 'Text is required';
  }
  return callback(null, json_response(response));
}


Grammar.generate_bullet_points = async (request, callback) => {
  var response = {
    'data': { 'correctedText': '' },
    'message': '',
    'status': '1',
  };
  let text = request.text;
  if (text) {
    const prompt = `${systemPrompt.generateBulletPoints}
                        Text to convert to bullet points:
                        "${text}"`;
    console.log(prompt)
    const result = await CallAIApi(request, systemPrompt.generateBulletPoints, text, prompt);

    if (result.status == 1) {
      //when get result.responseText then split by new line and add <li> & <ol> tag for direct HTML. So I can show that html bullet pont by my side
      let bulletPoints = result.data.responseText.split('\n').map(point => point.trim()).filter(point => point !== '');
      let htmlList = '<ul>\n' + bulletPoints.map(point => `<li>${point.replace(/^\-+\s*/, '')}</li>`).join('\n') + '\n</ul>';
      response['data'].correctedText = htmlList;

      response['status'] = '1';
      response['message'] = 'Successfully generated bullet points';
      // response['data'].correctedText = result.data.responseText;
    } else {
      console.error('No text found in Gemini API response.');
      response['status'] = '0';
      response['message'] = result.message || 'Failed to get bullet points from API. No text content found.';
    }
  } else {
    response['status'] = '0';
    response['message'] = 'Text is required';
  }
  return callback(null, json_response(response));
}


json_response = (data) => {
  return JSON.parse(JSON.stringify(data));
}
module.exports = Grammar;
