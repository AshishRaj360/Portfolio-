// EDIT YOUR CONTENT HERE. Leave a link as "" to hide its button.
const links = {
  LinkedIn: "https://www.linkedin.com/in/ethical-ashish/",
  Email: "mailto:mrashish8392@gmail.com",
  GitHub: "https://github.com/AshishRaj360",
  TryHackMe: "https://tryhackme.com/p/AsHiSh"
};

// To add a project: copy one { ... } block, paste it after a comma, and edit it.
const projects = [
 {title:"Penetration testing and red team simulations", side:"VAPT", summary:"Lab attack chains from reconnaissance to post-exploitation, including Active Directory.", what:"Penetration testing simulations in TryHackMe labs.", why:"To understand how an attack progresses end to end.", objective:"Practise full attack paths and report them clearly.", tools:"Nmap, Burp Suite, Gobuster, Metasploit, Hydra", did:"Performed reconnaissance, exploitation, privilege escalation, lateral movement and pivoting, simulated Active Directory attacks and documented the findings.", skills:"Attack chaining, privilege escalation, tunnelling, report writing", outcome:"Documented attack paths and findings in a structured report format.", relevance:"Mirrors the stages of an authorised penetration test.",
  evidence:{GitHub:"", Screenshots:"", "Write-up":"", Demo:"", "Technical documentation":""}},
 {title:"Metasploit: from enumeration to exploitation", side:"VAPT", summary:"SMB enumeration, a password attack and EternalBlue in TryHackMe labs.", what:"A TryHackMe lab on using Metasploit.", why:"To build hands-on practice in a legal lab environment.", objective:"Find exposed services, test a weak SMB password and exploit MS17-010.", tools:"Nmap, Metasploit", did:"Scanned ports and service versions, ran UDP and SMB login modules, then exploited EternalBlue on a Windows lab target.", skills:"Enumeration, module configuration, exploitation", outcome:"Recovered a weak SMB password and read the lab flag.", relevance:"Unpatched SMB and weak passwords can lead to full system compromise.",
  evidence:{GitHub:"", Screenshots:"", "Write-up":"", Demo:"", "Technical documentation":""}},
 {title:"Password hash cracking", side:"VAPT", summary:"Identifying and cracking hashes with Hashcat and John the Ripper.", what:"TryHackMe labs on hashing and John the Ripper.", why:"To build hands-on practice in a legal lab environment.", objective:"Identify hash types and test password strength.", tools:"Hashcat, John the Ripper, hash-id, unshadow", did:"Identified bcrypt, SHA-256, sha512crypt, Whirlpool and NT hashes and ran dictionary attacks, including on Linux shadow entries.", skills:"Hash identification, password auditing", outcome:"Recovered weak lab passwords using a common wordlist.", relevance:"Shows why long, unique passwords and restricted access to hash files matter.",
  evidence:{GitHub:"", Screenshots:"", "Write-up":"", Demo:"", "Technical documentation":""}},
 {title:"Social media OSINT investigation", side:"VAPT", summary:"Passive investigation of a fictional person in the KaffeeSec SoMeSINT room.", what:"A TryHackMe SOCMINT challenge with a fictional story.", why:"To build hands-on practice in a legal lab environment.", objective:"Gather information without interacting with the accounts.", tools:"SpiderFoot, browser developer tools", did:"Followed a username across social media, reviewed posts and images, and set up SpiderFoot on Kali.", skills:"Passive reconnaissance, pivoting between sources", outcome:"Answered investigation questions from public clues.", relevance:"Shows how much attackers can learn from public profiles.",
  evidence:{GitHub:"", Screenshots:"", "Write-up":"", Demo:"", "Technical documentation":""}},
 {title:"SOC detection and incident response lab", side:"SOC", summary:"Log monitoring, detection rules and incident investigation across three SIEM platforms.", what:"A hands-on SOC lab built through TryHackMe training.", why:"To practise the defender\u2019s side of security.", objective:"Monitor security events, detect suspicious activity and investigate incidents.", tools:"Splunk, Elastic, Microsoft Sentinel, KQL", did:"Integrated Windows, Linux and web server logs, created detection rules, filtered events with KQL, correlated logs, did preliminary forensic analysis and analysed phishing emails.", skills:"SIEM monitoring, log correlation, false positive identification, phishing analysis", outcome:"A working practice workflow from log collection to incident investigation.", relevance:"These are core tasks for a SOC analyst.",
  evidence:{GitHub:"", Screenshots:"", "Write-up":"", Demo:"", "Technical documentation":""}}
];

const learning = [{title:"TryHackMe",
  fields:{"Ranking (December 2026)":"Top 3%", "Highest streak":"390", "Rooms completed":"160+", Areas:"Metasploit, password cracking, OSINT", "Write-ups":"See the projects section"}, evidence:"https://tryhackme.com/p/AsHiSh"}];
const certs = [
 {title:"Network Defense Essentials", fields:{"Issued by": "EC-Council", "Areas": "TCP/IP, firewalls, IDS/IPS, VPNs", "Certificate no.": "280757"}, evidence:""},
 {title:"Ethical Hacking Essentials (EHE)", fields:{"Issued by": "EC-Council", "Issued": "December 2023", "Credential ID": "280502"}, evidence:""},
 {title:"Microsoft Cyber Suraksha", fields:{"Issued by": "Microsoft", "Credential ID": "194495-25227554-1246"}, evidence:""}];
const community = [
 {title:"Top 3% on TryHackMe", fields:{"What I did": "Completed 160+ hands-on rooms", "Result": "Top 3% global ranking"}, evidence:"https://tryhackme.com/p/AsHiSh"}];

// No need to edit below this line.
const $ = s => document.querySelector(s);
const button = (label, url) => url
  ? `<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>`
  : "";

document.querySelectorAll(".links").forEach(el =>
  el.innerHTML = Object.entries(links).map(([k,v]) => button(k,v)).join(""));

function showProjects(filter){
  $("#projectGrid").innerHTML = projects.map((p,i) => filter!=="All" && p.side!==filter ? "" :
    `<article class="card project ${p.side}"><span class="${p.side==="VAPT"?"red":"blue"}">${p.side}</span>
     <h3>${p.title}</h3><p>${p.summary}</p><button data-i="${i}">View project</button></article>`).join("");
}
showProjects("All");

document.querySelectorAll("[data-f]").forEach(b => b.onclick = () => {
  document.querySelectorAll("[data-f]").forEach(x => x.setAttribute("aria-pressed", x===b));
  showProjects(b.dataset.f);
});

const headings = {what:"What was the project?", why:"Why did I do it?", objective:"Objective",
  tools:"Tools and technologies", did:"What I did", skills:"Skills developed",
  outcome:"Outcome", relevance:"Real-world relevance"};

$("#projectGrid").onclick = e => {
  const p = projects[e.target.dataset.i];
  if(!p) return;
  $("#detail").innerHTML = `<h2>${p.title}</h2>` +
    Object.entries(headings).map(([k,h]) => `<h4>${h}</h4><p>${p[k]}</p>`).join("") +
    (Object.values(p.evidence).some(Boolean) ? `<h4>Evidence</h4><div class="links">${Object.entries(p.evidence).map(([k,v]) => button(k,v)).join("")}</div>` : "");
  $("#modal").showModal();
};
$("#close").onclick = () => $("#modal").close();

[["learnGrid",learning],["certGrid",certs],["communityGrid",community]].forEach(([id,list]) => {
  const label = {learnGrid:"Profile", certGrid:"Certificate"}[id] || "Evidence";
  $("#"+id).innerHTML = list.map(c => `<article class="card"><h3>${c.title}</h3>` +
    Object.entries(c.fields).map(([k,v]) => `<p><strong>${k}:</strong> ${v}</p>`).join("") +
    `<div class="links">${button(label,c.evidence)}</div></article>`).join("");
});
