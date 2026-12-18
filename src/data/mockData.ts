export interface FocusArea {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
}



export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tagline: string;
  summary: string;
  bio: string[];
  imageUrl?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  category: string;
  contentHTML?: string;
  imageFit?: 'cover' | 'contain';
  imageBgClass?: string;
}

export const focusAreas: FocusArea[] = [
  {
    id: 'gender-equality',
    title: 'Gender Equality',
    shortDesc: 'Advocating against gender-based violence, protecting child brides, and securing economic equality.',
    longDesc: 'EJI works to protect women and children from abuse, harmful practices and neglect. Through solution-based advocacy and media campaigns, we push for enforcement of the Child’s Rights Act and support survivors of gender-based violence in accessing legal remedies.',
    iconName: 'Scale'
  },
  {
    id: 'trial-watch',
    title: 'Trial Watch',
    shortDesc: 'Monitoring court proceedings and police detention to promote transparency and fair hearing.',
    longDesc: 'EJI monitors court proceedings and police detention facilities alongside the Administration of Criminal Justice Monitoring Committee and partner organisations, documenting compliance with the Administration of Criminal Justice Act and reporting findings publicly.',
    iconName: 'Eye'
  },
  {
    id: 'documentaries',
    title: 'Documentary Storytelling',
    shortDesc: 'Using visual storytelling to document human rights violations and support advocacy.',
    longDesc: 'EJI is developing a documentary practice that harnesses visual storytelling to record human rights violations — evidence of injustice that doubles as a tool for advocacy and public education.',
    iconName: 'Film'
  },
  {
    id: 'pro-bono',
    title: 'Pro Bono Services',
    shortDesc: 'Providing free legal aid and representation to indigent and unlawfully detained citizens.',
    longDesc: 'Many people are held awaiting trial without legal representation. EJI bridges that gap by connecting volunteer lawyers with indigent defendants and victims of rights violations, working to secure bail and contest unlawful detention.',
    iconName: 'Shield'
  },
  {
    id: 'investigative-reporting',
    title: 'Investigative Reporting',
    shortDesc: 'Uncovering corruption, police brutality, and systemic rights violations in vulnerable communities.',
    longDesc: 'EJI uses field investigation and public records to examine unlawful detention, police extortion and the misappropriation of public funds, publishing its findings to inform civic engagement and drive policy reform.',
    iconName: 'FileText'
  }
];



export const newsArticles: NewsArticle[] = [
  {
    id: 'news-10',
    title: "Can Section 174 Become A Constitutional Safeguard for Targeted Journalists facing Criminal Prosecutions?",
    excerpt: "When investigative reporting brings journalists into conflict with powerful interests, the criminal justice system can become another arena of contestation. In a democracy, the freedom to investigate, question and report on matters of public interest is not merely a privilege enjoyed by journalists. It is an important part of how citizens hold public institutions accountable.",
    content: `Can Section 174 Become A Constitutional Safeguard for Targeted Journalists facing Criminal Prosecutions?

When investigative reporting brings journalists into conflict with powerful interests, the criminal justice system can become another arena of contestation.

In a democracy, the freedom to investigate, question and report on matters of public interest is not merely a privilege enjoyed by journalists. It is an important part of how citizens hold public institutions accountable.

Yet, there is an important question: what constitutional safeguards exist to ensure that criminal prosecution does not become a tool for discouraging legitimate public-interest journalism?

The recent prosecution of Foundation for Investigative Journalism (FIJ) journalists, Daniel Ojukwu and Fisayo Soyombo, brings this question into focus.

The journalists are facing charges under Section 24 of the Cybercrimes (Prohibition, Prevention, etc.) Act, as amended in 2024, arising from FIJ publications examining alleged irregularities in government-funded projects under Princess Adejoke Orelope-Adefulire, the Office of the Senior Special Assistant to the President on Sustainable Development Goals.

The prosecution alleges that the publications were intended to harass the public official concerned and place her in fear of death, violence or bodily harm. Both journalists have pleaded not guilty.

Beyond the allegations and the legal arguments that will eventually be determined by the court, the case raises a broader question about the relationship between cybercrime legislation, freedom of expression and accountability journalism.

It is against this background that Section 174 of the Constitution of the Federal Republic of Nigeria deserves renewed attention.

Under Section 174(1)(c), the Attorney-General of the Federation (AGF) has the constitutional authority to discontinue criminal proceedings at any stage before judgment, whether those proceedings were instituted by the Attorney-General or another authority or person. This power is commonly known as nolle prosequi, a Latin expression meaning “I do not wish to proceed with the prosecution.”

Importantly, this is not merely a theoretical constitutional provision. The Supreme Court has clarified its operation in Audu v. Attorney-General of the Federation (2013) 8 NWLR (Pt. 1355) 175. In the judgment, Rhodes-Vivour, JSC, explained that the Attorney-General may enter a nolle prosequi at any stage of criminal proceedings before judgment, either by informing the court orally or through an appropriate process. Once the notice is brought to the attention of the presiding judge, the accused person must be discharged from the charge concerned.

The Supreme Court further established that a judge before whom a nolle prosequi is entered has no authority to demand an explanation from the Attorney-General as to why the power was exercised. In other words, the court cannot interrogate the Attorney-General’s reasons for invoking this constitutional discretion.

This interpretation demonstrates the considerable weight the Constitution places on the office of the Attorney-General in the administration of criminal justice. However, that discretion must be understood alongside Section 174(3), which requires the Attorney-General, in exercising these powers, to have regard to three considerations: public interest, the interest of justice and the need to prevent abuse of legal process.

These are particularly important considerations in cases involving journalists and citizens whose activities expose possible wrongdoing in public institutions.

The Attorney-General is not simply the government’s principal legal representative. The office carries a constitutional responsibility that extends to the administration of justice and the protection of the public interest. The interests of government officials, however legitimate, are not necessarily synonymous with the interests of the Nigerian public.

Where a criminal prosecution raises credible concerns about the use of legislation to intimidate journalists, the AGF has an opportunity to examine whether continuing such proceedings genuinely advances justice or risks turning the legal process into an instrument of intimidation.

Similarly, the Nigerian Bar Association whose in part states ‘defending the rule of law, human rights, and the independence of the Bar and Judiciary’ also have core roles to play in ensuring press freedom is not suppressed in our dear democracy

The President of the Nigerian Bar Association (NBA), Oyinkansola Badejo-Okusanya, while speaking on Monday 14th, December, 2026 at the opening of the Federal High Court’s 2026/2027 Legal Year and the 42nd Annual Judges’ Conference in Abuja also raised concerns over the use of Nigeria’s Cybercrimes Act to prosecute journalists and other members of society.

Badejo described the use of the criminal process against journalists for what they published as a matter that has “troubled the Bar and the nation” in recent years.

This is not to suggest that journalists should be exempt from the law. Investigative reporting must still meet standards of accuracy, fairness, responsible sourcing and respect for individual rights. Public office holders must equally retain the right to seek legal remedies where they have suffered genuine unlawful harm.

But there is an important distinction between holding journalists accountable for demonstrable unlawful conduct and pursuing criminal proceedings in circumstances that could discourage legitimate scrutiny of public affairs.

The implications extend beyond the journalists standing before the court. When publishing an investigation can result in arrest, detention, criminal charges and the prospect of imprisonment, other journalists may think twice before pursuing similar stories. Citizens who share information about suspected corruption may equally become reluctant to speak. The resulting silence may leave public institutions with less scrutiny and citizens with fewer means of demanding accountability.

This is where Section 174 becomes particularly relevant. Attorney-General Lateef Fagbemi has the constitutional discretion to examine whether the continued prosecution of cases of this nature serves the public interest, advances justice or risks perpetuating an abuse of legal process.

Nolle prosequi should not be understood as a favour to journalists or an endorsement of every claim made in their publications. Rather, it is a constitutional instrument for ensuring that the machinery of criminal justice is not pursued at the expense of justice itself.

Ultimately, the public interest is larger than the reputation of any individual office holder or institution. It includes the right of citizens to know how public resources are managed, the ability of journalists to investigate matters of public concern, and the freedom to question those entrusted with public responsibilities.

Bernard Daniel is a Nigeria human rights lawyer and journalist advancing access to justice, rule of law and social accountability through the integration of law and media.`,
    author: 'Bernard Daniel',
    date: 'December 18, 2026',
    readTime: '7 min read',
    imageUrl: '/images/section-174-cfrn/image1.jpg',
    imageFit: 'contain',
    imageBgClass: 'bg-gradient-to-r from-[#c7beb0] via-[#cfc5b6] to-[#d7cbba]',
    category: 'Blog posts',
    contentHTML: `
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Can Section 174 Become A Constitutional Safeguard for Targeted Journalists facing Criminal Prosecutions?</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700"><em>When</em> investigative reporting brings journalists into conflict with powerful interests, the criminal justice system can become another arena of contestation.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">In a democracy, the freedom to investigate, question and report on matters of public interest is not merely a privilege enjoyed by journalists. It is an important part of how citizens hold public institutions accountable.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Yet, there is an important question: what constitutional safeguards exist to ensure that criminal prosecution does not become a tool for discouraging legitimate public-interest journalism?</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The <a href="https://www.premiumtimesng.com/opinion/929595-daniel-ojukwu-and-fisayo-soyombo-justice-deferred-bail-presumption-of-innocence-and-a-dangerous-precedent-by-olufunke-adeoye.html" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">recent</a> prosecution of Foundation for Investigative Journalism (FIJ) journalists, Daniel Ojukwu and Fisayo Soyombo, brings this question into focus.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The journalists are facing charges under Section 24 of the Cybercrimes (Prohibition, Prevention, etc.) Act, as amended in 2024, arising from FIJ publications examining alleged irregularities in government-funded projects under Princess Adejoke Orelope-Adefulire, the Office of the Senior Special Assistant to the President on Sustainable Development Goals.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The prosecution alleges that the publications were intended to harass the public official concerned and place her in fear of death, violence or bodily harm. Both journalists have pleaded not guilty.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Beyond the allegations and the legal arguments that will eventually be determined by the court, the case raises a broader question about the relationship between cybercrime legislation, freedom of expression and accountability journalism.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">It is against this background that Section 174 of the Constitution of the Federal Republic of Nigeria deserves renewed attention.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Under Section 174(1)(c), the Attorney-General of the Federation (AGF) has the constitutional authority to discontinue criminal proceedings at any stage before judgment, whether those proceedings were instituted by the Attorney-General or another authority or person. This power is commonly known as <em>nolle prosequi</em>, a Latin expression meaning “I do not wish to proceed with the prosecution.”</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Importantly, this is not merely a theoretical constitutional provision. The Supreme Court has clarified its operation in <em>Audu v. Attorney-General of the Federation (2013) 8 NWLR (Pt. 1355) 175</em>. In the judgment, Rhodes-Vivour, JSC, explained that the Attorney-General may enter a nolle prosequi at any stage of criminal proceedings before judgment, either by informing the court orally or through an appropriate process. Once the notice is brought to the attention of the presiding judge, the accused person must be discharged from the charge concerned.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Supreme Court further established that a judge before whom a nolle prosequi is entered has no authority to demand an explanation from the Attorney-General as to why the power was exercised. In other words, the court cannot interrogate the Attorney-General’s reasons for invoking this constitutional discretion.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">This interpretation demonstrates the considerable weight the Constitution places on the office of the Attorney-General in the administration of criminal justice. However, that discretion must be understood alongside Section 174(3), which requires the Attorney-General, in exercising these powers, to have regard to three considerations: public interest, the interest of justice and the need to prevent abuse of legal process.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">These are particularly important considerations in cases involving journalists and citizens whose activities expose possible wrongdoing in public institutions.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Attorney-General is not simply the government’s principal legal representative. The office carries a constitutional responsibility that extends to the administration of justice and the protection of the public interest. The interests of government officials, however legitimate, are not necessarily synonymous with the interests of the Nigerian public.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Where a criminal prosecution raises credible concerns about the use of legislation to intimidate journalists, the AGF has an opportunity to examine whether continuing such proceedings genuinely advances justice or risks turning the legal process into an instrument of intimidation.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Similarly, the Nigerian Bar Association whose in part states ‘defending the rule of law, human rights, and the independence of the Bar and Judiciary’ also have core roles to play in ensuring press freedom is not suppressed in our dear democracy</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The President of the Nigerian Bar Association (NBA), Oyinkansola Badejo-Okusanya, while <a href="https://www.premiumtimesng.com/news/headlines/932444-nba-president-raises-concerns-over-use-of-cybercrimes-act-against-journalists-nigerians.html" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">speaking</a> on Monday 14th, December, 2026 at the opening of the Federal High Court’s 2026/2027 Legal Year and the 42nd Annual Judges’ Conference in Abuja also raised concerns over the use of Nigeria’s Cybercrimes Act to prosecute journalists and other members of society.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Badejo described the use of the criminal process against journalists for what they published as a matter that has “troubled the Bar and the nation” in recent years.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">This is not to suggest that journalists should be exempt from the law. Investigative reporting must still meet standards of accuracy, fairness, responsible sourcing and respect for individual rights. Public office holders must equally retain the right to seek legal remedies where they have suffered genuine unlawful harm.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">But there is an important distinction between holding journalists accountable for demonstrable unlawful conduct and pursuing criminal proceedings in circumstances that could discourage legitimate scrutiny of public affairs.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The implications extend beyond the journalists standing before the court. When publishing an investigation can result in arrest, detention, criminal charges and the prospect of imprisonment, other journalists may think twice before pursuing similar stories. Citizens who share information about suspected corruption may equally become reluctant to speak. The resulting silence may leave public institutions with less scrutiny and citizens with fewer means of demanding accountability.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">This is where Section 174 becomes particularly relevant. Attorney-General Lateef Fagbemi has the constitutional discretion to examine whether the continued prosecution of cases of this nature serves the public interest, advances justice or risks perpetuating an abuse of legal process.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700"><em>Nolle prosequi</em> should not be understood as a favour to journalists or an endorsement of every claim made in their publications. Rather, it is a constitutional instrument for ensuring that the machinery of criminal justice is not pursued at the expense of justice itself.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Ultimately, the public interest is larger than the reputation of any individual office holder or institution. It includes the right of citizens to know how public resources are managed, the ability of journalists to investigate matters of public concern, and the freedom to question those entrusted with public responsibilities.</p>
<p class="mt-14 pt-6 border-t border-slate-200 text-sm italic text-slate-500"><em>Bernard Daniel is a Nigeria human rights lawyer and journalist advancing access to justice, rule of law and social accountability through the integration of law and media.</em></p>
`
  },
  {
    id: 'news-9',
    title: "Youth Justice Watch Moves from Training to Action as Fellows Commence Court Monitoring Across the FCT",
    excerpt: "Following a two-day capacity-building programme, four Youth Justice Watch fellows have commenced structured monitoring of Magistrates’ Courts across the Federal Capital Territory, Abuja. The exercise, which began on 23 November 2026, will run until 12 December 2026.",
    content: `Youth Justice Watch Moves from Training to Action as Fellows Commence Court Monitoring Across the FCT

Following a two-day capacity-building programme, four Youth Justice Watch fellows have commenced structured monitoring of Magistrates’ Courts across the Federal Capital Territory, Abuja. The exercise, which began on 23 November 2026, will run until 12 December 2026.

Youth Justice Watch is a pilot project under Equal Justice Initiative’s Trial Watch Programme aimed at justice sector accountability, capacity building and promoting balanced knowledge of the criminal trial processes.

The journey from understanding the justice system to actively observing its processes has begun for the fellows of Youth Justice Watch, an initiative of Equal Justice Initiative (EJI) designed to strengthen youth participation in justice monitoring, accountability and reform.

The commencement of court monitoring follows the successful completion of a two-day capacity-building training organised to prepare selected fellows for the responsibilities of observing, understanding and documenting court proceedings.

Building the Knowledge and Skills for Justice Monitoring

The training brought together five facilitators who delivered sessions covering essential areas of justice administration and responsible reporting.

Key areas of learning included law, ethics, privacy, understanding criminal trial proceedings and justice reporting. These sessions were delivered by Bernard Daniel, ED Equal Justice Initiative. Nmwaret Dimas, Legal Associate at Citizens’ Gavel. Abdullahi Tijani, Managing Editor, The Liberalist Centre. Goodness James, Founder Project 29 Foundation. And Cynthia Chukwu, Human Rights Lawyer. The training was designed to provide fellows with a foundational understanding of the legal and ethical considerations involved in observing court proceedings and documenting justice-related information.

Recognising that effective court monitoring requires more than theoretical knowledge, the programme incorporated practical simulation exercises. These sessions allowed fellows to engage with simulated courtroom situations, apply the concepts introduced during the training and develop a better appreciation of the procedures, responsibilities and professional boundaries involved in justice monitoring.

The practical component was particularly important in preparing participants for the realities of courtroom observation, where accuracy, objectivity, confidentiality and respect for judicial processes are essential.

From the Training Room to the Magistrates’ Courts

With the completion of the training, four fellows have now transitioned into the field.

On Monday, 23 November 2026, the fellows commenced court monitoring across selected Magistrates’ Courts (Life camp, Kubwa, Wuse Zone 6 and Gwagwalada) in the Federal Capital Territory, Abuja. The exercise is scheduled to continue until 12 December 2026.

During this period, fellows will undertake structured observation and documentation of court proceedings, applying the knowledge and ethical principles acquired during their training.

The monitoring exercise is intended to generate informed observations and contribute to a better understanding of how justice is administered at the Magistrates’ Court level.

It also provides an opportunity for young people to engage directly with the justice system, not as passive observers, but as trained participants in a broader effort to promote transparency, accountability and access to justice.

Why Does Youth Justice Watch Matters?

Justice reform requires informed participation, credible information and sustained attention to the institutions responsible for administering justice.

By equipping young people with the knowledge and tools to observe and document judicial processes responsibly, Youth Justice Watch seeks to contribute to a more informed civic conversation about the administration of justice.

The initiative recognises the importance of youth participation in strengthening accountability and building public understanding of the justice system.

As the fellows continue their monitoring activities across the FCT, their observations will form part of the project’s broader effort to support evidence-based engagement with justice administration and reform.

The work has moved from preparation to practice. And for Youth Justice Watch, the courtroom is now the classroom.`,
    author: 'Bernard Daniel',
    date: 'December 1, 2026',
    readTime: '4 min read',
    imageUrl: '/images/youth-justice-watch/image1.jpg',
    category: 'Trial Watch',
    contentHTML: `
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Youth Justice Watch Moves from Training to Action as Fellows Commence Court Monitoring Across the FCT</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Following a two-day capacity-building programme, four Youth Justice Watch fellows have commenced structured monitoring of Magistrates’ Courts across the Federal Capital Territory, Abuja. The exercise, which began on 23 November 2026, will run until 12 December 2026.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Youth Justice Watch is a pilot project under Equal Justice Initiative’s Trial Watch Programme aimed at justice sector accountability, capacity building and promoting balanced knowledge of the criminal trial processes.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The journey from understanding the justice system to actively observing its processes has begun for the fellows of Youth Justice Watch, an initiative of Equal Justice Initiative (EJI) designed to strengthen youth participation in justice monitoring, accountability and reform.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The commencement of court monitoring follows the successful completion of a two-day capacity-building training organised to prepare selected fellows for the responsibilities of observing, understanding and documenting court proceedings.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Building the Knowledge and Skills for Justice Monitoring</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The training brought together five facilitators who delivered sessions covering essential areas of justice administration and responsible reporting.</p>
<img src="/images/youth-justice-watch/image2.jpg" alt="A facilitator leading a session on communicating justice through storytelling and advocacy during the Youth Justice Watch training" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Key areas of learning included law, ethics, privacy, understanding criminal trial proceedings and justice reporting. These sessions were delivered by Bernard Daniel, ED Equal Justice Initiative. Nmwaret Dimas, Legal Associate at Citizens’ Gavel. Abdullahi Tijani, Managing Editor, The Liberalist Centre. Goodness James, Founder Project 29 Foundation. And Cynthia Chukwu, Human Rights Lawyer. The training was designed to provide fellows with a foundational understanding of the legal and ethical considerations involved in observing court proceedings and documenting justice-related information.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Recognising that effective court monitoring requires more than theoretical knowledge, the programme incorporated practical simulation exercises. These sessions allowed fellows to engage with simulated courtroom situations, apply the concepts introduced during the training and develop a better appreciation of the procedures, responsibilities and professional boundaries involved in justice monitoring.</p>
<img src="/images/youth-justice-watch/image3.jpg" alt="Youth Justice Watch fellows taking notes during practical courtroom simulation exercises" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The practical component was particularly important in preparing participants for the realities of courtroom observation, where accuracy, objectivity, confidentiality and respect for judicial processes are essential.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">From the Training Room to the Magistrates’ Courts</strong></h4>
<img src="/images/youth-justice-watch/image4.jpg" alt="The four Youth Justice Watch fellows in Equal Justice Initiative shirts ahead of commencing Magistrates' Court monitoring across the FCT" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">With the completion of the training, four fellows have now transitioned into the field.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On Monday, 23 November 2026, the fellows commenced court monitoring across selected Magistrates’ Courts (Life camp, Kubwa, Wuse Zone 6 and Gwagwalada) in the Federal Capital Territory, Abuja. The exercise is scheduled to continue until 12 December 2026.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">During this period, fellows will undertake structured observation and documentation of court proceedings, applying the knowledge and ethical principles acquired during their training.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The monitoring exercise is intended to generate informed observations and contribute to a better understanding of how justice is administered at the Magistrates’ Court level.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">It also provides an opportunity for young people to engage directly with the justice system, not as passive observers, but as trained participants in a broader effort to promote transparency, accountability and access to justice.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Why Does Youth Justice Watch Matters?</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Justice reform requires informed participation, credible information and sustained attention to the institutions responsible for administering justice.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">By equipping young people with the knowledge and tools to observe and document judicial processes responsibly, Youth Justice Watch seeks to contribute to a more informed civic conversation about the administration of justice.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The initiative recognises the importance of youth participation in strengthening accountability and building public understanding of the justice system.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">As the fellows continue their monitoring activities across the FCT, their observations will form part of the project’s broader effort to support evidence-based engagement with justice administration and reform.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The work has moved from preparation to practice. And for Youth Justice Watch, the courtroom is now the classroom.</p>
`
  },
  {
    id: 'news-8',
    title: "EJI September 2026 Police Oversight Report: ACJMC Reviews Detainee Cases Across Abuja Police Divisions",
    excerpt: "Equal Justice Initiative (EJI) together with The Administration of Criminal Justice Monitoring Committee (ACJMC), in collaboration with magistrates and other civil society organisations, conducted police oversight visits to several police divisions in Abuja during September 2026. The visits reviewed detainees’ cases, the allegations against them and the directives issued regarding their continued detention, release on bail, transfer for further investigation or arraignment in court.",
    content: `EJI September 2026 Police Oversight Report: ACJMC Reviews Detainee Cases Across Abuja Police Divisions

Equal Justice Initiative (EJI) together with The Administration of Criminal Justice Monitoring Committee (ACJMC), in collaboration with magistrates and other civil society organisations, conducted police oversight visits to several police divisions in Abuja during September 2026. The visits reviewed detainees’ cases, the allegations against them and the directives issued regarding their continued detention, release on bail, transfer for further investigation or arraignment in court.

Police oversight visits remain an important part of monitoring the administration of criminal justice, promoting due process and identifying cases where continued detention or delays in the handling of a case require attention.

During September, the visits covered Bwari, Ushafa, Nyanya, Apo, Maitama and Lugbe Police Stations. The exercise involved ACJMC and, during the visits to Nyanya, Apo and Maitama, magistrates, Citizens’ Gavel, AWJAI and the Nigerian Bar Association (NBA).

Bwari Police Division

On Thursday, 3 September 2026, the team visited Bwari Police Division, Abuja, where it reviewed the cases of seven (7) detainees, most of whom were between 18 and 35 years old. The cases involved allegations including theft, causing hurt, public nuisance and illegal possession of arms.

Among the cases reviewed was that of Salisbury Adamu, aged 20, who was arrested on 31 August 2026 over an allegation of theft. According to the visit notes, no evidence directly linking him to the alleged offence was identified during the review. The Magistrate subsequently directed that he be released on police bail pending the arrival of his surety.

The team also reviewed the cases of Dennis Bia, aged 35; Henry Jikdonald, aged 31; and Clement Jikdonald, aged 34. All three were arrested on 2 September 2026 over allegations of constituting a public nuisance and causing hurt. They were ordered to be released on bail as it was a matter between siblings which ordinarily shouldn’t have escalated into detention

In another case, Gabriel Abraham, aged 25, and Ochikpa Emmanuel, aged 18, were arrested on 3 September 2026 over allegations of verbal insult. The review found no valid legal basis for their arrest as recorded in the visit notes, with the matter considered civil in nature. Hence, the Magistrate directed that they be released unconditionally.

The team further reviewed the case of Muhammed Abdul, aged 20, who was arrested on 31 August 2026 over allegations of illegal possession of arms and housebreaking. He was scheduled to be transferred to the State Criminal Investigation Department (CID) for further investigation.

The final case recorded at Bwari concerned David Bruno, aged 23, who was arrested over an allegation of theft. The directive was for him to be charged to court.

Ushafa Police Division

On 3 September 2026, the team also visited Ushafa Police Division, Abuja, where it reviewed cases involving allegations including criminal trespass, theft, housebreaking and rape.

Augustine David, aged 67, was arrested on 3 September 2026. His case remained under investigation at the time of the visit, and the directive was for him to be arraigned within the prescribed time.

Danjuma Francis, aged 22, was arrested on 2 September 2026 over allegations of criminal trespass, theft and housebreaking. He was expected to be arraigned in court.

The team also reviewed the cases of Sunday Bulus, aged 40, and Solomon Tewase, aged 35, who were recorded as having directives for their cases to be charged to court. Bulus was arrested on 2 September, while Tewase was arrested on 3 September 2026.

Similarly, Shadrach Williams, aged 30, and Tijanu Awoluba, aged 27, were arrested on 31 August and 1 September 2026, respectively, over allegations of theft. Both cases were marked for arraignment in court.

The final case recorded was that of Moses, aged 17, who was accused of raping a 16 year old girl classified as a minor. However the Magistrate upon speaking to the police and the young girl established that the intercourse was totally consensual and both parties involved are minors. Moses can not be criminally liable as a minor. The magistrate also clarified stating that while sex by an adult with a minor constitute an offence of rape, however the position becomes different when two minors are involved. He was ordered to be released and not detained.

Oversight Visits to Nyanya, Apo and Maitama Police Stations

Between 21 and 24 September 2026, ACJMC, in collaboration with magistrates, Citizens’ Gavel, AWJAI and the NBA, conducted oversight visits to Nyanya, Apo and Maitama Police Stations in Abuja.

The visits examined the status of detainees, the allegations against them and the directives relating to their cases. The records provided listed 12 detainees across the three stations.

Nyanya Police Station

At Nyanya Police Station, the team reviewed three cases.

Chukwuka Uzo, aged 35, was arrested over an allegation involving possession of a stolen vehicle. His case had been charged to court, and he was awaiting his hearing.

Al Bulama, aged 52, was being held over an allegation of rape. The directive recorded in the notes was for his transfer to the State Command.

The third case concerned Idowu Gagar, aged 39, who was arrested over an alleged breach of trust. His case was marked for arraignment in court.

Apo Police Station

At Apo Police Station, the team reviewed the case of Innocent Solomon, aged 34, who was arrested on 21 September 2026 over an allegation of theft. The directive was for him to be charged to court.

Maitama Police Station

At Maitama Police Station, the team reviewed eight detainee cases.

Sadiq Yusuf, aged 30, was arrested on 21 September 2026 over an allegation of theft and was to be charged to court. Adam Lawal, aged 28, was arrested on 22 September 2026 for allegedly receiving stolen property and was also marked for arraignment.

The team further reviewed the cases of Abraham Gideon, aged 25, who was accused of the theft of two mobile phones, and Daniel Poyi, aged 38, who was held over an allegation of theft. The arrest dates for both men were conflicting from records of Police and detainees accounts, but the directives were for their cases to be charged to court.

Ibrahim Michael, aged 19, was arrested on 20 September 2026 over an allegation of causing grievous hurt and was to be charged to court. Aminu Habib, aged 21, was arrested on 23 September 2026 over an alleged breach of trust, and his case remained under investigation.

The case of Ukah Peter, aged 28, who was arrested on 23 September 2026 over an allegation of theft, however the Magistrate admitted him to bail for lack of sufficient evidence.

The final case concerned Abubakar Aminu, aged 28, who was arrested on 4 September 2026 over an allegation relating to drug use. His case was to be transferred for further investigation or be arraigned appropriately.

Lugbe Police Station

On 24 September 2026, the team conducted a police oversight visit to Lugbe Police Station.

Three detainees were interviewed: Elshadai Ilyas, aged 25; Suleiman Rabiu, aged 24; and Ibrahim Hassan, aged 30. All three were reportedly arrested in connection with allegations involving possession of drugs, and the directive was for them to be transferred for further investigation.

The team also noted from the records of the police station three other detainees had already been charged to court before the team arrived.

Why Police Oversight Matters

The September visits highlight the importance of regularly reviewing the circumstances of detention, the legal basis for arrest and the progress of cases within police custody. Such monitoring can help identify cases requiring release, bail, further investigation or timely arraignment, while supporting compliance with due process.

For the Equal Justice Initiative (EJI), police oversight is part of a broader commitment to strengthening access to justice and public accountability through law, media and social accountability. Documenting the status of detainees and the directives made during oversight visits provides a record that can inform engagement with justice-sector institutions and help draw attention to delays or procedural concerns.

Equal Justice Initiative (EJI) promotes access to justice, due process and accountable justice institutions through legal advocacy, public-interest media and social accountability.`,
    author: 'Bernard Daniel & Hauwa Tauhid',
    date: 'October 17, 2026',
    readTime: '7 min read',
    imageUrl: '/images/september-police-oversight/image4.jpg',
    category: 'ACJMC Oversight',
    contentHTML: `
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">EJI September 2026 Police Oversight Report: ACJMC Reviews Detainee Cases Across Abuja Police Divisions</strong></h4>
<img src="/images/september-police-oversight/image4.jpg" alt="EJI and ACJMC oversight team with police officers outside the Bwari Divisional Headquarters of the Nigeria Police Force, FCT" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="-mt-8 mb-10 text-xs sm:text-sm text-slate-500 italic text-center">Photo Credit: Equal Justice Media</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Equal Justice Initiative (EJI) together with The Administration of Criminal Justice Monitoring Committee (ACJMC), in collaboration with magistrates and other civil society organisations, conducted police oversight visits to several police divisions in Abuja during September 2026. The visits reviewed detainees’ cases, the allegations against them and the directives issued regarding their continued detention, release on bail, transfer for further investigation or arraignment in court.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Police oversight visits remain an important part of monitoring the administration of criminal justice, promoting due process and identifying cases where continued detention or delays in the handling of a case require attention.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">During September, the visits covered Bwari, Ushafa, Nyanya, Apo, Maitama and Lugbe Police Stations. The exercise involved ACJMC and, during the visits to Nyanya, Apo and Maitama, magistrates, Citizens’ Gavel, AWJAI and the Nigerian Bar Association (NBA).</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Bwari Police Division</strong></h4>
<img src="/images/september-police-oversight/image5.jpg" alt="Oversight team and police officers at the entrance of Bwari Police Division, Abuja" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On Thursday, 3 September 2026, the team visited Bwari Police Division, Abuja, where it reviewed the cases of seven (7) detainees, most of whom were between 18 and 35 years old. The cases involved allegations including theft, causing hurt, public nuisance and illegal possession of arms.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Among the cases reviewed was that of Salisbury Adamu, aged 20, who was arrested on 31 August 2026 over an allegation of theft. According to the visit notes, no evidence directly linking him to the alleged offence was identified during the review. The Magistrate subsequently directed that he be released on police bail pending the arrival of his surety.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The team also reviewed the cases of Dennis Bia, aged 35; Henry Jikdonald, aged 31; and Clement Jikdonald, aged 34. All three were arrested on 2 September 2026 over allegations of constituting a public nuisance and causing hurt. They were ordered to be released on bail as it was a matter between siblings which ordinarily shouldn’t have escalated into detention</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">In another case, Gabriel Abraham, aged 25, and Ochikpa Emmanuel, aged 18, were arrested on 3 September 2026 over allegations of verbal insult. The review found no valid legal basis for their arrest as recorded in the visit notes, with the matter considered civil in nature. Hence, the Magistrate directed that they be released unconditionally.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The team further reviewed the case of Muhammed Abdul, aged 20, who was arrested on 31 August 2026 over allegations of illegal possession of arms and housebreaking. He was scheduled to be transferred to the State Criminal Investigation Department (CID) for further investigation.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The final case recorded at Bwari concerned David Bruno, aged 23, who was arrested over an allegation of theft. The directive was for him to be charged to court.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Ushafa Police Division</strong></h4>
<img src="/images/september-police-oversight/image6.jpg" alt="Oversight team with police officers on the steps of Ushafa Police Division, beneath a sign reading &quot;Bail is free&quot;" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On 3 September 2026, the team also visited Ushafa Police Division, Abuja, where it reviewed cases involving allegations including criminal trespass, theft, housebreaking and rape.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Augustine David, aged 67, was arrested on 3 September 2026. His case remained under investigation at the time of the visit, and the directive was for him to be arraigned within the prescribed time.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Danjuma Francis, aged 22, was arrested on 2 September 2026 over allegations of criminal trespass, theft and housebreaking. He was expected to be arraigned in court.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The team also reviewed the cases of Sunday Bulus, aged 40, and Solomon Tewase, aged 35, who were recorded as having directives for their cases to be charged to court. Bulus was arrested on 2 September, while Tewase was arrested on 3 September 2026.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Similarly, Shadrach Williams, aged 30, and Tijanu Awoluba, aged 27, were arrested on 31 August and 1 September 2026, respectively, over allegations of theft. Both cases were marked for arraignment in court.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The final case recorded was that of Moses, aged 17, who was accused of raping a 16 year old girl classified as a minor. However the Magistrate upon speaking to the police and the young girl established that the intercourse was totally consensual and both parties involved are minors. Moses can not be criminally liable as a minor. The magistrate also clarified stating that while sex by an adult with a minor constitute an offence of rape, however the position becomes different when two minors are involved. He was ordered to be released and not detained.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Oversight Visits to Nyanya, Apo and Maitama Police Stations</strong></h4>
<img src="/images/september-police-oversight/image1.jpg" alt="Magistrates, ACJMC members and civil society representatives during the September oversight visits to police stations in Abuja" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Between 21 and 24 September 2026, ACJMC, in collaboration with magistrates, Citizens’ Gavel, AWJAI and the NBA, conducted oversight visits to Nyanya, Apo and Maitama Police Stations in Abuja.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The visits examined the status of detainees, the allegations against them and the directives relating to their cases. The records provided listed 12 detainees across the three stations.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Nyanya Police Station</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">At Nyanya Police Station, the team reviewed three cases.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Chukwuka Uzo, aged 35, was arrested over an allegation involving possession of a stolen vehicle. His case had been charged to court, and he was awaiting his hearing.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Al Bulama, aged 52, was being held over an allegation of rape. The directive recorded in the notes was for his transfer to the State Command.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The third case concerned Idowu Gagar, aged 39, who was arrested over an alleged breach of trust. His case was marked for arraignment in court.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Apo Police Station</strong></h4>
<img src="/images/september-police-oversight/image2.jpg" alt="Oversight team outside the Apo Divisional Headquarters, FCT Abuja" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">At Apo Police Station, the team reviewed the case of Innocent Solomon, aged 34, who was arrested on 21 September 2026 over an allegation of theft. The directive was for him to be charged to court.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Maitama Police Station</strong></h4>
<img src="/images/september-police-oversight/image3.jpg" alt="Oversight team with a police officer outside the Maitama Divisional Headquarters of the Nigeria Police Force, FCT Abuja" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">At Maitama Police Station, the team reviewed eight detainee cases.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Sadiq Yusuf, aged 30, was arrested on 21 September 2026 over an allegation of theft and was to be charged to court. Adam Lawal, aged 28, was arrested on 22 September 2026 for allegedly receiving stolen property and was also marked for arraignment.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The team further reviewed the cases of Abraham Gideon, aged 25, who was accused of the theft of two mobile phones, and Daniel Poyi, aged 38, who was held over an allegation of theft. The arrest dates for both men were conflicting from records of Police and detainees accounts, but the directives were for their cases to be charged to court.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Ibrahim Michael, aged 19, was arrested on 20 September 2026 over an allegation of causing grievous hurt and was to be charged to court. Aminu Habib, aged 21, was arrested on 23 September 2026 over an alleged breach of trust, and his case remained under investigation.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The case of Ukah Peter, aged 28, who was arrested on 23 September 2026 over an allegation of theft, however the Magistrate admitted him to bail for lack of sufficient evidence.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The final case concerned Abubakar Aminu, aged 28, who was arrested on 4 September 2026 over an allegation relating to drug use. His case was to be transferred for further investigation or be arraigned appropriately.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Lugbe Police Station</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On 24 September 2026, the team conducted a police oversight visit to Lugbe Police Station.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Three detainees were interviewed: Elshadai Ilyas, aged 25; Suleiman Rabiu, aged 24; and Ibrahim Hassan, aged 30. All three were reportedly arrested in connection with allegations involving possession of drugs, and the directive was for them to be transferred for further investigation.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The team also noted from the records of the police station three other detainees had already been charged to court before the team arrived.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Why Police Oversight Matters</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The September visits highlight the importance of regularly reviewing the circumstances of detention, the legal basis for arrest and the progress of cases within police custody. Such monitoring can help identify cases requiring release, bail, further investigation or timely arraignment, while supporting compliance with due process.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">For the Equal Justice Initiative (EJI), police oversight is part of a broader commitment to strengthening access to justice and public accountability through law, media and social accountability. Documenting the status of detainees and the directives made during oversight visits provides a record that can inform engagement with justice-sector institutions and help draw attention to delays or procedural concerns.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Equal Justice Initiative (EJI) promotes access to justice, due process and accountable justice institutions through legal advocacy, public-interest media and social accountability.</p>
`
  },
  {
    id: 'news-7',
    title: "August Police Monitoring: EJI Raises Concern Over Prolonged Detention and Rising Sexual Offence Cases",
    excerpt: "Monitoring visits to police detention facilities across the Federal Capital Territory in August 2026 found suspects held beyond the statutory period without valid remand orders, only one detainee with access to a lawyer, and a rise in allegations of sexual offences involving minors.",
    content: `August Police Monitoring: EJI Raises Concern Over Prolonged Detention and Rising Sexual Offence Cases

Bernard Daniel

Monitoring visits to police detention facilities across the Federal Capital Territory in August 2026 have raised fresh concerns over suspects being held beyond the statutory period without valid remand orders, limited access to legal representation and an increase in allegations of sexual offences involving minors.

The monitoring exercise was conducted by the Administration of Criminal Justice Monitoring Committee (ACJMC), alongside Equal Justice Initiative (EJI),Citizens' Gavel, the Asabe Waziri Justice Advocacy Initiative (AWJAI) and representatives of the Nigerian Bar Association.

The visits formed part of ongoing efforts to promote compliance with the Administration of Criminal Justice Act (ACJA) 2015 and ensure that persons arrested and detained by the police are afforded their rights under the law.

Lugbe Visit Could Not Hold

On Friday, 14 August 2026, the monitoring team visited the Lugbe Police Division. However, the exercise could not proceed because the Magistrate required for the visit was unavailable.

Karu: Magistrate Orders Release and Calls for Lawful Detention

On Monday, 24 August, the team visited the Karu Police Division under the leadership of His Worship, Haruna A. Haruna.

Two detainees were found in custody over allegations relating to receiving stolen property. Both had reportedly been arrested on 21 August and had remained in custody beyond the statutory period.

The police explained that investigations were ongoing and that the matter had been transferred from the Area Command to the station.

The monitoring team subsequently proceeded to the Karu Area Command to establish the status of the investigation.

The team at the Nyanya/ Karu Police Area Command with the 2ic Area Command.

Following a review of the cases, the Magistrate directed that one suspect be released unconditionally on bail once his account had been verified. In relation to the second suspect, the police were directed to either charge him before the court or obtain a valid remand order if further detention was required.

The Magistrate also admonished investigating officers on the importance of following the lawful remand process, stressing that suspects should not be kept in detention indefinitely simply because investigations are ongoing.

The Karu Police Division was also observed to be undergoing painting and minor renovation works, giving the station an improved external appearance. However, the detention cells still require further attention.

Nyanya: Six Suspects Found in Custody

The team also visited the Nyanya Police Division on 24 August, where six suspects were found in detention over allegations including criminal breach of trust, theft and armed robbery.

Three of the six suspects had been detained beyond the statutory 48-hour period.

The Magistrate admitted three suspects to bail, with conditions tailored to the circumstances of two of the cases. In respect of the third suspect, the Magistrate directed that the person either be released on bail on the next working day or brought before the court.

The remaining three suspects were ordered to be arraigned before the court immediately.

Like Karu, the Nyanya Police Division had undergone some external painting and minor renovation. However, the condition of the detention cells remained an area requiring attention.

Bwari: Cases Involving Minors Raise Concern

On Monday, 31 August, the monitoring team, led by Her Worship, Nonye Okonkwo, visited the Bwari Police Division.

Four detainees were reviewed.

Mr M, aged 24, had been arrested on 26 August over an allegation of abduction and rape involving a 17-year-old. The police indicated that the case was to be transferred to the Force Criminal Investigation Department (FCID) and subsequently taken to court.

A, arrested on 28 August, was also being held over an allegation involving a minor. The police indicated that the matter was to be transferred to the State CID.

In both cases, the Magistrate noted concerns regarding continued detention beyond the lawful period and the need for a valid remand order where further detention was required.

A third detainee, Mr E, aged 26, had been arrested on 29 August over an allegation of rape involving a 15-year-old and was expected to be transferred to the State CID.

The fourth detainee, KC, aged 30, was arrested on 30 August. Following a review of his case, the Magistrate directed that he be released on bail, noting that the circumstances appeared to relate to a breach of contract rather than a criminal breach of trust.

Ushafa: Six Detainees Reviewed

At the Ushafa Police Division, six detainees were reviewed.

EfeAdi, aged 26, was arrested on 27 August over an allegation of theft. The Magistrate directed that the suspect be charged to court immediately.

Ham, aged 23, was arrested on 29 August over an allegation of theft. He was directed to be charged to court or released on bail.

Vico, aged 25, arrested on 26 August over allegations involving theft and armed robbery, was directed to be charged to court.

Muma, aged 25, had reportedly been in custody for approximately one week over an allegation of theft. The Magistrate directed that he be charged to court the following morning.

Abuq, aged 20, was arrested on 31 August over an allegation of rape of a minor and alleged impregnation of the complainant. The monitoring team was informed that the parents of the alleged victim had not been forthcoming in pursuing the complaint.

The Magistrate directed that the suspect be kept for 48 hours and released if the complainant did not come forward thereafter.

Ucwyi, aged 32, was arrested on 30 August over an allegation of theft and was also directed to be charged to court.

Legal Representation Remains a Concern

Beyond the individual cases, the monitoring exercise revealed a significant gap in access to legal representation.

Only one suspect encountered during the visits had access to a legal representative. The other detainees had no legal representation and, based on the information available to the monitoring team, had not been adequately informed by the police of their legal options before the monitoring visits.

For EJI, access to legal assistance is an important safeguard in protecting suspects from unlawful detention and ensuring that they understand the allegations against them, their rights and the available avenues for defence.

Rising Concerns Over Prolonged Detention and Sexual Offences

The August visits revealed an increase in the number of persons found in detention beyond the statutory period without valid remand orders.

While investigations may require additional time, continued detention must be supported by due process and the appropriate legal authority. The recurring reliance on ongoing investigations as a basis for prolonged detention underscores the need for investigating officers to understand and utilise the lawful remand procedure where further detention is necessary.

The monitoring team also observed a concerning number of allegations involving sexual offences, particularly cases affecting minors.

These cases reinforce the urgent need for families, communities, institutions and justice sector actors to intensify efforts to prevent and respond to sexual and gender-based violence. The protection of children must remain a collective responsibility, supported by timely investigations, appropriate safeguards and effective access to justice.

EJI Commends Judicial Guidance

The Equal Justice Initiative commends the Magistrates who took time during the monitoring visits to guide investigating officers on the requirements of lawful detention and the importance of obtaining remand orders where necessary.

The Magistrates also used the visits as an opportunity to explain relevant legal protections, including provisions relating to children, while reminding suspects of their rights and available legal options.

Such engagement is important in strengthening understanding of the law among law enforcement officers and ensuring that detention does not become a substitute for due process.

The Road Ahead

The August monitoring exercise demonstrates the continued importance of independent monitoring of police detention facilities.

For EJI and its partners, the objective is not simply to count persons in custody. It is to ensure that every person detained is treated within the boundaries of the law and that cases move through the justice system without unnecessary delay.

Where investigations are complete, suspects should be charged. Where there is insufficient basis for continued detention, suspects should be released. Where further detention is legally necessary, the appropriate remand process must be followed.

Equal Justice Initiative remains committed to working with the police, Magistrates, lawyers, civil society organisations and other justice sector stakeholders to promote lawful detention, access to legal representation, fair hearing and respect for the rights of suspects.

The criminal justice system must protect society from crime while equally protecting individuals from arbitrary detention and violations of due process. Justice requires both.

NB: Suspects real names have been altered to protect their privacy and fundamental rights to presumption of innocence duly guaranteed under the Nigerian Constitution`,
    author: 'Bernard Daniel',
    date: 'September 8, 2026',
    readTime: '7 min read',
    imageUrl: '/images/august-police-monitoring/image6.jpg',
    category: 'ACJMC Oversight',
    contentHTML: `
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">August Police Monitoring: EJI Raises Concern Over Prolonged Detention and Rising Sexual Offence Cases</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Monitoring visits to police detention facilities across the Federal Capital Territory in August 2026 have raised fresh concerns over suspects being held beyond the statutory period without valid remand orders, limited access to legal representation and an increase in allegations of sexual offences involving minors.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The monitoring exercise was conducted by the Administration of Criminal Justice Monitoring Committee (ACJMC), alongside Equal Justice Initiative (EJI),Citizens&#x27; Gavel, the Asabe Waziri Justice Advocacy Initiative (AWJAI) and representatives of the Nigerian Bar Association.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The visits formed part of ongoing efforts to promote compliance with the Administration of Criminal Justice Act (ACJA) 2015 and ensure that persons arrested and detained by the police are afforded their rights under the law.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Lugbe Visit Could Not Hold</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On Friday, 14 August 2026, the monitoring team visited the Lugbe Police Division. However, the exercise could not proceed because the Magistrate required for the visit was unavailable.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Karu: Magistrate Orders Release and Calls for Lawful Detention</strong></h4>
<img src="/images/august-police-monitoring/image6.jpg" alt="Monitoring team outside the Karu Divisional Headquarters of the Nigeria Police Force, FCT Command, Abuja" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On Monday, 24 August, the team visited the Karu Police Division under the leadership of His Worship, Haruna A. Haruna.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Two detainees were found in custody over allegations relating to receiving stolen property. Both had reportedly been arrested on 21 August and had remained in custody beyond the statutory period.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The police explained that investigations were ongoing and that the matter had been transferred from the Area Command to the station.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The monitoring team subsequently proceeded to the Karu Area Command to establish the status of the investigation.</p>
<img src="/images/august-police-monitoring/image4.jpg" alt="The monitoring team at the Nyanya/Karu Police Area Command with the 2ic Area Command" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="-mt-8 mb-10 text-xs sm:text-sm text-slate-500 italic text-center">The team at the Nyanya/ Karu Police Area Command with the 2ic Area Command.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Following a review of the cases, the Magistrate directed that one suspect be released unconditionally on bail once his account had been verified. In relation to the second suspect, the police were directed to either charge him before the court or obtain a valid remand order if further detention was required.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Magistrate also admonished investigating officers on the importance of following the lawful remand process, stressing that suspects should not be kept in detention indefinitely simply because investigations are ongoing.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Karu Police Division was also observed to be undergoing painting and minor renovation works, giving the station an improved external appearance. However, the detention cells still require further attention.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Nyanya: Six Suspects Found in Custody</strong></h4>
<img src="/images/august-police-monitoring/image2.jpg" alt="Monitoring team outside the Nyanya Police Division" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The team also visited the Nyanya Police Division on 24 August, where six suspects were found in detention over allegations including criminal breach of trust, theft and armed robbery.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Three of the six suspects had been detained beyond the statutory 48-hour period.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Magistrate admitted three suspects to bail, with conditions tailored to the circumstances of two of the cases. In respect of the third suspect, the Magistrate directed that the person either be released on bail on the next working day or brought before the court.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The remaining three suspects were ordered to be arraigned before the court immediately.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Like Karu, the Nyanya Police Division had undergone some external painting and minor renovation. However, the condition of the detention cells remained an area requiring attention.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Bwari: Cases Involving Minors Raise Concern</strong></h4>
<img src="/images/august-police-monitoring/image1.jpg" alt="Monitoring team outside the Bwari Police Division headquarters" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On Monday, 31 August, the monitoring team, led by Her Worship, Nonye Okonkwo, visited the Bwari Police Division.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Four detainees were reviewed.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Mr M, aged 24, had been arrested on 26 August over an allegation of abduction and rape involving a 17-year-old. The police indicated that the case was to be transferred to the Force Criminal Investigation Department (FCID) and subsequently taken to court.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">A, arrested on 28 August, was also being held over an allegation involving a minor. The police indicated that the matter was to be transferred to the State CID.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">In both cases, the Magistrate noted concerns regarding continued detention beyond the lawful period and the need for a valid remand order where further detention was required.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">A third detainee, Mr E, aged 26, had been arrested on 29 August over an allegation of rape involving a 15-year-old and was expected to be transferred to the State CID.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The fourth detainee, KC, aged 30, was arrested on 30 August. Following a review of his case, the Magistrate directed that he be released on bail, noting that the circumstances appeared to relate to a breach of contract rather than a criminal breach of trust.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Ushafa: Six Detainees Reviewed</strong></h4>
<img src="/images/august-police-monitoring/image3.jpg" alt="Monitoring team outside the Ushafa Police Division headquarters" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">At the Ushafa Police Division, six detainees were reviewed.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">EfeAdi, aged 26, was arrested on 27 August over an allegation of theft. The Magistrate directed that the suspect be charged to court immediately.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Ham, aged 23, was arrested on 29 August over an allegation of theft. He was directed to be charged to court or released on bail.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Vico, aged 25, arrested on 26 August over allegations involving theft and armed robbery, was directed to be charged to court.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Muma, aged 25, had reportedly been in custody for approximately one week over an allegation of theft. The Magistrate directed that he be charged to court the following morning.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Abuq, aged 20, was arrested on 31 August over an allegation of rape of a minor and alleged impregnation of the complainant. The monitoring team was informed that the parents of the alleged victim had not been forthcoming in pursuing the complaint.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Magistrate directed that the suspect be kept for 48 hours and released if the complainant did not come forward thereafter.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Ucwyi, aged 32, was arrested on 30 August over an allegation of theft and was also directed to be charged to court.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Legal Representation Remains a Concern</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Beyond the individual cases, the monitoring exercise revealed a significant gap in access to legal representation.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Only one suspect encountered during the visits had access to a legal representative. The other detainees had no legal representation and, based on the information available to the monitoring team, had not been adequately informed by the police of their legal options before the monitoring visits.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">For EJI, access to legal assistance is an important safeguard in protecting suspects from unlawful detention and ensuring that they understand the allegations against them, their rights and the available avenues for defence.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Rising Concerns Over Prolonged Detention and Sexual Offences</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The August visits revealed an increase in the number of persons found in detention beyond the statutory period without valid remand orders.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">While investigations may require additional time, continued detention must be supported by due process and the appropriate legal authority. The recurring reliance on ongoing investigations as a basis for prolonged detention underscores the need for investigating officers to understand and utilise the lawful remand procedure where further detention is necessary.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The monitoring team also observed a concerning number of allegations involving sexual offences, particularly cases affecting minors.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">These cases reinforce the urgent need for families, communities, institutions and justice sector actors to intensify efforts to prevent and respond to sexual and gender-based violence. The protection of children must remain a collective responsibility, supported by timely investigations, appropriate safeguards and effective access to justice.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">EJI Commends Judicial Guidance</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Equal Justice Initiative commends the Magistrates who took time during the monitoring visits to guide investigating officers on the requirements of lawful detention and the importance of obtaining remand orders where necessary.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Magistrates also used the visits as an opportunity to explain relevant legal protections, including provisions relating to children, while reminding suspects of their rights and available legal options.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Such engagement is important in strengthening understanding of the law among law enforcement officers and ensuring that detention does not become a substitute for due process.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">The Road Ahead</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The August monitoring exercise demonstrates the continued importance of independent monitoring of police detention facilities.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">For EJI and its partners, the objective is not simply to count persons in custody. It is to ensure that every person detained is treated within the boundaries of the law and that cases move through the justice system without unnecessary delay.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Where investigations are complete, suspects should be charged. Where there is insufficient basis for continued detention, suspects should be released. Where further detention is legally necessary, the appropriate remand process must be followed.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Equal Justice Initiative remains committed to working with the police, Magistrates, lawyers, civil society organisations and other justice sector stakeholders to promote lawful detention, access to legal representation, fair hearing and respect for the rights of suspects.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The criminal justice system must protect society from crime while equally protecting individuals from arbitrary detention and violations of due process. Justice requires both.</p>
<p class="mt-14 pt-6 border-t border-slate-200 text-sm italic text-slate-500"><em>NB: Suspects real names have been altered to protect their privacy and fundamental rights to presumption of innocence duly guaranteed under the Nigerian Constitution </em></p>
`
  },
  {
    id: 'news-6',
    title: "Policy Review: What the New Armed Forces Salary Increase Means for Nigeria's Security and Public Accountability",
    excerpt: "President Bola Tinubu has approved a salary increase of between 30% and 80% for personnel of the Nigerian Armed Forces. EJI examines the fiscal implications, institutional challenges, and what transparent implementation demands.",
    content: `Policy Review: What the New Armed Forces Salary Increase Means for Nigeria's Security and Public Accountability\n\nAuthors: Bernard Daniel and Hauwa Tauhid\n\nPresident Bola Tinubu has approved salary increase of between 30% and 80% for personnel of the Nigerian Armed Forces, with implementation scheduled to commence on Tuesday 1st September 2026.\n\nThe new salary structure announced via the Presidency's official X handle @NGRPresident on Wednesday 5th August 2026 and detailed in a statement by Bayo Onanuga, Special Adviser to the President on Information and Strategy, will benefit approximately 250,000 personnel serving in the Nigerian Army, Navy and Air Force. The annual wage bill for the Armed Forces will rise from ₦660 billion to ₦924 billion, representing an additional ₦264 billion in personnel expenditure.\n\nWhile the policy has drawn praise from military officials and lawmakers, it also raises significant questions about fiscal sustainability, implementation transparency and whether improved pay alone can resolve the deep seated institutional challenges facing Nigeria's armed forces.\n\nThe Salary Structure\n\nUnder the new remuneration package, the increases are distributed across ranks with 30% for officers above the rank of Colonel, 50% for personnel from Colonel down to Warrant Officer, and 80% for personnel from Private to Staff Sergeant.\n\nThe tiered structure deliberately favours junior ranks, who receive the highest percentage increase. This follows Defence Minister Christopher Musa's announcement in July 2026 that the minimum monthly salary for soldiers had been raised from ₦49,000 to ₦100,000. However, analysts note that even this new baseline, which the minister described as "historic", remains modest given Nigeria's current inflationary pressures.\n\nThe Context\n\nThe salary review comes amid longstanding complaints from military personnel over inadequate compensation and alleged diversion of allowances.\n\nA September 2025 report showed that soldiers deployed in operations against Boko Haram in the North-East were receiving only ₦20,000 out of a ₦100,000 "Scarce Skills Allowance" approved by the Federal Government. The report quoted aggrieved soldiers stating that the shortfall had persisted since 2017, despite approvals dating back to the administration of former President Muhammadu Buhari.\n\nThe same investigation revealed that troops were also subjected to poor feeding conditions, with commanders allegedly receiving ₦90,000 monthly per soldier for meals but providing substandard rations.\n\nA serving junior officer at Ojo Cantonment, Lagos, confirmed that morale had been "very low" and that many soldiers resort to "hustling" during off duty hours, including riding Okada or driving commercial buses to supplement their income.\n\nOfficial Reactions\n\nThe salary increase has received broad support from government officials and lawmakers. Defence Minister Christopher Musa described the decision as a "historic increase" that demonstrates the government's readiness to back its security commitments with concrete financial support.\n\nSenator Orji Uzor Kalu, representing Abia North, declared the move a "bold investment in national security" and challenged troops to repay the government's confidence with renewed determination against terrorism and banditry.\n\nSenator Ahmad Ibrahim Lawcalledan, Chairman of the Senate Committee on Defence, described the review as "one of the most significant investments in military welfare in recent years" and called for stronger joint operations and intelligence sharing among all branches of the Armed Forces.\n\nThe Fiscal Reality\n\nThe salary increase must be viewed within the broader context of Nigeria's defence spending. According to the 2026 Appropriation Bill, the Ministry of Defence is allocated ₦3.154 trillion with ₦2.392 trillion — approximately 75% — earmarked for personnel costs, covering salaries, allowances and benefits.\n\nThe Nigerian Army remains the largest recipient, with a total allocation of ₦1.504 trillion, of which personnel costs alone exceed ₦1.25 trillion. The Navy receives ₦443.92 billion, while the Air Force is allocated ₦407.15 billion.\n\nHowever, experts have raised concerns about the capital-to-personnel ratio. With personnel and overhead costs accounting for over 75 per cent of the defence budget, capital investment including equipment procurement, arms, ammunition, and infrastructure remains underfunded.\n\nAn overview of the 2025 budget performance revealed that of the ₦20.56 billion budgeted by the Nigerian Army for security equipment, only ₦1.46 billion — constituting 7.11% — was disbursed as of December 2025. For the Air Force, just ₦5.25 billion — making 33.33% of the ₦15.75 billion budgeted for security equipment — was released.\n\nExpert Views\n\nAnalysts and security experts have welcomed the pay raise but caution that it must be accompanied by broader institutional reforms. Onyewuchi Akagbule, an academic and economist, stated that while a pay raise is necessary, it "always comes with additional burdens on the government and also impacts inflation." He expressed concern that the government may need to borrow more to meet the growing financial burden, "sadly mortgaging the future of the unborn generations."\n\nBem Hembafan, a retired senior officer who now runs a private security firm, argued that the morale boost from the pay raise is a "win-win for Nigerians" but warned that "the psyche of the new generation soldiers is different." "They often weigh the sacrifice, the love of life and country. So, when there is nothing to boost their morale, they will prefer safety to sacrifice," he said.\n\nAn anonymous senior officer expressed mixed feelings, noting that while the pay raise is commendable, "the harsh economic realities make the raise less impactful due to high inflation." "By September, we will have more money in our pockets, but it will buy less things," he added.\n\nEqual Justice Initiative's Perspective\n\nAt the Equal Justice Initiative, we recognise that policies affecting national security institutions deserve balanced public discourse rooted in evidence, transparency and accountability.\n\nSupporting the welfare of members of the Armed Forces is a legitimate public policy objective. Equally important is ensuring that significant public expenditure is implemented within the framework of fiscal responsibility, transparency and the rule of law.\n\nAs this policy takes effect, continued public access to information on funding, implementation and measurable outcomes will be essential to promoting informed civic engagement and strengthening accountability in public governance.`,
    author: 'Bernard Daniel & Hauwa Tauhid',
    date: 'September 1, 2026',
    readTime: '8 min read',
    imageUrl: '/armed-forces-salary-policy.png',
    category: 'Blog posts',
    contentHTML: `
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Policy Review: What the New Armed Forces Salary Increase Means for Nigeria's Security and Public Accountability</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700"><em>Authors: Bernard Daniel and Hauwa Tauhid</em></p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">President Bola Tinubu has <a href="https://thewillnews.com/breaking-tinubu-approves-salary-increase-for-armed-forces-raises-military-wage-bill-to-%e2%82%a6924bn/#respond" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">approved</a> salary increase of between 30% and 80% for personnel of the Nigerian Armed Forces, with implementation scheduled to commence on Tuesday 1st September 2026.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The new salary structure announced via the Presidency's official X handle @NGRPresident on Wednesday 5th August 2026 and detailed in a statement by Bayo Onanuga, Special Adviser to the President on Information and Strategy, will benefit approximately 250,000 personnel serving in the Nigerian Army, Navy and Air Force. The annual wage bill for the Armed Forces will rise from ₦660 billion to ₦924 billion, representing an additional ₦264 billion in personnel expenditure.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">While the policy has drawn praise from military officials and lawmakers, it also raises significant questions about fiscal sustainability, implementation transparency and whether improved pay alone can resolve the deep seated institutional challenges facing Nigeria's armed forces.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">The Salary Structure</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Under the new remuneration package, the increases are distributed across ranks with 30% for officers above the rank of Colonel, 50% for personnel from Colonel down to Warrant Officer, and 80% for personnel from Private to Staff Sergeant.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The tiered structure deliberately favours junior ranks, who receive the highest percentage increase. This follows Defence Minister Christopher Musa's announcement in July 2026 that the minimum monthly salary for soldiers had been raised from ₦49,000 to ₦100,000. However, analysts note that even this new baseline, which the minister described as "historic", remains modest given Nigeria's current inflationary pressures.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">The Context</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The salary review comes amid longstanding complaints from military personnel over inadequate compensation and alleged diversion of allowances.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">A September 2025 report showed that soldiers <a href="https://saharareporters.com/2025/09/26/exclusive-nigerian-soldiers-fighting-boko-haram-paid-only-n20000-out-n100000-approved" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">deployed</a> in operations against Boko Haram in the North-East were receiving only ₦20,000 out of a ₦100,000 "Scarce Skills Allowance" approved by the Federal Government. The report quoted aggrieved soldiers stating that the shortfall had persisted since 2017, despite approvals dating back to the administration of former President Muhammadu Buhari.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The same investigation revealed that troops were also subjected to poor feeding conditions, with commanders allegedly receiving ₦90,000 monthly per soldier for meals but providing substandard rations.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">A serving junior officer at Ojo Cantonment, Lagos, <a href="https://businessday.ng/life/article/beyond-bank-alert-for-soldiers-will-pay-raise-change-nigerias-insecurity-story/?amp#1" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">confirmed</a> that morale had been "very low" and that many soldiers resort to "hustling" during off duty hours, including riding Okada or driving commercial buses to supplement their income.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Official Reactions</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The salary increase has received broad support from government officials and lawmakers. Defence Minister Christopher Musa, who had previously promised upon assuming office in December 2025 to prioritise troop welfare, <a href="https://independent.ng/the-hike-in-military-pay/#1" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">described</a> the decision as a "historic increase" that demonstrates the government's readiness to back its security commitments with concrete financial support.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Senator Orji Uzor Kalu, representing Abia North, <a href="https://independent.ng/kalu-praises-tinubus-hike-of-military-salary-demands-professionalism-from-troops/#1" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">declared</a> the move a "bold investment in national security" and challenged troops to repay the government's confidence with renewed determination against terrorism and banditry.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Senator Ahmad Ibrahim Lawcalledan, Chairman of the Senate Committee on Defence, <a href="https://guardian.ng/news/senate-chairman-on-defence-hails-tinubus-military-salary-review/#1" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">described</a> the review as "one of the most significant investments in military welfare in recent years" and called for stronger joint operations and intelligence sharing among all branches of the Armed Forces.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">The Fiscal Reality</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The salary increase must be viewed within the broader context of Nigeria's defence spending. According to the 2026 Appropriation Bill, the Ministry of Defence is <a href="https://thesun.ng/defence-fg-budgets-n3-15trn-to-empower-troops-boost-technology-in-2026/?amp#1" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">allocated</a> ₦3.154 trillion with ₦2.392 trillion — approximately 75% — earmarked for personnel costs, covering salaries, allowances and benefits.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Nigerian Army remains the largest recipient, with a total allocation of ₦1.504 trillion, of which personnel costs alone exceed ₦1.25 trillion. The Navy receives ₦443.92 billion, while the Air Force is allocated ₦407.15 billion.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">However, experts have raised concerns about the capital-to-personnel ratio. With personnel and overhead costs accounting for over 75 per cent of the defence budget, capital investment — including equipment procurement, arms, ammunition, and infrastructure — remains underfunded.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">An overview of the 2025 budget performance revealed that of the ₦20.56 billion budgeted by the Nigerian Army for security equipment, only ₦1.46 billion — constituting 7.11% — was disbursed as of December 2025. For the Air Force, just ₦5.25 billion — making 33.33% of the ₦15.75 billion budgeted for security equipment — was released.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Expert Views</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Analysts and security experts have <a href="https://dailytrust.com/a-war-budget-that-fails-troops/#1" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">welcomed</a> the pay raise but caution that it must be accompanied by broader institutional reforms. Onyewuchi Akagbule, an academic and economist, stated that while a pay raise is necessary, it "always comes with additional burdens on the government and also impacts inflation." He expressed concern that the government may need to borrow more to meet the growing financial burden, "sadly mortgaging the future of the unborn generations."</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Bem Hembafan, a retired senior officer who now runs a private security firm, argued that the morale boost from the pay raise is a "win-win for Nigerians" but warned that "the psyche of the new generation soldiers is different." "They often weigh the sacrifice, the love of life and country. So, when there is nothing to boost their morale, they will prefer safety to sacrifice," he said.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">An anonymous senior officer <a href="https://businessday.ng/life/article/beyond-bank-alert-for-soldiers-will-pay-raise-change-nigerias-insecurity-story/?amp#1" target="_blank" rel="noopener noreferrer" class="text-advocacy-gold underline decoration-advocacy-gold/40 underline-offset-2 hover:decoration-advocacy-gold transition-colors">expressed</a> mixed feelings, noting that while the pay raise is commendable, "the harsh economic realities make the raise less impactful due to high inflation." "By September, we will have more money in our pockets, but it will buy less things," he added.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Equal Justice Initiative's Perspective</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">At the Equal Justice Initiative, we recognise that policies affecting national security institutions deserve balanced public discourse rooted in evidence, transparency and accountability.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Supporting the welfare of members of the Armed Forces is a legitimate public policy objective. Equally important is ensuring that significant public expenditure is implemented within the framework of fiscal responsibility, transparency and the rule of law.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">As this policy takes effect, continued public access to information on funding, implementation and measurable outcomes will be essential to promoting informed civic engagement and strengthening accountability in public governance.</p>
`
  },
  {
    id: 'news-5',
    title: 'Overview of Equal Justice Initiative Monitoring Visits (June-July 2026)',
    excerpt: 'Between June and July 2026, Equal Justice Initiative (Nigeria) participated in a series of detention monitoring visits across police divisions and other detention facilities within the Federal Capital Territory (FCT).',
    content: 'Between June and July 2026, Equal Justice Initiative (Nigeria) participated in a series of detention monitoring visits across police divisions and other detention facilities within the Federal Capital Territory (FCT) interviewing 50 detainees and observing approximately 100 migrants.\n\nThis exercise was conducted alongside the Administration of Criminal Justice Monitoring Committee (ACJMC), Citizens\' Gavel, the National Human Rights Commission (NHRC), the Nigerian Bar Association (NBA), Asabe Waziri Justice Advocacy Initiative (AWJAI), Legend Golden Care Foundation and FCT Magistrates, these visits formed part of ongoing efforts to promote accountability, safeguard the rights of persons in custody and strengthen compliance with the Administration of Criminal Justice Act (ACJA).\n\nJune: Bwari and Ushafa Police Divisions\n\nOn Thursday, 25th June 2026, the Equal Justice Initiative EJI carried out a monitoring exercise at Bwari Police Division and Ushafa Police Division, led by Her Worship, Nonye Okonkwo, recording a total of 22 detainees across both divisions.\n\nThe monitoring team set out by 9:AM in a number of seven to visit the Bwari Police Division first where they were all received by the police officers who demonstrated full cooperation throughout the monitoring exercise. Through precise handling and guidance by her worship leader Nonye Okonkwo, 16 detainees were interviewed. Of which, six had been charged to court, six released on bail, and three were still under investigation.\n\nAfter successfully monitoring the cases at Bwari the team also visited Ushafa Police Division, Her Worship successfully oversaw six cases. Three detainees were released on bail, one case was reopened and is currently under investigation, one suspect had been charged to court and through the intervention of the EJI, one matter was resolved through a settlement with the complainant. Overall a successful monitoring exercise and a big win for the EJI in the month of June.\n\nJuly: Bwari and Ushafa Police Divisions\n\nDuring the month of July, the monitoring committee once again embarked on a follow-up visit to Bwari and Ushafa Police Division on Wednesday, 8th August 2026. The exercise was led by Her Worship, Nonye Okonkwo, who identified a total of 17 detainees across both divisions.\n\nAt Bwari Police Division, 6 detainees were interviewed. Of which, 3 are currently under investigation, 1 has been charged to court, 1 suspect was successfully released on bail, and 1 remains in custody pursuant to a remand order.\n\nThe team then proceeded to Ushafa Police Division, where a total of 11 cases were reviewed. 4 suspects have been charged to court, 6 cases are currently under investigation and 1 suspect released on bail.\n\nOverall, both Bwari and Ushafa Police Divisions remain in fair condition, with officers providing full cooperation throughout the exercise. In total, 17 cases were reviewed by the EJI monitoring team under the leadership of Her Worship, Nonye Okonkwo.\n\nJuly: Karu and Nyanya Police Divisions\n\nOn Monday, 20 July 2026, the Equal Justice Initiative (EJI) conducted another monitoring exercise at Karu Police Division and Nyanya Police Division in collaboration with the Administration of Criminal Justice Monitoring Committee (ACJMC), Citizens\' Gavel, the Nigerian Bar Association (NBA) Nyanya Branch, and Legend Golden Care Foundation. The exercise was led by Her Worship, Haruna A. Haruna.\n\nAt Nyanya Police Division, 11 detainees were interviewed. Of these, five were released on bail, four were charged to court and two cases were reopened and are currently under investigation.\n\nAt Karu Police Division, one detainee was interviewed, and the case remains under investigation.\n\nOverall, the team interviewed a total of 12 detainees during the monitoring exercise led by Her Worship, Haruna A. Haruna. While officers at both police divisions cooperated fully with the monitoring team, it was observed that the detention facilities at Nyanya Police Division require significant improvement, as they were found to be in poor condition. In contrast, the detention facilities at Karu Police Division were generally found to be in fair condition.\n\nJuly: Migrant Holding Centre (NIS) Abuja, National Agency for the Prohibition of Trafficking in Persons (NAPTIP) Headquarters Abuja and Nigeria Security and Civil Defence Corps (NSCDC) FCT Command\n\nOn Thursday 23rd July the Equal Justice Initiative set out on a multi-agency monitoring visit in collaboration with the Administration of Criminal Justice Monitoring Committee (ACJMC), Citizens\' Gavel, the Asabe Waziri Justice Advocacy Initiative (AWJAI) and three FCT Magistrates, Her Worship Fatima Malo Nadoma, His Worship Muhammed Tahir, and His Worship Abdulmajid Oniyangi.\n\nNigerian Immigration Service Migrant Holding Centre, Airport Road, Abuja\n\nAt the Nigerian Immigration Service Migrant Holding Centre, The team observed approximately 100 migrants, including women, being held at the facility. Although Interviews with the detainees indicated that they were adequately fed and generally treated well, the management highlighted persistent challenges relating to overcrowding, detainee identification, profiling and cooperation from foreign embassies.\n\nNational Agency for the Prohibition of Trafficking in Persons (NAPTIP), Headquarters Wuse Abuja\n\nTwo persons were found in lawful custody pending investigation. The detention facility was observed to be clean, orderly and humane, with running water and adequate ventilation, reflecting good detention standards.\n\nNigeria Security and Civil Defence Corps (NSCDC), Federal capital Territory (FCT) Command\n\nFive persons were found in lawful custody pending investigation. During the visit, the Magistrates engaged officers on compliance with the Administration of Criminal Justice Act, particularly the legal requirements governing remand proceedings. The detention facility, however, was noted to be small and in need of improvement.\n\nJuly: Maitama Police Division\n\nThe monitoring visit to Maitama Police Division was conducted in collaboration with the Administration of Criminal Justice Monitoring Committee (ACJMC), the Nigerian Bar Association (Karu Branch) and the Asabe Waziri Justice Advocacy Initiative (AWJAI), under the leadership of His Worship Abubakar Jega.\n\nThe team interviewed two detainees, at the police division both of whom were found to be in lawful custody pending investigation.\n\nThe station was observed to be clean, orderly and well maintained, with professional and cooperative officers who readily engaged with the monitoring team throughout the exercise reflecting positive institutional practices and demonstrated the importance of professionalism, transparency and compliance with due process within police detention facilities.\n\nLooking Ahead\n\nThese monitoring visits continue to reinforce the importance of independent oversight within Nigeria\'s criminal justice system. Beyond documenting detention conditions, the visits provide opportunities to identify unlawful detention, encourage compliance with due process, promote humane treatment of detainees and strengthen collaboration among justice sector stakeholders.\n\nThe Equal Justice Initiative remains committed to advancing accountability, protecting fundamental rights and supporting a criminal justice system that is fair, transparent and compliant with the law.',
    author: 'Equal Justice Initiative',
    date: 'August 1, 2026',
    readTime: '6 min read',
    imageUrl: '/field-report-june-july-2026.jpg',
    category: 'ACJMC Oversight',
    contentHTML: `
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Overview of Equal Justice Initiative Monitoring Visits (June-July 2026)</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Between June and July 2026, Equal Justice Initiative (Nigeria)  participated in a series of detention monitoring visits across police divisions and other detention facilities within the Federal Capital Territory (FCT) interviewing 50 detainees and observing approximately 100 migrants. </p>
<img src="/images/field-report/image4.jpg" alt="Report Image" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">This exercise was conducted alongside the Administration of Criminal Justice Monitoring Committee (ACJMC), Citizens' Gavel, the National Human Rights Commission (NHRC), the Nigerian Bar Association (NBA), Asabe Waziri Justice Advocacy Initiative (AWJAI), Legend Golden Care Foundation and FCT Magistrates, these visits formed part of ongoing efforts to promote accountability, safeguard the rights of persons in custody and strengthen compliance with the Administration of Criminal Justice Act (ACJA).</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">June: Bwari and Ushafa Police Divisions</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On Thursday, 25th June 2026, the Equal Justice Initiative EJI carried out a monitoring exercise at Bwari Police Division and Ushafa Police Division, led by Her Worship, Nonye Okonkwo, recording a total of 22 detainees across both divisions.</p>
<img src="/images/field-report/image7.jpg" alt="Report Image" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The monitoring team set out by 9:AM  in a number of seven to visit the  Bwari Police Division first where they were all received by the police officers who demonstrated full cooperation throughout the monitoring exercise. Through precise handling and guidance by her worship leader Nonye Okonkwo, 16 detainees were interviewed. Of which, six had been charged to court, six  released on bail, and three were still under investigation.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">After successfully monitoring the cases at Bwari the team also visited Ushafa Police Division, Her Worship successfully oversaw six cases. Three detainees were released on bail, one case was reopened and is currently under investigation, one suspect had been charged to court and through the intervention of the EJI, one matter was resolved through a settlement with the complainant. Overall a successful monitoring exercise and a big win for the EJI in the month of June.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">July: Bwari and Ushafa Police Divisions</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">During the month of July, the monitoring committee once again embarked on a follow-up visit to Bwari  and Ushafa Police Division on Wednesday, 8th August 2026. The exercise was led by Her Worship, Nonye Okonkwo, who identified a total of 17 detainees across both divisions.</p>
<img src="/images/field-report/image8.jpg" alt="Report Image" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">At Bwari Police Division, 6 detainees were interviewed. Of which, 3 are currently under investigation, 1 has been charged to court, 1 suspect was successfully released on bail, and 1 remains in custody pursuant to a remand order.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The team then proceeded to Ushafa Police Division, where a total of 11 cases were reviewed. 4 suspects have been charged to court, 6 cases are currently under investigation and 1 suspect released on bail.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Overall, both Bwari and Ushafa Police Divisions remain in fair condition, with officers providing full cooperation throughout the exercise. In total, 17 cases were reviewed by the EJI monitoring team under the leadership of Her Worship, Nonye Okonkwo.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">July: Karu and Nyanya Police Divisions</strong></h4>
<img src="/images/field-report/image6.jpg" alt="Report Image" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On Monday, 20 July 2026, at…time… the Equal Justice Initiative (EJI) conducted another monitoring exercise at Karu Police Division and Nyanya Police Division in collaboration with the Administration of Criminal Justice Monitoring Committee (ACJMC), Citizens' Gavel, the Nigerian Bar Association (NBA) Nyanya Branch, and Legend Golden Care Foundation. The exercise was led by Her Worship, Haruna A. Haruna.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">At Nyanya Police Division, 11 detainees were interviewed. Of these, five were released on bail, four were charged to court and two cases were reopened and are currently under investigation.</p>
<img src="/images/field-report/image3.jpg" alt="Report Image" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">At Karu Police Division, one detainee was interviewed, and the case remains under investigation.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Overall, the team interviewed a total of 12 detainees during the monitoring exercise led by Her Worship, Haruna A. Haruna. While officers at both police divisions cooperated fully with the monitoring team, it was observed that the detention facilities at Nyanya Police Division require significant improvement, as they were found to be in poor condition. In contrast, the detention facilities at Karu Police Division were generally found to be in fair condition.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">July: Migrant Holding Centre (NIS) Abuja, National Agency for the Prohibition of Trafficking in Persons (NAPTIP) Headquarters Abuja and  Nigeria Security and Civil Defence Corps (NSCDC) FCT Command</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">On Thursday 23rd July the Equal Justice Initiative set out on a multi-agency monitoring visit  in collaboration with the Administration of Criminal Justice Monitoring Committee (ACJMC), Citizens' Gavel, the Asabe Waziri Justice Advocacy Initiative (AWJAI) and three FCT Magistrates, Her Worship Fatima Malo Nadoma, His Worship Muhammed Tahir, and His Worship Abdulmajid Oniyangi.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Nigerian Immigration Service Migrant Holding Centre</strong><strong class="font-bold text-slate-900">, Airport Road, Abuja</strong></h4>
<img src="/images/field-report/image1.jpg" alt="Report Image" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">At the Nigerian Immigration Service Migrant Holding Centre, The team observed approximately 100 migrants, including women, being held at the facility. Although Interviews with the detainees indicated that they were adequately fed and generally treated well, the management highlighted persistent challenges relating to overcrowding, detainee identification, profiling and cooperation from foreign embassies.       </p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">National Agency for the Prohibition of Trafficking in Persons (NAPTIP), Headquarters Wuse Abuja </strong></h4>
<img src="/images/field-report/image9.jpg" alt="Report Image" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Two persons were found in lawful custody pending investigation. The detention facility was observed to be clean, orderly and humane, with running water and adequate ventilation, reflecting good detention standards.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Nigeria Security and Civil Defence Corps (NSCDC), Federal capital Territory (FCT) Command</strong></h4>
<img src="/images/field-report/image2.jpg" alt="Report Image" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">Five persons were found in lawful custody pending investigation. During the visit, the Magistrates engaged officers on compliance with the Administration of Criminal Justice Act, particularly the legal requirements governing remand proceedings. The detention facility, however, was noted to be small and in need of improvement.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">July: Maitama Police Division</strong></h4>
<img src="/images/field-report/image5.jpg" alt="Report Image" class="my-12 rounded-xl shadow-lg w-full object-cover" />
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The monitoring visit to Maitama Police Division was conducted in collaboration with the Administration of Criminal Justice Monitoring Committee (ACJMC), the Nigerian Bar Association (Karu Branch) and the Asabe Waziri Justice Advocacy Initiative (AWJAI), under the leadership of His Worship Abubakar Jega.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The team interviewed two detainees, at the police division both of whom were found to be in lawful custody pending investigation.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The station was observed to be clean, orderly and well maintained, with professional and cooperative officers who readily engaged with the monitoring team throughout the exercise reflecting positive institutional practices and demonstrated the importance of professionalism, transparency and compliance with due process within police detention facilities.</p>
<h4 class="font-sans text-xl sm:text-2xl font-black text-slate-900 mt-16 mb-8 ml-4 sm:ml-8 border-l-4 border-advocacy-gold pl-4"><strong class="font-bold text-slate-900">Looking Ahead</strong></h4>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">These monitoring visits continue to reinforce the importance of independent oversight within Nigeria's criminal justice system. Beyond documenting detention conditions, the visits provide opportunities to identify unlawful detention, encourage compliance with due process, promote humane treatment of detainees and strengthen collaboration among justice sector stakeholders.</p>
<p class="mb-6 md:mb-8 text-base md:text-lg leading-relaxed text-slate-700">The Equal Justice Initiative remains committed to advancing accountability, protecting fundamental rights and supporting a criminal justice system that is fair, transparent and compliant with the law.</p>
`
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: 'bernard-oke',
    name: 'Bernard D. Oke, Esq.',
    role: 'Executive Director / Legal and Communications Strategist',
    tagline: 'Crusader for penal reform and the rights of defendants.',
    summary: 'Practising lawyer, trained journalist, and multimedia expert who coordinates EJI’s Pro Bono Services and Trial Watch programs. Called to the Bar in 2025, his fieldwork keeps EJI present in the courts, the media, and detention centers.',
    imageUrl: '/Bernard.jpeg',
    bio: [
      'Bernard is a crusader for penal reform and the rights of defendants. He is a practising lawyer with training as a journalist as well as a versatile multimedia expert. He coordinates EJI’s Pro Bono Services and Trial Watch programs, and is responsible for training media volunteers on technical media skills, monitoring courtroom procedures, and human rights standards.',
      'He is a Nigerian legal practitioner and human rights advocate with a Second Class Upper Division LL.B from Kogi State University and was called to the Bar in 2025. His professional experience spans law, media, and development. During his NYSC with HumAngle Media in Abuja, he worked as a humanitarian and conflict reporter, producing research-driven stories that translated complex justice and governance issues into accessible narratives.',
      'He further developed his legal expertise at Kenna Partners, where he supported litigation through legal research, case preparation, and drafting. Through his volunteer work with Hope Behind Bars Africa and The Liberalist Centre, he has engaged directly with grassroots justice challenges, contributing to case reviews, legal support, and advocacy for incarcerated individuals. He brings strong competencies in legal analysis, documentation, stakeholder engagement, and communication, with a demonstrated commitment to advancing access to justice, accountability, and social impact across Nigeria and the African continent.',
      'Bernard’s fieldwork ensures that EJI’s presence is felt directly in the courts, in the media, and in detention centers across Nigeria.',
    ],
  },
  {
    id: 'stephanie-tokode',
    name: 'Stephanie O. Tokode, Esq.',
    role: 'Co-Founder / Director — Policy, Research & Law Reform',
    tagline: 'Lawyer, policy analyst, and business intelligence professional.',
    summary: 'Co-Founder leading EJI’s policy, research, and law reform. With an LL.B., B.L., and MBA, she bridges law, governance, and strategic management to advance evidence-based reform for underserved communities.',
    imageUrl: '/stephenie.jpeg',
    bio: [
      'Stephanie Oluwapamilerin Tokode is a lawyer, policy analyst, and business intelligence professional dedicated to advancing equitable access to justice through evidence-based policy reform and strategic legal research. As Co-Founder/Director of Policy, Research & Law Reform at the Equal Justice Initiative (EJI), she leads the organization’s efforts in developing transformative policy frameworks, conducting in-depth legal analysis, and advocating for systemic law reform that serves marginalized and underserved communities.',
      'With an LL.B. from Kogi State University, a B.L. from the Nigerian Law School, and an MBA from Ahmadu Bello University, Stephanie brings a unique interdisciplinary approach that bridges law, governance, and strategic management. Her expertise spans legal research, policy development, contract evaluation, business intelligence/development, and dispute resolution.',
      'Before co-founding EJI, Stephanie served as Team Lead, Policy & Research Specialist at 6th Element Analytics & Research Ltd., where she played a pivotal role in developing the copyrighted Four-Pronged Outcomes Matrix Approach (FOMA)© — a pioneering framework for policy design and good governance delivery. She has led training programs for the Federal Inland Revenue Service (FIRS), influenced legislative agendas through high-level policy analysis, and managed complex research projects spanning academia, government, and the private sector.',
      'Her experience also includes serving as Head of Business Intelligence & Strategy at Open Space Financial Services Ltd. and Business Intelligence Specialist at Credlanche Ltd., where she contributed to the development of innovative financial products, market expansion strategies, and investor engagement. These roles honed her ability to apply data-driven insights to policy formulation and institutional development.',
      'Stephanie is an Associate Member of the Institute of Chartered Mediators & Conciliators (ICMC), the International Law Association (ILA), and a CMD Certified Management Training Consultant. She is a member of the Nigerian Bar Association (NBA), the International Federation of Women Lawyers (FIDA), and Amnesty International.',
      'Her research interests include human rights protection, police accountability, civilian protection in armed conflict, policy development, and the intersection of governance and sustainable development. She is deeply committed to good governance, conflict resolution, social justice, and advancing the Sustainable Development Goals (SDGs).',
    ],
  },
  {
    id: 'lydia-isenewa',
    name: 'Lydia A. Isenewa, Esq.',
    role: 'Director — Gender, Legal Advocacy & Public Enlightenment',
    tagline: 'Vibrant legal practitioner with a strong zeal for excellence.',
    summary: 'Leads Gender, Legal Advocacy & Public Enlightenment. A FIDA member with interests spanning litigation, family, property, and corporate law, she is devoted to public sensitization and the rights of women and children.',
    imageUrl: '/Lydia.jpeg',
    bio: [
      'Lydia is a young, vibrant and highly motivated legal practitioner with a strong zeal for excellence in the legal profession. She possesses keen interest in Litigation, Corporate legal practice, Family Law, Property Law, Medical Law, Labour and Fashion law. She leads Gender, Legal Advocacy & Public Enlightenment, overseeing the production and accessibility of our works with grassroots communities and the public.',
      'Lydia is a graduate of Kogi State University, where she obtained her law degree before proceeding to the Nigerian Law School, Kano Campus, where she distinguished herself academically and completed her vocational training in flying colours before being called to the Nigerian Bar. She is also a strong member of the International Federation of Women Lawyers (FIDA), an organization that fights for the rights of women and children.',
      'She is committed to delivering efficient, professional, and solution-driven legal services while upholding the highest standard of integrity and professionalism in legal practice. Her dedication to public sensitization, attention to detail, and strong advocacy skills position her as a dependable and resourceful member of this organization.',
    ],
  },
];
