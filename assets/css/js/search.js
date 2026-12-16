(function(){
  const input=document.getElementById('doc-search');
  const results=document.getElementById('search-results');
  if(!input||!results)return;
  const pages=[
    {title:'AOL Desktop Gold Download Guide',url:'/download-guides/aol-desktop-gold-download/',desc:'Download preparation and official product information.'},
    {title:'Download for Existing Members',url:'/download-guides/existing-members-download/',desc:'Information for existing members.'},
    {title:'AOL Desktop Gold Installation Guide',url:'/installation-guides/installation-guide/',desc:'Prepare Windows and review installation steps.'},
    {title:'AOL Desktop Gold Reinstallation Guide',url:'/reinstallation-guides/reinstallation-guide/',desc:'Reinstallation preparation and troubleshooting.'},
    {title:'AOL Account Information',url:'/account-help/account-information/',desc:'Understand account details and access.'},
    {title:'AOL Login and Sign-in Help',url:'/account-help/login-help/',desc:'Common sign-in checks.'},
    {title:'Common Download Problems',url:'/troubleshooting/download-problems/',desc:'Troubleshoot common download issues.'},
    {title:'Installation Troubleshooting',url:'/troubleshooting/installation-problems/',desc:'Resolve common setup issues.'},
    {title:'Frequently Asked Questions',url:'/help/faq/',desc:'Answers to common questions.'}
  ];
  input.addEventListener('input',function(){
    const q=input.value.trim().toLowerCase();
    results.innerHTML='';
    if(!q)return;
    const matches=pages.filter(p=>(p.title+' '+p.desc).toLowerCase().includes(q));
    if(!matches.length){results.textContent='No matching guides found.';return;}
    matches.forEach(p=>{const a=document.createElement('a');a.href=p.url;a.textContent=p.title;results.appendChild(a);});
  });
})();
