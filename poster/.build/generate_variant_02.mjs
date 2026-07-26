import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Presentation, PresentationFile } from "@oai/artifact-tool";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../.."),OUT=path.join(ROOT,"poster","output");
const PPTX=path.join(OUT,"TC_Therapy_Poster_A2_variant_02_pictogram.pptx"),PNG=path.join(OUT,"TC_Therapy_Poster_A2_variant_02_pictogram.png");
const W=1587,H=2245,F="Noto Sans JP";
const C={navy:"#102F42",teal:"#087C86",blue:"#1670B8",blueP:"#E8F4FC",green:"#247553",greenP:"#E9F5EE",orange:"#DC6814",orangeP:"#FFF1E5",red:"#C92B31",redP:"#FDEDEF",ink:"#17232B",muted:"#52636C",rule:"#CAD6DB",white:"#FFFFFF",paper:"#F8FAF8",yellow:"#F2B84B"};
function b(s,n,x,y,w,h,fill="none",line="none",lw=0,g="rect"){return s.shapes.add({geometry:g,name:n,position:{left:x,top:y,width:w,height:h},fill,line:{style:"solid",fill:line,width:lw}})}
function t(s,n,v,x,y,w,h,z,c=C.ink,bold=false,a="left"){const q=b(s,n,x,y,w,h);q.text=v;q.text.style={fontFamily:F,fontSize:z,color:c,bold,alignment:a,verticalAlignment:"middle"};return q}
function icon(s,n,glyph,x,y,color){b(s,`${n}-circle`,x,y,100,100,color,color,0,"ellipse");t(s,`${n}-glyph`,glyph,x,y-2,100,100,40,C.white,true,"center")}
function card(s,o){const {x,y,w,h,glyph,color,title,criteria,code,points,devices,material,icp}=o;
 b(s,`card-${title}`,x,y,w,h,C.white,C.rule,2);icon(s,`icon-${title}`,glyph,x+24,y+24,color);
 t(s,`title-${title}`,title,x+145,y+24,w-170,50,28,C.navy,true);
 t(s,`criteria-${title}`,criteria,x+145,y+75,w-170,64,20,icp?C.red:C.ink,icp);
 if(icp){b(s,"icp",x+24,y+140,w-48,46,C.red);t(s,"icpt","ICP monitoring 必須",x+34,y+140,w-68,46,22,C.white,true,"center")}
 const py=icp?200:154;b(s,`proc-${title}`,x+24,y+py,w-48,72,C.blueP);
 t(s,`procl-${title}`,"診療報酬",x+40,y+py+7,115,24,17,C.blue,true);t(s,`procv-${title}`,`${code}　${points}`,x+160,y+py+5,w-200,58,21,C.blue,true);
 const dy=icp?py+78:py+86,dh=icp?62:72,my=icp?py+148:py+172,mh=icp?54:h-py-196;
 b(s,`dev-${title}`,x+24,y+dy,w-48,dh,C.greenP);t(s,`devl-${title}`,"デバイス",x+40,y+dy+7,115,24,17,C.green,true);t(s,`devv-${title}`,devices,x+160,y+dy+4,w-200,dh-8,icp?17:19,C.green,true);
 b(s,`mat-${title}`,x+24,y+my,w-48,mh,C.orangeP);t(s,`matl-${title}`,"材料償還",x+40,y+my+6,115,24,17,C.orange,true);t(s,`matv-${title}`,material,x+160,y+my+2,w-200,mh-4,icp?16:18,C.orange,true);
}
async function main(){await fs.mkdir(OUT,{recursive:true});const d=Presentation.create({slideSize:{width:W,height:H}}),s=d.slides.add();s.background.fill=C.paper;
 b(s,"header",0,0,W,300,C.white);b(s,"header-stripe",0,0,34,300,C.teal);
 t(s,"eyebrow","TEMPERATURE MANAGEMENT",80,42,660,32,17,C.teal,true);
 t(s,"title","体温管理療法",78,77,750,88,66,C.navy,true);t(s,"sub","疾患別 保険適応・デバイスガイド",82,168,730,44,29,C.ink,true);
 t(s,"names","L008-2 体温維持療法　｜　L008-3 体温調節療法",82,225,890,36,21,C.muted,true);
 b(s,"year",1170,58,345,66,C.navy);t(s,"yeart","令和8年度診療報酬対応",1184,62,317,58,23,C.white,true,"center");
 const mini=[["♥","心停止",C.red],["脳","頭部外傷",C.teal],["熱","発熱",C.orange],["40°","熱中症",C.red],["32°","低体温",C.blue]];
 mini.forEach((m,i)=>{const x=1010+i*105;b(s,`mini-${i}`,x,164,72,72,m[2],"none",0,"ellipse");t(s,`minit-${i}`,m[0],x,164,72,72,m[0].length>1?18:28,C.white,true,"center");t(s,`minil-${i}`,m[1],x-12,238,96,24,13,C.muted,true,"center")});
 b(s,"rule",72,302,1443,3,C.navy);t(s,"lead","疾患のピクトグラムから、該当する算定・デバイスを確認",72,324,1000,45,28,C.navy,true);
 card(s,{x:72,y:390,w:700,h:410,glyph:"♥",color:C.red,title:"心停止・心拍再開後",criteria:"直腸温36℃以下を24時間以上維持",code:"L008-2",points:"12,200点／日（最大3日）",devices:"ICY／Arctic Sun／Medi-Therm",material:"ICY 81,100円\n体表面機器：個別材料償還なし"});
 card(s,{x:815,y:390,w:700,h:410,glyph:"脳",color:C.teal,title:"重症頭部外傷（体温維持）",criteria:"GCS 8以下／脳浮腫または頭蓋内血腫",code:"L008-2",points:"12,200点／日（最大3日）",devices:"ICY／COOL LINE／Arctic Sun／Medi-Therm",material:"ICY 81,100円　COOL LINE 77,400円\n算定実績あり／厚労省正式見解待ち",icp:true});
 card(s,{x:72,y:832,w:455,h:430,glyph:"熱",color:C.orange,title:"SAH／頭部外傷の発熱管理",criteria:"急性重症脳障害を伴う発熱",code:"L008-3①",points:"5,000点／一連",devices:"COOL LINE",material:"77,400円"});
 card(s,{x:566,y:832,w:455,h:430,glyph:"40°",color:C.red,title:"重症熱中症",criteria:"深部体温40℃以上\nかつ GCS 8以下",code:"L008-3",points:"①5,000点／②11,000点",devices:"①COOL LINE\n②Arctic Sun／Medi-Therm",material:"COOL LINE 77,400円\n体表面：個別材料償還なし"});
 card(s,{x:1060,y:832,w:455,h:430,glyph:"32°",color:C.blue,title:"偶発性低体温症",criteria:"深部体温32℃以下",code:"L008-3",points:"①5,000点／②11,000点",devices:"①血管内\n②Arctic Sun／Medi-Therm",material:"血管内：要確認\n体表面：個別材料償還なし"});
 t(s,"dev-title","院内採用物品",72,1294,350,45,30,C.navy,true);t(s,"dev-note","緑：デバイス　橙：材料償還",1050,1300,465,32,18,C.muted,false,"right");
 const ds=[["ICY","血管内","4日","81,100円"],["COOL LINE","血管内","7日","77,400円"],["Arctic Sun","体表面","単回使用","個別償還なし"],["Medi-Therm","体表面","再使用","個別償還なし"]];
 ds.forEach((q,i)=>{const x=72+i*360;b(s,`device-${i}`,x,1350,336,195,C.white,C.rule,2);icon(s,`deviceicon-${i}`,"＋",x+18,1368,C.green);t(s,`dn-${i}`,q[0],x+132,1368,186,38,23,C.green,true);t(s,`dtype-${i}`,`${q[1]}｜${q[2]}`,x+132,1410,186,30,18,C.ink);b(s,`cost-${i}`,x+18,1470,300,54,C.orangeP);t(s,`costt-${i}`,q[3],x+30,1470,276,54,19,C.orange,true,"center")});
 t(s,"keys","見落とせない3ポイント",72,1580,500,45,30,C.navy,true);
 const ps=[["1","L008-2はデバイスを問わない処置料\n患者・治療条件で判断",C.blue],["!","重症頭部外傷は\nICP monitoring 必須",C.red],["¥","診療報酬と材料償還は\n分けて確認",C.orange]];
 ps.forEach((q,i)=>{const x=72+i*360;b(s,`point-${i}`,x,1640,336,175,C.white,C.rule,2);icon(s,`pointicon-${i}`,q[0],x+18,1675,q[2]);t(s,`pointt-${i}`,q[1],x+132,1660,186,120,19,C.ink,true)});
 b(s,"cool",72,1845,1056,100,C.redP,C.red,1);t(s,"coolk","COOL LINE＋L008-2",94,1857,300,32,21,C.red,true);t(s,"coolv","算定実績あり／厚労省正式見解待ち",94,1891,990,35,21,C.ink,true);
 const qr=189,qx=1260,qy=1640;b(s,"qr",qx,qy,qr,qr,C.white,C.navy,3);t(s,"qrt","TC Device Navigator\nQRコード貼付欄\n約5 cm × 5 cm",qx+12,qy+42,qr-24,100,18,C.navy,true,"center");
 b(s,"footer-rule",72,2114,1443,2,C.rule);t(s,"foot","診療報酬・材料償還は最新の告示・通知・疑義解釈および各審査機関の判断を確認してください。",72,2128,1050,38,17,C.muted);
 t(s,"date","2026年8月 大政作成",1180,2118,335,35,16,C.ink,true,"right");t(s,"credit","Created by Kosei Omasa",1180,2155,335,28,13,C.muted,false,"right");
 const p=await d.export({slide:s,format:"png",scale:1});await fs.writeFile(PNG,new Uint8Array(await p.arrayBuffer()));const l=await s.export({format:"layout"});await fs.writeFile(path.join(ROOT,"poster",".build","variant02.layout.json"),await l.text());const f=await PresentationFile.exportPptx(d);await f.save(PPTX)}
main().catch(e=>{console.error(e);process.exitCode=1});
