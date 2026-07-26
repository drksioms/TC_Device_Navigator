import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "poster", "output");
const PPTX = path.join(OUT, "TC_Therapy_Poster_A2_variant_01_infographic.pptx");
const PNG = path.join(OUT, "TC_Therapy_Poster_A2_variant_01_infographic.png");
const W = 1587, H = 2245, FONT = "Noto Sans JP";
const C = { navy:"#0A344A", cyan:"#1B8AA5", blue:"#1769AA", blueP:"#E7F4FA", green:"#267A55",
  greenP:"#E7F5ED", orange:"#DE6B16", orangeP:"#FFF0E3", red:"#CB292D", redP:"#FDEBEC",
  ink:"#17252E", muted:"#52636D", rule:"#C8D6DC", white:"#FFFFFF", paper:"#F4F8F9" };

function box(slide,n,x,y,w,h,fill="none",line="none",lw=0,g="rect"){
  return slide.shapes.add({geometry:g,name:n,position:{left:x,top:y,width:w,height:h},fill,line:{style:"solid",fill:line,width:lw}});
}
function txt(slide,n,v,x,y,w,h,s,c=C.ink,b=false,a="left"){
  const q=box(slide,n,x,y,w,h); q.text=v;
  q.text.style={fontFamily:FONT,fontSize:s,color:c,bold:b,alignment:a,verticalAlignment:"middle"}; return q;
}
function lane(slide,{y,num,title,criteria,code,points,devices,material,red}){
  const x=72,w=1443,h=238;
  box(slide,`lane-${num}`,x,y,w,h,C.white,C.rule,2);
  box(slide,`number-${num}`,x,y,92,h,red?C.red:C.navy);
  txt(slide,`number-text-${num}`,String(num).padStart(2,"0"),x,y+14,92,58,30,C.white,true,"center");
  txt(slide,`lane-title-${num}`,title,x+122,y+15,480,52,29,C.navy,true);
  txt(slide,`criteria-${num}`,criteria,x+122,y+72,480,90,21,red?C.red:C.ink,red);
  if(red){
    box(slide,"icp-band",x+122,y+168,480,48,C.red);
    txt(slide,"icp-text","ICP monitoring 必須",x+132,y+168,460,48,23,C.white,true,"center");
  }
  box(slide,`proc-${num}`,x+630,y+18,325,92,C.blueP);
  txt(slide,`proc-label-${num}`,"診療報酬",x+650,y+25,130,25,17,C.blue,true);
  txt(slide,`proc-value-${num}`,`${code}\n${points}`,x+650,y+50,285,52,22,C.blue,true);
  box(slide,`device-${num}`,x+975,y+18,468,92,C.greenP);
  txt(slide,`device-label-${num}`,"使用デバイス",x+995,y+25,160,25,17,C.green,true);
  txt(slide,`device-value-${num}`,devices,x+995,y+49,428,54,20,C.green,true);
  box(slide,`mat-${num}`,x+630,y+126,813,90,C.orangeP);
  txt(slide,`mat-label-${num}`,"材料償還",x+650,y+134,120,26,17,C.orange,true);
  txt(slide,`mat-value-${num}`,material,x+785,y+132,638,72,20,C.orange,true);
}

async function main(){
  await fs.mkdir(OUT,{recursive:true});
  const deck=Presentation.create({slideSize:{width:W,height:H}});
  const s=deck.slides.add(); s.background.fill=C.paper;
  box(s,"hero",0,0,W,286,C.navy);
  box(s,"hero-accent",0,0,28,286,C.cyan);
  txt(s,"title","体温管理療法",76,48,820,90,68,C.white,true);
  txt(s,"subtitle","疾患別 保険適応・デバイスガイド",80,142,780,46,30,"#DCECF1",true);
  txt(s,"names","L008-2 体温維持療法　｜　L008-3 体温調節療法",80,204,900,38,22,C.white,true);
  box(s,"year",1190,54,325,68,C.cyan);
  txt(s,"year-t","令和8年度診療報酬対応",1202,58,301,60,23,C.white,true,"center");
  txt(s,"guide","疾患",1030,168,100,38,22,C.white,true,"center");
  txt(s,"arr1","→",1134,168,45,38,25,"#7FD1E2",true,"center");
  txt(s,"guide2","処置料",1180,168,100,38,22,C.white,true,"center");
  txt(s,"arr2","→",1284,168,45,38,25,"#7FD1E2",true,"center");
  txt(s,"guide3","デバイス",1330,168,120,38,22,C.white,true,"center");
  txt(s,"arr3","→",1450,168,38,38,25,"#7FD1E2",true,"center");
  txt(s,"guide4","材料",1480,168,80,38,22,C.white,true,"center");

  txt(s,"section","5つの疾患から確認",72,315,520,50,32,C.navy,true);
  txt(s,"legend","青：診療報酬　緑：デバイス　橙：材料償還　赤：必須・注意",700,322,815,38,20,C.muted,false,"right");
  lane(s,{y:382,num:1,title:"心停止・心拍再開後",criteria:"直腸温36℃以下を\n24時間以上維持",code:"L008-2",points:"12,200点／日（最大3日）",
    devices:"ICY／Arctic Sun／Medi-Therm",material:"ICY 81,100円　｜　体表面機器：個別材料償還なし"});
  lane(s,{y:638,num:2,title:"重症頭部外傷（体温維持）",criteria:"GCS 8以下\n脳浮腫または頭蓋内血腫\n直腸温36℃以下を24時間以上維持",code:"L008-2",points:"12,200点／日（最大3日）",
    devices:"ICY／COOL LINE／Arctic Sun／Medi-Therm",material:"ICY 81,100円　｜　COOL LINE 77,400円\n算定実績あり／厚労省正式見解待ち",red:true});
  lane(s,{y:894,num:3,title:"SAH／頭部外傷の発熱管理",criteria:"急性重症脳障害を伴う発熱",code:"L008-3①",points:"5,000点／一連",
    devices:"COOL LINE",material:"COOL LINE 77,400円"});
  lane(s,{y:1150,num:4,title:"重症熱中症",criteria:"深部体温40℃以上\nかつ GCS 8以下",code:"L008-3",points:"①5,000点／②11,000点",
    devices:"① COOL LINE\n② Arctic Sun／Medi-Therm",material:"COOL LINE 77,400円　｜　体表面機器：個別材料償還なし"});
  lane(s,{y:1406,num:5,title:"偶発性低体温症",criteria:"深部体温32℃以下",code:"L008-3",points:"①5,000点／②11,000点",
    devices:"① 血管内\n② Arctic Sun／Medi-Therm",material:"血管内カテーテル：要確認　｜　体表面機器：個別材料償還なし"});

  txt(s,"devices-title","院内採用物品",72,1680,350,45,30,C.navy,true);
  const ds=[["ICY","血管内｜4日","81,100円"],["COOL LINE","血管内｜7日","77,400円"],["Arctic Sun","体表面｜単回使用","個別償還なし"],["Medi-Therm","体表面｜再使用","個別償還なし"]];
  ds.forEach((d,i)=>{const x=72+i*330; box(s,`d-${i}`,x,1740,306,132,C.white,C.rule,2);
    box(s,`dbar-${i}`,x,1740,306,12,C.green); txt(s,`dn-${i}`,d[0],x+18,1760,270,34,23,C.green,true);
    txt(s,`dm-${i}`,d[1],x+18,1798,270,28,18,C.ink); txt(s,`dc-${i}`,d[2],x+18,1832,270,28,18,C.orange,true);});

  box(s,"key",72,1902,1055,178,C.white,C.rule,2);
  txt(s,"key-title","判断の要点",94,1916,220,38,25,C.navy,true);
  txt(s,"key-body","L008-2はデバイスを問わず、患者・治療条件で判断\n診療報酬（処置料）と材料償還は別判定\nCOOL LINE＋L008-2：算定実績あり／厚労省正式見解待ち",94,1955,995,105,20,C.ink,true);
  const qr=189,qx=1260,qy=1890; box(s,"qr",qx,qy,qr,qr,C.white,C.navy,3);
  txt(s,"qr-t","TC Device Navigator\nQRコード貼付欄\n約5 cm × 5 cm",qx+12,qy+40,qr-24,105,18,C.navy,true,"center");
  box(s,"foot-rule",72,2123,1443,2,C.rule);
  txt(s,"foot","診療報酬・材料償還は最新の告示・通知・疑義解釈および各審査機関の判断を確認してください。",72,2135,1050,36,17,C.muted);
  txt(s,"date","2026年8月 大政作成",1180,2128,335,32,16,C.ink,true,"right");
  txt(s,"credit","Created by Kosei Omasa",1180,2162,335,25,13,C.muted,false,"right");
  const png=await deck.export({slide:s,format:"png",scale:1}); await fs.writeFile(PNG,new Uint8Array(await png.arrayBuffer()));
  const layout=await s.export({format:"layout"}); await fs.writeFile(path.join(ROOT,"poster",".build","variant01.layout.json"),await layout.text());
  const pptx=await PresentationFile.exportPptx(deck); await pptx.save(PPTX);
}
main().catch(e=>{console.error(e);process.exitCode=1});
