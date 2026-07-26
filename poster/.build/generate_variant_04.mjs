import fs from"node:fs/promises";import path from"node:path";import{fileURLToPath}from"node:url";import{Presentation,PresentationFile}from"@oai/artifact-tool";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../.."),OUT=path.join(ROOT,"poster","output"),PPTX=path.join(OUT,"TC_Therapy_Poster_A2_variant_04_editorial.pptx"),PNG=path.join(OUT,"TC_Therapy_Poster_A2_variant_04_editorial.png"),W=1587,H=2245,SERIF="Noto Serif JP",SANS="Noto Sans JP";
const C={ink:"#1C292C",deep:"#183B3B",sage:"#6D8172",blue:"#2B637F",green:"#3D7457",orange:"#B8632F",red:"#A9272E",cream:"#F4F0E8",paper:"#FBF9F4",white:"#FFFFFF",rule:"#AAB5AE",pale:"#ECE8DF",rose:"#F7E7E5"};
function b(s,n,x,y,w,h,fill="none",line="none",lw=0,g="rect"){return s.shapes.add({geometry:g,name:n,position:{left:x,top:y,width:w,height:h},fill,line:{style:"solid",fill:line,width:lw}})}
function t(s,n,v,x,y,w,h,z,c=C.ink,bold=false,a="left",font=SANS){const q=b(s,n,x,y,w,h);q.text=v;q.text.style={fontFamily:font,fontSize:z,color:c,bold,alignment:a,verticalAlignment:"middle"};return q}
function entry(s,o){const{x,y,w,h,no,title,criteria,code,points,devices,material,icp}=o;b(s,`entry-${no}`,x,y,w,h,C.paper,C.rule,1);
 t(s,`no-${no}`,no,x+20,y+12,66,52,25,C.sage,true,"center",SERIF);b(s,`nr-${no}`,x+92,y+25,2,h-50,C.rule);
 t(s,`title-${no}`,title,x+116,y+16,w-142,48,27,C.deep,true,"left",SERIF);t(s,`criteria-${no}`,criteria,x+116,y+66,w-142,58,19,icp?C.red:C.ink,icp);
 if(icp){b(s,"icp",x+116,y+128,w-142,44,C.red);t(s,"icpt","ICP monitoring 必須",x+126,y+128,w-162,44,21,C.white,true,"center")}
 const yy=icp?185:137;
 if(w<600){b(s,`proc-${no}`,x+116,y+yy,w-142,58,"#E7EEF1");t(s,`procc-${no}`,code,x+130,y+yy+2,120,28,18,C.blue,true);t(s,`procp-${no}`,points,x+250,y+yy+2,w-286,54,16,C.blue,true);
  b(s,`dev-${no}`,x+116,y+yy+66,w-142,38,"#E8EFEA");t(s,`devt-${no}`,devices,x+130,y+yy+66,w-170,38,15,C.green,true);
  b(s,`mat-${no}`,x+116,y+yy+112,w-142,48,"#F5EADF");t(s,`matt-${no}`,material,x+130,y+yy+112,w-170,48,14,C.orange,true);
 }else{b(s,`proc-${no}`,x+116,y+yy,190,70,"#E7EEF1");t(s,`procc-${no}`,code,x+130,y+yy+3,160,30,19,C.blue,true);t(s,`procp-${no}`,points,x+130,y+yy+31,160,36,17,C.blue,true);
  b(s,`dev-${no}`,x+320,y+yy,w-346,32,"#E8EFEA");t(s,`devt-${no}`,devices,x+332,y+yy,w-370,32,16,C.green,true);
  b(s,`mat-${no}`,x+320,y+yy+38,w-346,32,"#F5EADF");t(s,`matt-${no}`,material,x+332,y+yy+38,w-370,32,15,C.orange,true);}
}
async function main(){await fs.mkdir(OUT,{recursive:true});const d=Presentation.create({slideSize:{width:W,height:H}}),s=d.slides.add();s.background.fill=C.paper;
 b(s,"mast",0,0,W,330,C.cream);b(s,"mastline",72,44,1443,2,C.deep);t(s,"small","CLINICAL REFERENCE · 2026",74,60,600,28,15,C.sage,true);
 t(s,"title","体温管理療法",72,96,780,92,64,C.deep,true,"left",SERIF);t(s,"sub","疾患別 保険適応・デバイスガイド",76,194,720,44,28,C.ink,false,"left",SERIF);
 t(s,"names","L008-2 体温維持療法　｜　L008-3 体温調節療法",76,250,900,35,20,C.sage,true);
 t(s,"year","令和8年度\n診療報酬対応",1190,88,325,90,25,C.deep,true,"right",SERIF);t(s,"legend","青：診療報酬　緑：デバイス　橙：材料償還　赤：必須・注意",900,238,615,38,17,C.sage,false,"right");
 t(s,"section","疾患別一覧",72,352,400,50,31,C.deep,true,"left",SERIF);b(s,"section-line",72,410,1443,2,C.deep);
 entry(s,{x:72,y:438,w:700,h:300,no:"一",title:"心停止・心拍再開後",criteria:"直腸温36℃以下を24時間以上維持",code:"L008-2",points:"12,200点／日\n最大3日",devices:"ICY／Arctic Sun／Medi-Therm",material:"ICY 81,100円｜体表面：個別償還なし"});
 entry(s,{x:815,y:438,w:700,h:300,no:"二",title:"重症頭部外傷（体温維持）",criteria:"GCS 8以下／脳浮腫または頭蓋内血腫",code:"L008-2",points:"12,200点／日\n最大3日",devices:"ICY／COOL LINE／Arctic Sun／Medi-Therm",material:"ICY 81,100円｜COOL LINE 77,400円",icp:true});
 entry(s,{x:72,y:770,w:455,h:320,no:"三",title:"SAH／頭部外傷の発熱管理",criteria:"急性重症脳障害を伴う発熱",code:"L008-3①",points:"5,000点／一連",devices:"COOL LINE",material:"77,400円"});
 entry(s,{x:566,y:770,w:455,h:320,no:"四",title:"重症熱中症",criteria:"深部体温40℃以上\nかつ GCS 8以下",code:"L008-3",points:"①5,000点\n②11,000点",devices:"①COOL LINE\n②Arctic Sun／Medi-Therm",material:"COOL LINE 77,400円\n体表面：個別償還なし"});
 entry(s,{x:1060,y:770,w:455,h:320,no:"五",title:"偶発性低体温症",criteria:"深部体温32℃以下",code:"L008-3",points:"①5,000点\n②11,000点",devices:"①血管内\n②Arctic Sun／Medi-Therm",material:"血管内：要確認\n体表面：個別償還なし"});
 b(s,"split",72,1130,1443,2,C.deep);t(s,"devhead","院内採用物品",72,1150,500,50,30,C.deep,true,"left",SERIF);t(s,"devnote","DEVICE REFERENCE",1160,1155,355,40,17,C.sage,true,"right");
 const ds=[["ICY","血管内／4日","81,100円","L008-2"],["COOL LINE","血管内／7日","77,400円","L008-3①\nL008-2は治療要件で判断"],["Arctic Sun","体表面／単回使用","個別材料償還なし","L008-2／L008-3②"],["Medi-Therm","体表面／再使用","個別材料償還なし","L008-2／L008-3②"]];
 const xs=[72,392,772,1102],ws=[320,380,330,413],hs=["デバイス","方式／使用","材料償還","関連する処置料"];hs.forEach((q,i)=>{b(s,`th-${i}`,xs[i],1215,ws[i],46,C.deep);t(s,`tht-${i}`,q,xs[i]+10,1215,ws[i]-20,46,18,C.white,true,"center")});
 ds.forEach((r,ri)=>r.forEach((q,i)=>{const y=1261+ri*70;b(s,`td-${ri}-${i}`,xs[i],y,ws[i],70,ri%2?C.paper:C.pale,C.rule,1);t(s,`tdt-${ri}-${i}`,q,xs[i]+12,y+2,ws[i]-24,66,i===3&&ri===1?16:18,i===0?C.green:i===2?C.orange:C.ink,i===0||i===2)}));
 t(s,"keyhead","Clinical notes",72,1580,500,50,30,C.deep,true,"left",SERIF);b(s,"keyline",72,1636,1055,2,C.deep);
 const notes=[["01","L008-2はデバイスを問わない処置料。患者・治療条件で判断"],["02","診療報酬（処置料）と材料償還は別判定"],["03","COOL LINE＋L008-2：算定実績あり／厚労省正式見解待ち"]];
 notes.forEach((q,i)=>{const y=1660+i*76;t(s,`nn-${i}`,q[0],72,y,60,52,18,C.sage,true,"center",SERIF);b(s,`nl-${i}`,144,y+10,2,32,C.rule);t(s,`nt-${i}`,q[1],170,y,920,52,20,i===2?C.red:C.ink,true)});
 b(s,"warn",72,1900,1055,104,C.rose,C.red,1);t(s,"warns","重症頭部外傷",96,1912,300,28,18,C.red,true);t(s,"warnb","ICP monitoring 必須",96,1940,980,48,30,C.red,true,"left",SERIF);
 const qr=189,qx=1260,qy=1655;b(s,"qr",qx,qy,qr,qr,C.paper,C.deep,2);t(s,"qrt","TC Device Navigator\nQRコード貼付欄\n約5 cm × 5 cm",qx+12,qy+42,qr-24,100,18,C.deep,true,"center");
 b(s,"footline",72,2110,1443,1,C.rule);t(s,"foot","診療報酬・材料償還は最新の告示・通知・疑義解釈および各審査機関の判断を確認してください。",72,2122,1050,38,16,C.sage);
 t(s,"date","2026年8月 大政作成",1180,2118,335,35,16,C.ink,true,"right");t(s,"credit","Created by Kosei Omasa",1180,2155,335,28,13,C.sage,false,"right");
 const p=await d.export({slide:s,format:"png",scale:1});await fs.writeFile(PNG,new Uint8Array(await p.arrayBuffer()));const l=await s.export({format:"layout"});await fs.writeFile(path.join(ROOT,"poster",".build","variant04.layout.json"),await l.text());const f=await PresentationFile.exportPptx(d);await f.save(PPTX)}
main().catch(e=>{console.error(e);process.exitCode=1});
