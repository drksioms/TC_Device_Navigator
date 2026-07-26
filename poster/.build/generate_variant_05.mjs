import fs from"node:fs/promises";import path from"node:path";import{fileURLToPath}from"node:url";import{Presentation,PresentationFile}from"@oai/artifact-tool";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../.."),OUT=path.join(ROOT,"poster","output"),PPTX=path.join(OUT,"TC_Therapy_Poster_A2_variant_05_recommended.pptx"),PNG=path.join(OUT,"TC_Therapy_Poster_A2_variant_05_recommended.png"),W=1587,H=2245,F="Noto Sans JP";
const C={navy:"#0A344A",cyan:"#1598A8",blue:"#126FB2",blueP:"#E7F2F9",green:"#247A55",greenP:"#E8F4ED",orange:"#D96818",orangeP:"#FFF0E4",red:"#CE292F",redP:"#FBEAEC",ink:"#17262E",muted:"#52636D",rule:"#C5D3D9",white:"#FFFFFF",paper:"#F8F7F2",pale:"#EEF2F2"};
function b(s,n,x,y,w,h,fill="none",line="none",lw=0,g="rect"){return s.shapes.add({geometry:g,name:n,position:{left:x,top:y,width:w,height:h},fill,line:{style:"solid",fill:line,width:lw}})}
function t(s,n,v,x,y,w,h,z,c=C.ink,bold=false,a="left"){const q=b(s,n,x,y,w,h);q.text=v;const enlarged=Math.round(z*1.12);q.text.style={fontFamily:F,fontSize:enlarged,color:c,bold,alignment:a,verticalAlignment:"middle"};return q}
function icon(s,n,glyph,x,y,color){b(s,`${n}c`,x,y,78,78,color,color,0,"ellipse");t(s,`${n}t`,glyph,x,y,78,78,glyph.length>1?20:31,C.white,true,"center")}
function card(s,o){const{x,y,w,h,glyph,color,title,criteria,code,points,devices,material,icp}=o;b(s,`card-${title}`,x,y,w,h,C.white,C.rule,2);b(s,`top-${title}`,x,y,w,10,color);icon(s,`icon-${title}`,glyph,x+20,y+24,color);t(s,`title-${title}`,title,x+114,y+22,w-136,48,27,C.navy,true);t(s,`crit-${title}`,criteria,x+114,y+70,w-136,58,19,icp?C.red:C.ink,icp);
 if(icp){b(s,"icp",x+20,y+136,w-40,44,C.red);t(s,"icpt","ICP monitoring 必須",x+30,y+136,w-60,44,22,C.white,true,"center")}
 const yy=icp?192:140;if(w<600){b(s,`proc-${title}`,x+20,y+yy,w-40,60,C.blueP);t(s,`proct-${title}`,`${code}　${points}`,x+34,y+yy,w-68,60,18,C.blue,true);
  b(s,`dev-${title}`,x+20,y+yy+68,w-40,48,C.greenP);t(s,`devt-${title}`,devices,x+34,y+yy+68,w-68,48,16,C.green,true);
  b(s,`mat-${title}`,x+20,y+yy+124,w-40,50,C.orangeP);t(s,`matt-${title}`,material,x+34,y+yy+124,w-68,50,15,C.orange,true);
 }else{b(s,`proc-${title}`,x+20,y+yy,250,76,C.blueP);t(s,`proct-${title}`,`${code}\n${points}`,x+36,y+yy+3,218,70,20,C.blue,true);
  b(s,`dev-${title}`,x+286,y+yy,w-306,34,C.greenP);t(s,`devt-${title}`,devices,x+300,y+yy,w-334,34,17,C.green,true);
  b(s,`mat-${title}`,x+286,y+yy+42,w-306,34,C.orangeP);t(s,`matt-${title}`,material,x+300,y+yy+42,w-334,34,16,C.orange,true);}
}
async function main(){await fs.mkdir(OUT,{recursive:true});const d=Presentation.create({slideSize:{width:W,height:H}}),s=d.slides.add();s.background.fill=C.paper;
 b(s,"hero",0,0,W,330,C.navy);b(s,"accent",0,0,W,18,C.cyan);t(s,"lead","疾患から、必要な情報へ。",76,42,720,38,24,"#79D8DF",true);
 t(s,"title","体温管理療法",72,80,830,96,68,C.white,true);t(s,"sub","疾患別 保険適応・デバイスガイド",76,178,780,46,30,C.white,true);
 t(s,"names","L008-2 体温維持療法　｜　L008-3 体温調節療法",76,242,850,34,20,"#D7E8ED",true);
 b(s,"year",1170,60,345,66,C.cyan);t(s,"yeart","令和8年度診療報酬対応",1182,64,321,58,22,C.white,true,"center");
 t(s,"flow","疾患　→　診療報酬　→　デバイス　→　材料償還",1010,170,505,70,22,C.white,true,"center");
 t(s,"section","5疾患を一覧で確認",72,354,500,46,31,C.navy,true);t(s,"legend","青：診療報酬　緑：デバイス　橙：材料償還　赤：必須・注意",800,360,715,34,18,C.muted,false,"right");
 card(s,{x:72,y:420,w:700,h:330,glyph:"♥",color:C.red,title:"心停止・心拍再開後",criteria:"直腸温36℃以下を24時間以上維持",code:"L008-2",points:"12,200点／日（最大3日）",devices:"ICY／Arctic Sun／Medi-Therm",material:"ICY 81,100円｜体表面：個別償還なし"});
 card(s,{x:815,y:420,w:700,h:330,glyph:"脳",color:C.cyan,title:"重症頭部外傷（体温維持）",criteria:"GCS 8以下／脳浮腫または頭蓋内血腫",code:"L008-2",points:"12,200点／日（最大3日）",devices:"ICY／COOL LINE／Arctic Sun／Medi-Therm",material:"ICY 81,100円｜COOL LINE 77,400円",icp:true});
 card(s,{x:72,y:782,w:455,h:350,glyph:"熱",color:C.orange,title:"SAH／頭部外傷の発熱管理",criteria:"急性重症脳障害を伴う発熱",code:"L008-3①",points:"5,000点／一連",devices:"COOL LINE",material:"77,400円"});
 card(s,{x:566,y:782,w:455,h:350,glyph:"40°",color:C.red,title:"重症熱中症",criteria:"深部体温40℃以上\nかつ GCS 8以下",code:"L008-3",points:"①5,000点／②11,000点",devices:"①COOL LINE\n②Arctic Sun／Medi-Therm",material:"COOL LINE 77,400円\n体表面：個別償還なし"});
 card(s,{x:1060,y:782,w:455,h:350,glyph:"32°",color:C.blue,title:"偶発性低体温症",criteria:"深部体温32℃以下",code:"L008-3",points:"①5,000点／②11,000点",devices:"①血管内\n②Arctic Sun／Medi-Therm",material:"血管内：要確認\n体表面：個別償還なし"});
 b(s,"rule",72,1172,1443,4,C.navy);t(s,"devhead","院内採用物品｜デバイス比較",72,1194,700,48,30,C.navy,true);
 const xs=[72,392,772,1102],ws=[320,380,330,413],hs=["デバイス","方式／使用","材料償還","関連する処置料"];hs.forEach((q,i)=>{b(s,`th-${i}`,xs[i],1252,ws[i],48,C.navy);t(s,`tht-${i}`,q,xs[i]+10,1252,ws[i]-20,48,18,C.white,true,"center")});
 const rows=[["ICY","血管内／4日","81,100円","L008-2"],["COOL LINE","血管内／7日","77,400円","L008-3①\nL008-2は治療要件で判断"],["Arctic Sun","体表面／単回使用","個別材料償還なし","L008-2／L008-3②"],["Medi-Therm","体表面／再使用","個別材料償還なし","L008-2／L008-3②"]];
 rows.forEach((r,ri)=>r.forEach((q,i)=>{const y=1300+ri*68;b(s,`td-${ri}-${i}`,xs[i],y,ws[i],68,ri%2?C.white:C.pale,C.rule,1);t(s,`tdt-${ri}-${i}`,q,xs[i]+12,y+2,ws[i]-24,64,i===3&&ri===1?16:18,i===0?C.green:i===2?C.orange:C.ink,i===0||i===2)}));
 t(s,"keyhead","見落とせないポイント",72,1600,600,48,30,C.navy,true);
 const ps=[["1","L008-2はデバイスを問わない処置料。患者・治療条件で判断",C.blue,C.blueP],["!","重症頭部外傷でL008-2算定時は ICP monitoring 必須",C.red,C.redP],["¥","診療報酬（処置料）と材料償還は別判定",C.orange,C.orangeP],["i","COOL LINE＋L008-2：算定実績あり／厚労省正式見解待ち",C.red,C.redP]];
 ps.forEach((q,i)=>{const y=1660+i*70;b(s,`p-${i}`,72,y,1055,56,q[3]);b(s,`pc-${i}`,88,y+8,40,40,q[2],q[2],0,"ellipse");t(s,`pn-${i}`,q[0],88,y+8,40,40,20,C.white,true,"center");t(s,`pt-${i}`,q[1],150,y,950,56,19,C.ink,true)});
 const qr=189,qx=1260,qy=1660;b(s,"qr",qx,qy,qr,qr,C.white,C.navy,3);t(s,"qrt","TC Device Navigator\nQRコード貼付欄\n約5 cm × 5 cm",qx+12,qy+42,qr-24,100,18,C.navy,true,"center");
 b(s,"footrule",72,2110,1443,2,C.rule);t(s,"foot","診療報酬・材料償還は最新の告示・通知・疑義解釈および各審査機関の判断を確認してください。",72,2122,1050,38,17,C.muted);
 t(s,"date","2026年8月 大政作成",1180,2118,335,35,16,C.ink,true,"right");t(s,"credit","Created by Kosei Omasa",1180,2155,335,28,13,C.muted,false,"right");
 const p=await d.export({slide:s,format:"png",scale:1});await fs.writeFile(PNG,new Uint8Array(await p.arrayBuffer()));const l=await s.export({format:"layout"});await fs.writeFile(path.join(ROOT,"poster",".build","variant05.layout.json"),await l.text());const f=await PresentationFile.exportPptx(d);await f.save(PPTX)}
main().catch(e=>{console.error(e);process.exitCode=1});
