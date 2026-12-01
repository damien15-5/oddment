import { chromium } from 'playwright';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox']});
const base='http://localhost:5173';const day='2026-12-01';const out='../demo/';
async function page(w,h,path,user,date=day){const p=await browser.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});await p.goto(`${base}/${path}.html?day=${date}&user=${user}`);await p.waitForSelector('.mast');return p}
async function snap(p,name){await p.screenshot({path:out+name,fullPage:false});}
let p=await page(694,512,'splash','splash');await snap(p,'01-splash-desktop-694x512.png');await p.close();
p=await page(800,900,'game','ada');await snap(p,'02-play-desktop-800x900.png');await p.getByRole('button',{name:/Scarlet token/}).click();await p.getByRole('button',{name:'Lock my choice ↗'}).click();await p.waitForSelector('.result');await snap(p,'03-result-desktop-800x900.png');await p.close();
p=await page(390,844,'game','mobile','2026-12-02');await snap(p,'04-play-mobile-390x844.png');await p.getByRole('button',{name:/Blue bowl/}).click();await p.getByRole('button',{name:'Lock my choice ↗'}).click();await p.waitForSelector('.result');await snap(p,'05-result-mobile-390x844.png');await p.close();
p=await page(800,900,'game','wrong','2026-12-03');await p.getByRole('button',{name:/Harbor parcel/}).click();await p.getByRole('button',{name:'Lock my choice ↗'}).click();await p.waitForSelector('.result');await snap(p,'06-wrong-guess-desktop.png');await p.close();
p=await page(800,900,'game','second');await p.getByRole('button',{name:/Scarlet token/}).click();await p.getByRole('button',{name:'Lock my choice ↗'}).click();await p.waitForSelector('.result');await snap(p,'07-second-user-consensus.png');await p.close();await browser.close();
