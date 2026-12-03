// Dependency-free illustrative custom elements. No backend or inference.
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
class MetricCard extends HTMLElement {
 connectedCallback(){this.innerHTML='<span class="muted">'+escapeHtml(this.getAttribute('label'))+'</span><strong class="metric-value">'+escapeHtml(this.getAttribute('value'))+'</strong><small class="metric-detail">'+escapeHtml(this.getAttribute('detail'))+'</small>';}
}
class ExperimentMatrix extends HTMLElement {
 connectedCallback(){this.mode='model';this.selected=0;this.render();}
 render(){
 const model=this.mode==='model';
 const cells=[{label:'Baseline model / prompt v1.4',score:82},{label:'Baseline model / prompt v1.5',score:88},{label:'Candidate model / prompt v1.4',score:86},{label:'Candidate model / prompt v1.5',score:94}];
 const current=cells[this.selected];
 this.innerHTML='<div class="controls"><button data-mode="model" aria-pressed="'+model+'">Model × prompt</button><button data-mode="voice" aria-pressed="'+(!model)+'">Voice stack</button></div>'+
 (model?'<div class="matrix-wrap"><table><thead><tr><th>Configuration</th><th>Prompt v1.4</th><th>Prompt v1.5</th></tr></thead><tbody>'+[0,1].map(row=>'<tr><th scope="row">'+['Baseline model','Candidate model'][row]+'</th>'+[0,1].map(col=>{const i=row*2+col;return '<td><button data-cell="'+i+'" aria-pressed="'+(i===this.selected)+'"><strong>'+cells[i].score+'%</strong>'+escapeHtml(cells[i].label)+'</button></td>';}).join('')+'</tr>').join('')+'</tbody></table></div><div class="effects">'+[['Model effect',4],['Prompt effect',6],['Interaction',2]].map(([n,v])=>'<div class="effect"><small>'+n+'</small><strong>+'+v+' pp</strong></div>').join('')+'</div><p class="detail" aria-live="polite">'+escapeHtml(current.label)+': '+current.score+'% pass rate; '+(current.score-82)+' pp vs baseline. All values fictional.</p>':
 '<table><thead><tr><th>Component</th><th>Stack A</th><th>Stack B</th></tr></thead><tbody>'+[['ASR','Saaras v4','Blackbird'],['LLM','Baseline','Candidate'],['TTS','Bulbul','Cartesia'],['Prompt','v2.1','v2.3'],['Task success','78%','91%']].map(r=>'<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>').join('')+'</tbody></table><p class="detail">Fictional results; multiple components changed, so improvement cannot be attributed to one component.</p>');
 this.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{this.mode=b.dataset.mode;this.render();this.querySelector('[data-mode="'+this.mode+'"]').focus();}));
 this.querySelectorAll('[data-cell]').forEach(b=>b.addEventListener('click',()=>{this.selected=Number(b.dataset.cell);this.render();this.querySelector('[data-cell="'+this.selected+'"]').focus();}));
 }
}
class TrendChart extends HTMLElement {
 connectedCallback(){
 const pass=[78,82,85,83,90,94.2],grounded=[85,88,91,90,96,98.7];const x=i=>65+i*125,y=v=>215-(v-70)*6;
 const line=(a,color)=>'<polyline fill="none" stroke="'+color+'" stroke-width="3" points="'+a.map((v,i)=>x(i)+','+y(v)).join(' ')+'"/>'+a.map((v,i)=>'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="4" fill="'+color+'"><title>v1.'+i+': '+v+'%</title></circle>').join('');
 this.innerHTML='<svg class="chart" viewBox="0 0 730 250" role="img" aria-label="Illustrative pass rate increases from 78 to 94.2 percent; groundedness from 85 to 98.7 percent."><title>Prompt performance history, fictional</title>'+[70,80,90,100].map(v=>'<line x1="65" x2="690" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#29384a"/><text x="12" y="'+(y(v)+4)+'">'+v+'%</text>').join('')+line(pass,'#79c9ff')+line(grounded,'#7ae0ba')+pass.map((_,i)=>'<text x="'+x(i)+'" y="241" text-anchor="middle">v1.'+i+'</text>').join('')+'</svg><div class="legend"><span><b>●</b> Pass rate</span><span style="color:#7ae0ba">● Grounded responses</span></div>';
 }
}
class VersionHistory extends HTMLElement {
 connectedCallback(){const rows=[['v1.5','Enforce numerical citation verification','94.2% · Production demo'],['v1.4','Improve source selection instructions','90% · Passed demo'],['v1.3','Reduce system prompt length','83% · Regression demo'],['v1.2','Add structured output schema','85% · Passed demo']];this.innerHTML='<ol class="history">'+rows.map(r=>'<li><strong>'+r[0]+'</strong><span>'+r[1]+'</span><span class="muted">'+r[2]+'</span></li>').join('')+'</ol>';}
}
const suites=[['LLM / reasoning','Exact match, JSON validity, grounding'],['Coding agents','Hidden test pass, task completion'],['Vision / OCR','Accuracy, CER, numeric fidelity'],['Image generation / editing','Prompt adherence, visual quality, edit success'],['Video generation / editing','Temporal consistency, dialogue WER, accepted cost'],['ASR / STT','WER, CER, entity accuracy'],['Dictation','Formatting, correction accuracy'],['TTS / voice cloning','Intelligibility, MOS, audio latency'],['Realtime voice / telephony','Task success, interruptions, turn latency'],['Embeddings','Recall@k, MRR, nDCG'],['Reranking','nDCG, MRR, Acc@k'],['Multimodal retrieval','Recall@k, region IoU'],['Document extraction','Field F1, table fidelity'],['Browser / tool agents','Verified task success, tool accuracy'],['Audio / music','Listening rubric, adherence'],['Translation / safety','Adequacy, precision, recall'],['3D / robotics','Geometry, simulated task success']];
class ModalityCatalog extends HTMLElement {
 connectedCallback(){this.innerHTML='<label for="suite-search">Filter suites</label> <input id="suite-search" type="search" placeholder="e.g. voice, video, retrieval"><div class="catalog" aria-live="polite"></div>';this.querySelector('input').addEventListener('input',e=>this.filter(e.target.value));this.filter('');}
 filter(q){const hits=suites.filter(s=>s.join(' ').toLowerCase().includes(q.toLowerCase()));this.querySelector('.catalog').innerHTML=hits.length?hits.map(s=>'<article class="suite"><b>'+escapeHtml(s[0])+'</b><small>'+escapeHtml(s[1])+'</small></article>').join(''):'<p>No matching suite.</p>';}
}
class WorkflowSteps extends HTMLElement {
 connectedCallback(){const steps=this.getAttribute('kind')==='prompt'?['Execute baseline','Cluster failures','Diagnose','Generate prompt candidates','Compare','Validate holdout','Recommend & approve']:['Discover model','Classify capabilities','Plan & reserve budget','Run modality worker','Score & store evidence','Compare baseline','Draft review','Audit & approve'];this.innerHTML='<ol class="steps">'+steps.map(s=>'<li>'+escapeHtml(s)+'</li>').join('')+'</ol>';}
}
for(const [name,klass] of [['metric-card',MetricCard],['experiment-matrix',ExperimentMatrix],['trend-chart',TrendChart],['version-history',VersionHistory],['modality-catalog',ModalityCatalog],['workflow-steps',WorkflowSteps]])customElements.define(name,klass);
