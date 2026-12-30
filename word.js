// Tukar kandungan yang sama dengan PDF (format pdfmake) kepada fail Word yang boleh diedit, juga dalam Google Docs.
// bahagian: [{isi:[nod], saiz}] atau {imej:'data:…', tajuk} atau {nota, tajuk}; ukur: Map dataURL -> {w,h}
window.buatWord=async(bahagian,ukur)=>{
  const D=window.docx,LEBAR=9620,PT=20,rata={right:D.AlignmentType.RIGHT,center:D.AlignmentType.CENTER,justify:D.AlignmentType.JUSTIFIED};
  let nombor=0;
  let g0=276;
  const jarak=m=>({before:Math.round((m?.[1]||0)*PT),after:Math.round((m?.[3]||0)*PT),line:g0,lineRule:D.LineRuleType.AUTO});
  const warna=c=>c==='#fff'?'FFFFFF':c.slice(1).toUpperCase();
  function runs(t,g){
    if(t==null)return [];
    if(Array.isArray(t))return t.flatMap(x=>runs(x,g));
    if(typeof t==='object')return runs(t.text,{bold:t.bold??g.bold,italics:t.italics??g.italics,color:t.color??g.color,saiz:t.fontSize??g.saiz});
    return String(t).split('\n').map((x,i)=>new D.TextRun({text:x,break:i?1:0,bold:g.bold,italics:g.italics,size:Math.round(g.saiz*2),color:g.color?warna(g.color):undefined,font:'Arial'}));
  }
  function gambar(n){
    const u=ukur.get(n.image)||{w:3,h:2},[W,H]=n.fit,s=Math.min(W/u.w,H/u.h),b=atob(n.image.split(',')[1]);
    return new D.ImageRun({data:Uint8Array.from(b,c=>c.charCodeAt(0)),transformation:{width:Math.round(u.w*s*4/3),height:Math.round(u.h*s*4/3)}});
  }
  const kosong=n=>n&&typeof n==='object'&&!Array.isArray(n)&&!Object.keys(n).length;
  function nod(n,g){
    if(n==null||kosong(n))return [];
    if(typeof n!=='object')n={text:n};
    if(Array.isArray(n))return n.flatMap(x=>nod(x,g));
    const h={...g,saiz:n.fontSize??g.saiz},sm={pageBreakBefore:n.pageBreak==='before',spacing:jarak(n.margin),alignment:rata[n.alignment],keepNext:!!(g.lekat||n.headlineLevel)};
    if(n.stack)return n.stack.flatMap((x,i)=>nod(x,{...h,lekat:!!n.unbreakable&&i<n.stack.length-1}));
    if(n.ul||n.ol){const a=n.ul||n.ol,id=n.ol?++nombor:0;return a.map((x,i)=>{const o=typeof x==='object'?x:{text:x};return new D.Paragraph({children:runs(o,{saiz:h.saiz}),alignment:rata[o.alignment],spacing:{line:g0,lineRule:D.LineRuleType.AUTO,after:i===a.length-1?(n.margin?.[3]||0)*PT:0},keepNext:!!g.lekat,...(n.ol?{numbering:{reference:'senarai',level:0,instance:id}}:{bullet:{level:0}})})})}
    if(n.table)return jadual(n,h);
    if(n.image)return [new D.Paragraph({...sm,children:[gambar(n)]})];
    if(n.columns)return [new D.Paragraph({...sm,children:n.columns.filter(c=>c.image).flatMap((c,i)=>[...(i?[new D.TextRun('  ')]:[]),gambar({...c,fit:[230,c.fit[1]-5]})])})];
    if(n.canvas)return [new D.Paragraph({spacing:{line:g0,lineRule:D.LineRuleType.AUTO},keepNext:!!g.lekat,children:runs('_'.repeat(34),h)})];
    return [new D.Paragraph({...sm,heading:n.headlineLevel?D.HeadingLevel.HEADING_2:undefined,children:runs(n,h)})];
  }
  const tw=x=>Math.max(660,x*PT);
  function jadual(n,g){
    const w=n.table.widths,tetap=w.reduce((t,x)=>t+(x==='*'?0:tw(x)),0),lebar=w.map(x=>x==='*'?LEBAR-tetap:tw(x)),gr={style:D.BorderStyle.SINGLE,size:5,color:'AAB4B9'},sisi={top:gr,bottom:gr,left:gr,right:gr};
    const rows=n.table.body.map((r,i)=>{const cells=[];
      for(let j=0;j<r.length;){const c=r[j],sp=c?.colSpan||1,isi=nod(c,{saiz:g.saiz,lekat:g.lekat}),fc=n.layout.fillColor(i);
        cells.push(new D.TableCell({children:isi.length?isi:[new D.Paragraph('')],columnSpan:sp,width:{size:lebar.slice(j,j+sp).reduce((a,b)=>a+b,0),type:D.WidthType.DXA},borders:sisi,margins:{top:90,bottom:90,left:120,right:120},shading:fc?{type:D.ShadingType.CLEAR,color:'auto',fill:warna(fc)}:undefined}));j+=sp}
      return new D.TableRow({children:cells,tableHeader:i===0,cantSplit:true})});
    return [new D.Table({rows,columnWidths:lebar,width:{size:LEBAR,type:D.WidthType.DXA},layout:D.TableLayoutType.FIXED}),new D.Paragraph({spacing:{after:100},keepNext:!!g.lekat,children:[]})];
  }
  const NAVY='#2f4256',sections=bahagian.map(b=>({properties:{page:{size:{width:11906,height:16838},margin:{top:1080,bottom:1080,left:1140,right:1140}}},
    children:b.isi?(g0=b.saiz<10.5?259:276,nod(b.isi,{saiz:b.saiz})):[...nod({text:b.tajuk,bold:true,fontSize:13,color:NAVY,margin:[0,0,0,12]},{saiz:10.5}),...(b.imej?nod({image:b.imej,fit:[475,640],alignment:'center'},{saiz:10.5}):nod({text:b.nota,italics:true},{saiz:10.5}))]}));
  return D.Packer.toBlob(new D.Document({styles:{default:{document:{run:{font:'Arial',size:21}}}},
    numbering:{config:[{reference:'senarai',levels:[{level:0,format:D.LevelFormat.DECIMAL,text:'%1.',alignment:D.AlignmentType.LEFT,style:{paragraph:{indent:{left:720,hanging:360}}}}]}]},sections}));
};
