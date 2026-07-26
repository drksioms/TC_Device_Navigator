import fs from "node:fs/promises";import path from "node:path";import{fileURLToPath}from"node:url";import{Presentation,PresentationFile}from"@oai/artifact-tool";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../.."),OUT=path.join(ROOT,"poster","output"),PPTX=path.join(OUT,"TC_Therapy_Poster_A2_variant_03_catchy.pptx"),PNG=path.join(OUT,"TC_Therapy_Poster_A2_variant_03_catchy.png"),W=1587,H=2245,F="Noto Sans JP";
const C={black:"#102731",navy:"#073B55",blue:"#0877BD",cyan:"#19A6B5",green:"#20835D",orange:"#E26B15",red:"#D2252B",cream:"#FFF9F0",white:"#FFFFFF",pale:"#EDF5F6",rule:"#C7D5DA",muted:"#53636B",yellow:"#F2C84B"};
function b(s,n,x,y,w,h,fill="none",line="none",lw=0,g="rect"){return s.shapes.add({geometry:g,name:n,position:{left:x,top:y,width:w,height:h},fill,line:{style:"solid",fill:line,width:lw}})}
function t(s,n,v,x,y,w,h,z,c=C.black,bold=false,a="left"){const q=b(s,n,x,y,w,h);q.text=v;q.text.style={fontFamily:F,fontSize:z,color:c,bold,alignment:a,verticalAlignment:"middle"};return q}
function block(s,o){const{x,y,w,h,no,title,criteria,code,points,devices,material,accent,icp}=o;b(s,`blk-${no}`,x,y,w,h,C.white,C.rule,2);
 b(s,`num-${no}`,x,y,114,h,accent);t(s,`numt-${no}`,no,x,y+12,114,76,42,C.white,true,"center");t(s,`numword-${no}`,"DISEASE",x,y+84,114,30,13,C.white,true,"center");
 t(s,`title-${no}`,title,x+140,y+18,w-164,48,29,C.navy,true);t(s,`crit-${no}`,criteria,x+140,y+68,w-164,54,19,icp?C.red:C.black,icp);
 if(icp){b(s,"icp",x+140,y+125,w-164,46,C.red);t(s,"icpt","ICP monitoring 必須",x+150,y+125,w-184,46,22,C.white,true,"center")}
 const yy=icp?183:132;
 if(w<600){b(s,`code-${no}`,x+140,y+yy,w-164,86,C.blue);t(s,`codet-${no}`,code,x+152,y+yy+4,110,32,19,C.white,true);t(s,`point-${no}`,points,x+262,y+yy+3,w-286,78,18,C.white,true);
  b(s,`dev-${no}`,x+140,y+yy+94,w-164,42,"#E6F5ED");t(s,`devt-${no}`,devices,x+152,y+yy+94,w-188,42,16,C.green,true);
  b(s,`mat-${no}`,x+140,y+yy+144,w-164,42,"#FFF0E3");t(s,`matt-${no}`,material,x+152,y+yy+144,w-188,42,15,C.orange,true);
 }else{b(s,`code-${no}`,x+140,y+yy,250,92,C.blue);t(s,`codet-${no}`,code,x+154,y+yy+5,222,36,21,C.white,true);t(s,`point-${no}`,points,x+154,y+yy+38,222,48,20,C.white,true);
  b(s,`dev-${no}`,x+406,y+yy,w-430,42,"#E6F5ED");t(s,`devt-${no}`,devices,x+420,y+yy,w-458,42,18,C.green,true);
  b(s,`mat-${no}`,x+406,y+yy+50,w-430,42,"#FFF0E3");t(s,`matt-${no}`,material,x+420,y+yy+50,w-458,42,17,C.orange,true);}
}
async function main(){await fs.mkdir(OUT,{recursive:true});const d=Presentation.create({slideSize:{width:W,height:H}}),s=d.slides.add();s.background.fill=C.cream;
 b(s,"hero",0,0,W,420,C.navy);b(s,"hero-cyan",0,0,W,18,C.cyan);t(s,"catch","疾患から、迷わず確認。",74,48,900,55,32,"#7CE0E5",true);
 t(s,"title","体温管理療法",70,103,950,110,74,C.white,true);t(s,"sub","疾患別 保険適応・デバイスガイド",76,220,800,50,31,C.white,true);
 t(s,"names","L008-2 体温維持療法　｜　L008-3 体温調節療法",78,286,900,36,21,"#D7E7EC",true);
 b(s,"five",1110,58,405,250,C.white);t(s,"five-num","5",1135,52,155,180,106,C.red,true,"center");t(s,"five-copy","疾患を\n1枚で確認",1280,80,205,125,31,C.navy,true);b(s,"year",1135,240,355,50,C.cyan);t(s,"yeart","令和8年度診療報酬対応",1145,240,335,50,21,C.white,true,"center");
 t(s,"legend","青＝診療報酬　緑＝デバイス　橙＝材料償還　赤＝必須・注意",76,350,1200,40,20,C.white,true);
 block(s,{x:72,y:458,w:700,h:310,no:"01",title:"心停止・心拍再開後",criteria:"直腸温36℃以下を24時間以上維持",code:"L008-2",points:"12,200点／日\n最大3日",devices:"ICY／Arctic Sun／Medi-Therm",material:"ICY 81,100円｜体表面：個別償還なし",accent:C.red});
 block(s,{x:815,y:458,w:700,h:310,no:"02",title:"重症頭部外傷（体温維持）",criteria:"GCS 8以下／脳浮腫または頭蓋内血腫",code:"L008-2",points:"12,200点／日\n最大3日",devices:"ICY／COOL LINE／Arctic Sun／Medi-Therm",material:"ICY 81,100円｜COOL LINE 77,400円",accent:C.cyan,icp:true});
 block(s,{x:72,y:800,w:455,h:330,no:"03",title:"SAH／頭部外傷の発熱管理",criteria:"急性重症脳障害を伴う発熱",code:"L008-3①",points:"5,000点\n／一連",devices:"COOL LINE",material:"77,400円",accent:C.orange});
 block(s,{x:566,y:800,w:455,h:330,no:"04",title:"重症熱中症",criteria:"深部体温40℃以上\nかつ GCS 8以下",code:"L008-3",points:"①5,000点\n②11,000点",devices:"①COOL LINE\n②Arctic Sun／Medi-Therm",material:"COOL LINE 77,400円\n体表面：個別償還なし",accent:C.red});
 block(s,{x:1060,y:800,w:455,h:330,no:"05",title:"偶発性低体温症",criteria:"深部体温32℃以下",code:"L008-3",points:"①5,000点\n②11,000点",devices:"①血管内\n②Arctic Sun／Medi-Therm",material:"血管内：要確認\n体表面：個別償還なし",accent:C.blue});
 b(s,"big-rule",72,1170,1443,8,C.navy);t(s,"devhead","院内採用物品",72,1200,420,48,32,C.navy,true);t(s,"devsub","4 DEVICES",1160,1200,355,48,28,C.cyan,true,"right");
 const ds=[["ICY","81,100円","血管内｜4日"],["COOL LINE","77,400円","血管内｜7日"],["Arctic Sun","個別償還なし","体表面｜単回使用"],["Medi-Therm","個別償還なし","体表面｜再使用"]];
 ds.forEach((q,i)=>{const x=72+i*360;b(s,`d-${i}`,x,1264,336,172,i%2?C.navy:C.white,C.navy,2);t(s,`dn-${i}`,q[0],x+20,1280,296,40,24,i%2?C.white:C.green,true);t(s,`dc-${i}`,q[1],x+20,1322,296,40,22,i%2?C.yellow:C.orange,true);t(s,`dm-${i}`,q[2],x+20,1370,296,34,18,i%2?C.white:C.black)});
 b(s,"impact",72,1480,1055,370,C.white,C.rule,2);t(s,"impacthead","見落とせない",98,1500,470,52,34,C.navy,true);t(s,"impactnum","3",745,1472,175,150,96,C.red,true,"center");t(s,"impactword","POINTS",905,1510,190,45,25,C.red,true);
 const ps=[["01","L008-2はデバイスを問わない処置料"],["02","診療報酬と材料償還は別判定"],["03","COOL LINE＋L008-2\n算定実績あり／厚労省正式見解待ち"]];
 ps.forEach((q,i)=>{const y=1580+i*76;t(s,`pnum-${i}`,q[0],98,y,60,52,22,C.cyan,true);t(s,`pt-${i}`,q[1],170,y,880,52,21,i===2?C.red:C.black,true)});
 b(s,"icp2",72,1880,1055,110,C.red);t(s,"icp2small","重症頭部外傷",98,1893,300,30,19,C.white,true);t(s,"icp2big","ICP monitoring 必須",98,1920,980,54,32,C.white,true);
 const qr=189,qx=1260,qy=1490;b(s,"qr",qx,qy,qr,qr,C.white,C.navy,4);t(s,"qrt","TC Device Navigator\nQRコード貼付欄\n約5 cm × 5 cm",qx+12,qy+42,qr-24,100,18,C.navy,true,"center");
 b(s,"footer",0,2070,W,175,C.navy);t(s,"foot","診療報酬・材料償還は最新の告示・通知・疑義解釈および各審査機関の判断を確認してください。",72,2100,1050,38,17,C.white);
 t(s,"date","2026年8月 大政作成",1180,2090,335,35,16,C.white,true,"right");t(s,"credit","Created by Kosei Omasa",1180,2130,335,28,13,"#C9DCE3",false,"right");
 const p=await d.export({slide:s,format:"png",scale:1});await fs.writeFile(PNG,new Uint8Array(await p.arrayBuffer()));const l=await s.export({format:"layout"});await fs.writeFile(path.join(ROOT,"poster",".build","variant03.layout.json"),await l.text());const f=await PresentationFile.exportPptx(d);await f.save(PPTX)}
main().catch(e=>{console.error(e);process.exitCode=1});
