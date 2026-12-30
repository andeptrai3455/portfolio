import {chromium} from 'playwright';
import fs from 'node:fs';
import {content} from './data.js';
fs.mkdirSync('public/cv',{recursive:true});
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
try{
for(const lang of ['VI','EN']){
 const t=(en,vi)=>lang==='VI'?vi:en;
 const {jobs,projects}=content(t);
 const p=await b.newPage();
 const list=items=>'<ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
 await p.setContent(`<html lang="${lang.toLowerCase()}"><title>Trần Ngọc An · CV ${lang}</title><meta charset="utf-8"><style>@page{size:A4;margin:17mm 18mm}body{font:10.5pt/1.48 Arial,sans-serif;color:#25303d}h1{font-size:30pt;letter-spacing:-1.4px;margin:0;color:#122434}h2{font-size:12pt;letter-spacing:.8px;color:#1265ad;border-bottom:1px solid #cdd9e2;padding-bottom:5px;margin:22px 0 10px;text-transform:uppercase}h3{font-size:11pt;margin:14px 0 4px}p{margin:6px 0}small{color:#526579}li{margin:4px 0}ul{padding-left:18px;margin:7px 0}a{color:#1265ad}section{break-inside:avoid}.role{font-size:14pt;margin:2px 0 9px}.contact{font-size:9.5pt;color:#526579}</style>
 <h1>Trần Ngọc An</h1><div class="role">Software Developer · React</div><div class="contact">Đà Nẵng, Vietnam · <a href="mailto:antran.tk4@gmail.com">antran.tk4@gmail.com</a> · +84 386 187 022</div>
 <h2>${t('Profile','Giới thiệu')}</h2><p>${t('Frontend-focused software developer building web applications since February 2022. Nearly five years of experience, with main expertise in React, with experience in TypeScript, enterprise workflows and reusable UI components. Coordinate a four-person module within a 60+ contributor project across Da Nang, Hanoi and China.','Software Developer tập trung frontend, phát triển ứng dụng web từ tháng 02/2022. Gần 5 năm kinh nghiệm, thế mạnh React, có kinh nghiệm TypeScript, xử lý nghiệp vụ doanh nghiệp và xây dựng component dùng chung. Điều phối nhóm 4 người trong dự án hơn 60 thành viên tại Đà Nẵng, Hà Nội và Trung Quốc.')}</p>
 <h2>${t('Professional experience','Kinh nghiệm làm việc')}</h2>
 <h3>AvePoint Vietnam · Software Developer</h3><small>11/2023 – ${t('Present','Hiện tại')}</small>
 ${list([jobs[0][3],t('Build and maintain React / TypeScript interfaces, forms, tables, validation and REST API integrations. Investigate bugs, refactor existing code and develop shared components.','Phát triển và bảo trì giao diện React / TypeScript, form, bảng dữ liệu, validation và tích hợp REST API. Điều tra lỗi, refactor code hiện có và xây dựng component dùng chung.'),t('ISS / vessel management · 06/2025–present. Contribute to vessel registration, name changes and promotion management. Support frontend work across modules and collaborate with backend developers and QA.','ISS / quản lý tàu · 06/2025–nay. Tham gia nghiệp vụ đăng ký, đổi tên tàu và quản lý chương trình khuyến mãi. Hỗ trợ frontend giữa các module, phối hợp với backend và QA.')])}
 <h3>Monstarlab Vietnam · ${t('Intern → Frontend Developer','Thực tập sinh → Frontend Developer')}</h3><small>02/2022 – 10/2023</small>
 ${list([t('Contributed to internal employee applications and sales projects for Japanese clients. Built UI from designs, implemented frontend logic, integrated APIs and fixed defects.','Tham gia ứng dụng nội bộ và dự án bán hàng cho khách hàng Nhật Bản. Xây dựng UI theo thiết kế, xử lý logic frontend, tích hợp API và sửa lỗi.')])}
 <section><h2>${t('Technical skills','Kỹ năng kỹ thuật')}</h2><p><b>Frontend</b> · React, JavaScript, TypeScript, Redux Toolkit, Zustand, Ant Design, Material UI, Fluent UI, SCSS, Tailwind CSS, CSS Modules, Styled Components.</p><p><b>Microsoft</b> · SharePoint, SPFx, Microsoft Graph, Teams, Power Apps, Power Automate, Azure.</p><p><b>${t('Additional experience','Kinh nghiệm bổ sung')}</b> · Git, Jira, Figma, Vercel. ${t('Basic C#; Supabase and Firebase explored in AI-assisted personal projects.','C# cơ bản; tìm hiểu Supabase và Firebase qua dự án cá nhân có AI hỗ trợ.')}</p></section>
 <h2>${t('Personal projects','Dự án cá nhân')}</h2>
 ${projects.filter(x=>x.id!=='ocean').map(x=>`<section><h3>${x.title}</h3><small>${x.tech}</small><p>${x.intro}</p><p>${x.links.map(([label,url])=>`<a href="${url}">${label}</a>`).join(' · ')}</p></section>`).join('')}
 <section><h2>${t('Education & languages','Học vấn & ngoại ngữ')}</h2><p><b>${jobs[2][1]}</b> · 2018–2022<br>${jobs[2][2]}</p><p>${t('Vietnamese · Native. English · Basic; practical collaboration with international managers and colleagues at AvePoint.','Tiếng Việt · Bản ngữ. Tiếng Anh · Cơ bản; có kinh nghiệm phối hợp với quản lý và đồng nghiệp quốc tế tại AvePoint.')}</p></section></html>`);
 await p.pdf({path:'public/cv/Tran-Ngoc-An-'+lang+'.pdf',format:'A4',printBackground:true});
 await p.close();
}
}finally{await b.close()}
