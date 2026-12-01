const bars = (values) => values.map((value) => `<i style="--bar:${value}%"><b>${value}</b></i>`).join('');
const status = '<div class="phone-status">9:41 <span>•••</span></div>';
const tabs = '<div class="phone-tabs"><span>⌂<br>Home</span><span>▤<br>Shop</span><span>✂<br>Salon</span><span>♙<br>Account</span></div>';

export function artwork(type) {
  switch (type) {
    case 'phones':
      return `<div class="phone green">${status}<h3>Almost there,<br><em>Ray.</em></h3><div class="phone-panel"><small>Order #250146</small><strong>On its way</strong><p>Arrives by Fri, Nov 20</p><div class="timeline">●────●────○────○</div><small>Ordered　 Shipped　 Delivered</small><hr><b>Fine Mono Hair Piece</b><div class="gold">Track package</div></div><div class="fitting">Next step<br><strong>Book your fitting　 ›</strong></div>${tabs}</div>`;
    case 'shop':
      return `<div class="phone shop">${status}<div class="filters">All　　Lace　　Skin　　Mono</div><p>30 systems　　　 Filters</p><div class="catalog">${['Lace Front','French Lace','Transparent Poly','Swiss Lace'].map((name, i) => `<div><i class="product"></i><strong>${name}</strong><br>$${[329,289,269,299][i]}</div>`).join('')}</div>${tabs}</div>`;
    case 'salon':
      return `<div class="phone shop">${status}<h3>Salon</h3><p>Ready when you are.</p><div class="phone-panel"><small>◷</small><strong>No upcoming appointment</strong><p>Hair System Service · 60 min</p><hr><small>Next opening　 Tomorrow, 11:00 AM</small><div class="gold">Choose a time</div></div><p>The salon</p><div class="phone-panel"><b>Huntington Beach</b><p>Directions　　Call salon</p></div>${tabs}</div>`;
    case 'booking':
      return `<div class="phone shop">${status}<h3>Review your visit</h3><div class="phone-panel"><b>Free Consultation</b><p>30 min</p><hr><small>WHEN</small><p>Thu, Nov 19 · 11:00 AM</p><small>WHERE</small><p>Huntington Beach</p><div class="gold">Confirm booking</div></div>${tabs}</div>`;
    case 'health':
      return `<div class="health-stack">${['Thanks for downloading our mobile app.','Enter your verification code','Let’s Complete Your Profile'].map((name, i) => `<div class="phone health health-${i}">${status}<small><img class="amn-passport-logo" src="/media/sketches/work/amn-mark.png" alt=""> AMN Passport</small><h3>${name}</h3><p>${['Enter your email to get started.','We emailed you a six-digit code.','Complete the required fields to apply for jobs.'][i]}</p><div class="field">${['Email','Verification Code','Personal information'][i]}</div><div class="next">Next</div></div>`).join('')}</div>`;
    case 'chat':
      return '<div class="chat-window"><div class="chat-head"><img class="chat-avatar" src="/media/sketches/work/hss-tara.jpg" alt=""><div>Tara <small>AI booking assistant</small></div></div><div class="chat-flow"><p>Do I have to shave my head for the hair system?</p><p>It depends on the type of system. A consultation can help you choose.</p><div class="chat-options"><b>Choose a service</b><span>Free Consultation <small>30 min · Free</small></span><span>Hair System Service <small>60 min</small></span><span>Hair System Service + Color <small>90 min</small></span></div></div></div>';
    case 'metrics':
      return `<div class="desktop metrics"><div class="appbar">AAA Visualization <span>Theme · Light</span></div><h3>Leadership Summary</h3><small>All Clusters　　Date Range: WTD</small><div class="metrics-grid">${['Clinker Production','Cement Production','Clinker Factor','TSR','STEC','SEEC Clinker','Power','Dispatch','Utilization'].map((name,i) => `<div><small>${name}</small><strong>${['1540','1320','68%','21%','742','63.4','76','820','82%'][i]}</strong><span>${i % 2 ? 'Better' : 'Worse'} than target</span></div>`).join('')}</div></div>`;
    case 'portal':
      return '<div class="desktop portal"><div class="appbar">▦　Surface Knowledge Portal</div><div class="portal-hero"><h3>How can we help you?</h3><div class="field">Search the portal　　　　　　　　　⌕</div></div><div class="portal-grid"><b>Knowledge</b><b>Requests</b><b>Resources</b></div><h3>Latest news</h3></div>';
    case 'jira':
      return '<div class="desktop jira"><div class="appbar">◈ Jira Software　　Your work　　Projects　　Filters</div><div class="jira-dialog"><strong>⚡ EPIC 3749 - Enrich</strong><hr><small>Details　　 Enrich title　　 Enrich description</small><div class="jira-columns"><div><p>Title　　 Employee authentication with SSO</p><p>Story points　　 5</p><p>Issues　　 5</p><h4>Description</h4><p>This epic covers authentication and registration.</p></div><aside><p>Who is the primary user persona for the SSO authentication feature?</p><div class="field">Submit answer　　›</div><p>Are there any security standards to consider?</p><div class="field">Submit answer　　›</div></aside></div></div></div>';
    case 'service':
      return '<div class="desktop service"><div class="appbar">▦　NEURON-7 <span>⌕　+　⚙</span></div><div class="service-body"><p>Case Details</p><hr><small>Model: Printer A　　Description: Prints come out faded</small><div class="service-steps">①　Observations　　　　　　　　 ②　Review/Save</div><b>What Are You Seeing?</b><p>●　Prints come out faded</p><p>●　Toner warning is on</p><b>Similar Observations</b><p>Check the toner and imaging unit</p></div></div>';
    case 'fashion':
      return '<div class="desktop fashion"><div class="appbar">Unique Fit <span>Shop　　Customize　　Bag</span></div><div class="fashion-banner"><div><small>MADE TO MEASURE</small><h3>A better fit.</h3><span>Explore shirts →</span></div><div class="shirt"></div></div><h3>Customize your shirt</h3><div class="portal-grid"><b>Fabric</b><b>Collar</b><b>Fit</b></div></div>';
    case 'tools':
      return '<div class="tool-fan"><span class="figma"><i></i><i></i><i></i><i></i><i></i></span><span>✳</span><span>◈</span></div>';
    case 'chart':
      return `<div class="research-chart"><b>Age groups of the people who responded to the survey</b><div>${bars([16,28,36,24,12,3])}</div><small>18–22　 23–27　 28–32　 33–37　 38–42</small></div>`;
    case 'design':
      return '<div class="design-card"><small>◇ Job card</small><div><div class="job-card-photos"><img class="job-card-photo" src="/media/sketches/work/amn/amn-job-1.webp" alt=""><img class="job-card-photo" src="/media/sketches/work/amn/amn-job-2.webp" alt=""></div><b>Mat. Child Health</b><p>Los Angeles, California</p><small>Surgical Technologist · Operating Room</small><strong>$2,345/wk</strong></div><p>Tag · Mat. Child Health　 ▪ Teal</p><img class="design-portrait" src="/media/sketches/work/amn/amn-rita.webp" alt=""></div>';
    case 'appointment':
      return '<div class="code-art"><div><small>Your appointment</small><h3>9:00 <small>AM</small></h3><p>Thursday, August 27 · tomorrow</p><hr><small>SERVICE</small><p>Free Consultation</p><div class="gold">Directions</div></div><pre>Appointment.tsx\n\nclock: {\n  fontSize: 38,\n},\nlabel: {\n  textTransform: \'uppercase\',\n  fontSize: 11,\n},</pre></div>';
  }
}
