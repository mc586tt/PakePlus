(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`4.0.0`,t=`starlight-isle-worlds-v2`,n=`starlight-isle-world-v2-`,r=7.5,i=[`晨雾`,`青岚`,`听潮`,`栖星`,`落霞`,`眠月`,`浮光`,`松风`,`流萤`,`白露`,`云栖`,`朝歌`,`晚照`,`望舒`,`折光`,`鹿鸣`,`拾光`,`溪午`,`清和`,`南栀`],a=[`之屿`,`海湾`,`林地`,`高台`,`秘境`,`原野`,`港湾`,`山丘`,`星滩`,`溪谷`,`群岛`,`花园`],o=[`isle`,`moon`,`cloud`],s={isle:{id:`isle`,name:`原初星屿`,subtitle:`绿岛与海`,icon:`compass`,desc:`青绿丘陵、金色草甸与碧蓝海岸的初始星屿，海风里长满星纹树与星光花。`,salt:0,seaLevel:13,accent:`#ffd68e`,accent2:`#8edbd2`},moon:{id:`moon`,name:`月砂境`,subtitle:`银砂与水晶`,icon:`moon`,desc:`没有海洋的银紫色月砂大陆：环形山、发光水晶尖塔、银叶林与永恒般的星夜。`,salt:0x9e3779b9,seaLevel:6,accent:`#c7a6ff`,accent2:`#89e9e1`},cloud:{id:`cloud`,name:`镜云界`,subtitle:`浮岛与粉林`,icon:`spark`,desc:`碧色浅海切开的青粉群岛：粉叶林、明亮浅滩与低垂云霞，像一座漂浮在镜面上的花园。`,salt:0x7f4a7c15,seaLevel:17,accent:`#ffabc8`,accent2:`#82e1dc`}},c={isle:{adjectives:i,nouns:a},moon:{adjectives:[`望舒`,`素辉`,`霜汐`,`银砾`,`静海`,`伽蓝`,`月砂`,`广寒`,`清辉`,`玄珠`,`流银`,`落星`],nouns:[`沙海`,`环谷`,`石林`,`月原`,`星漠`,`晶谷`,`盐湾`,`风谷`]},cloud:{adjectives:[`镜云`,`流霞`,`晴岚`,`云梦`,`绯雾`,`碧落`,`风花`,`绮霞`,`浮光`,`栖霞`,`鹤鸣`,`锦云`],nouns:[`群岛`,`浮屿`,`花海`,`云湾`,`霞滩`,`浅洲`,`碧湖`,`镜泽`]}},l=Object.freeze({AIR:0,GRASS:1,DIRT:2,STONE:3,SAND:4,WATER:5,LOG:6,LEAVES:7,PLANKS:8,GLASS:9,STAR_ORE:10,LANTERN:11,BRICK:12,SPROUT:13,STARFLOWER:14,BEACON:15,CRYSTAL:16,RIFT_FRAME:17,RIFT_CORE:18,RIFT_PORTAL:19,MOONBRICK:20,CLOUDLAMP:21}),u=Object.freeze({grass:l.GRASS,dirt:l.DIRT,stone:l.STONE,sand:l.SAND,log:l.LOG,leaves:l.LEAVES,planks:l.PLANKS,glass:l.GLASS,star_ore:l.STAR_ORE,lantern:l.LANTERN,brick:l.BRICK,sprout:l.SPROUT,starflower:l.STARFLOWER,beacon:l.BEACON,crystal:l.CRYSTAL,water:l.WATER,rift_frame:l.RIFT_FRAME,rift_core:l.RIFT_CORE,rift_portal:l.RIFT_PORTAL,moonbrick:l.MOONBRICK,cloudlamp:l.CLOUDLAMP}),d=Object.freeze({grass:{name:`草方块`,desc:`柔软的草皮，下面藏着泥土。`},dirt:{name:`泥土`,desc:`朴素、可靠，适合垫高和填坑。`},stone:{name:`石块`,desc:`敲开石头就能得到，也可以烧成星纹砖。`},log:{name:`原木`,desc:`星纹树的树干，可以做成木板。`},planks:{name:`木板`,desc:`温暖的蜜色木材，是星灯的外框。`},sand:{name:`沙块`,desc:`海岸边柔软的浅金色方块。`},brick:{name:`星纹砖`,desc:`刻着古老纹路的石砖，适合铺路和筑台。`},lantern:{name:`星灯`,desc:`本次冒险的核心。三盏相距 7.5 格以内并相连，就会产生星网共鸣。`},starflower:{name:`星光花`,desc:`会在夜里微微发光的星屿植物。`},stardust:{name:`星尘`,desc:`从星辉矿里采到的微光结晶，是制作星灯的钥匙。`},apple:{name:`星屿苹果`,desc:`清甜多汁。打开背包吃一个可以恢复 3 颗心。`},rift_frame:{name:`星界框石`,desc:`刻着星界符文的深蓝框石。用它搭出 4×5 的门框（内部 2×3），就能迎接星界之门。`},rift_core:{name:`星界核心`,desc:`一枚会呼吸的星界晶体。手持它右键星界框石，就能把门框点燃成发光的星界之门。`},moonbrick:{name:`月辉砖`,desc:`月砂境特有的银紫色砖块，砖缝里会渗出细碎月光。`},cloudlamp:{name:`云珀灯`,desc:`镜云界的暖色琥珀块，像把一小团晚霞封进了石头里。`}}),f=Object.freeze([`grass`,`dirt`,`stone`,`log`,`planks`,`sand`,`brick`,`lantern`,`starflower`,`rift_frame`,`rift_core`,`moonbrick`,`cloudlamp`]),p=Object.freeze({grass:24,dirt:12,stone:16,log:3,planks:24,sand:8,brick:0,lantern:6,starflower:3,stardust:2,apple:2,rift_frame:8,rift_core:2,moonbrick:0,cloudlamp:0}),m=Object.freeze([{id:`planks`,name:`木板`,icon:`planks`,note:`把原木剖成四块木板`,inputs:{log:1},outputs:{planks:4}},{id:`lantern`,name:`星灯`,icon:`lantern`,note:`星网的心脏，放得越近越容易共鸣`,inputs:{planks:2,stardust:1},outputs:{lantern:1}},{id:`brick`,name:`星纹砖 ×2`,icon:`brick`,note:`两块石头压成两块星纹砖`,inputs:{stone:2},outputs:{brick:2}},{id:`starflower`,name:`星光花 ×2`,icon:`starflower`,note:`用一缕星尘种出两朵不灭的小花`,inputs:{stardust:1},outputs:{starflower:2}},{id:`rift_frame`,name:`星界框石 ×3`,icon:`rift_frame`,note:`用星纹砖与星尘压制门框；搭成 4×5（内部 2×3）即可成门`,inputs:{stone:2,stardust:1},outputs:{rift_frame:3}},{id:`rift_core`,name:`星界核心`,icon:`rift_core`,note:`手持它右键星界框石，点燃通往三座维度的星界之门`,inputs:{rift_frame:1,stardust:2},outputs:{rift_core:1}}]),h=Object.freeze({[l.GRASS]:{id:`dirt`,min:1,max:1},[l.DIRT]:{id:`dirt`,min:1,max:1},[l.STONE]:{id:`stone`,min:1,max:1},[l.SAND]:{id:`sand`,min:1,max:1},[l.LOG]:{id:`log`,min:1,max:1},[l.LEAVES]:{id:`apple`,min:1,max:1,chance:.18},[l.PLANKS]:{id:`planks`,min:1,max:1},[l.STAR_ORE]:{id:`stardust`,min:1,max:2},[l.LANTERN]:{id:`lantern`,min:1,max:1},[l.BRICK]:{id:`brick`,min:1,max:1},[l.STARFLOWER]:{id:`starflower`,min:1,max:1},[l.RIFT_FRAME]:{id:`rift_frame`,min:1,max:1},[l.RIFT_CORE]:{id:`rift_core`,min:1,max:1},[l.MOONBRICK]:{id:`moonbrick`,min:1,max:1},[l.CLOUDLAMP]:{id:`cloudlamp`,min:1,max:1}}),g=Object.freeze([{id:`dawn`,name:`晨星信标`,hint:`面向日出之海`,color:`#ffd68a`},{id:`tide`,name:`潮汐信标`,hint:`听见浪花的回响`,color:`#7fdcf4`},{id:`grove`,name:`森语信标`,hint:`藏在林冠的呼吸里`,color:`#a4ebb9`},{id:`dusk`,name:`暮光信标`,hint:`收藏最后一缕晚霞`,color:`#e6b2ff`}]);function _(e,t,n){return e<t?t:e>n?n:e}function v(e,t,n){return e+(t-e)*n}function y(e,t,n){let r=_((n-e)/(t-e),0,1);return r*r*(3-2*r)}function b(e){let t=e>>>0;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function x(e,t,n=0){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x55fdc781);return r=Math.imul(r^r>>>13,0x4bf19f61),(((r=Math.imul(r^r>>>16,0x85ebca77))^r>>>13)>>>0)/4294967296}function S(e,t,n,r=0){let i=Math.imul(e|0,374761393)^Math.imul(t|0,0x85ebca77)^Math.imul(n|0,668265263)^Math.imul(r|0,0x55fdc781);return i=Math.imul(i^i>>>13,0x4bf19f61),(((i=Math.imul(i^i>>>16,0x85ebca77))^i>>>13)>>>0)/4294967296}var C=class e{constructor(e=1337){let t=b(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}this.p=new Uint8Array(512);for(let e=0;e<512;e++)this.p[e]=n[e&255]}static grad(e,t,n){switch(e&7){case 0:return t+n;case 1:return t-n;case 2:return-t+n;case 3:return-t-n;case 4:return t;case 5:return-t;case 6:return n;default:return-n}}noise(t,n){let r=Math.floor(t)&255,i=Math.floor(n)&255,a=t-Math.floor(t),o=n-Math.floor(n),s=a*a*a*(a*(a*6-15)+10),c=o*o*o*(o*(o*6-15)+10),l=this.p,u=l[l[r]+i],d=l[l[r]+i+1],f=l[l[r+1]+i],p=l[l[r+1]+i+1];return v(v(e.grad(u,a,o),e.grad(f,a-1,o),s),v(e.grad(d,a,o-1),e.grad(p,a-1,o-1),s),c)*.7071}fbm(e,t,n=4,r=2,i=.5){let a=.5,o=1,s=0,c=0;for(let l=0;l<n;l++)s+=this.noise(e*o,t*o)*a,c+=a,a*=i,o*=r;return s/c}},w=class e{constructor(e=7331){let t=b(e),n=new Uint8Array(256);for(let e=0;e<256;e++)n[e]=e;for(let e=255;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}this.p=new Uint8Array(512);for(let e=0;e<512;e++)this.p[e]=n[e&255]}static grad(e,t,n,r){let i=e&15,a=i<8?t:n,o=i<4?n:i===12||i===14?t:r;return(i&1?-a:a)+(i&2?-o:o)}noise(t,n,r){let i=Math.floor(t),a=Math.floor(n),o=Math.floor(r),s=i&255,c=a&255,l=o&255,u=t-i,d=n-a,f=r-o,p=u*u*u*(u*(u*6-15)+10),m=d*d*d*(d*(d*6-15)+10),h=f*f*f*(f*(f*6-15)+10),g=this.p,_=g[s]+c,y=g[s+1]+c,b=g[_]+l,x=g[_+1]+l,S=g[y]+l,C=g[y+1]+l,w=e.grad;return v(v(v(w(g[b],u,d,f),w(g[S],u-1,d,f),p),v(w(g[x],u,d-1,f),w(g[C],u-1,d-1,f),p),m),v(v(w(g[b+1],u,d,f-1),w(g[S+1],u-1,d,f-1),p),v(w(g[x+1],u,d-1,f-1),w(g[C+1],u-1,d-1,f-1),p),m),h)}},T=Object.freeze({GRASS_TOP:0,GRASS_SIDE:1,DIRT:2,STONE:3,SAND:4,WATER:5,LOG_SIDE:6,LOG_TOP:7,LEAVES:8,PLANKS:9,GLASS:10,STAR_ORE:11,LANTERN:12,BRICK:13,SPROUT:14,STARFLOWER:15,BEACON:16,CRYSTAL:17,RIFT_FRAME:18,RIFT_CORE:19,RIFT_PORTAL:20,MOONBRICK:21,CLOUDLAMP:22}),E=16;function D(e,t){return t[Math.floor(e()*t.length)]}function O(e,t,n){let r=(t()-.5)*2*n;return[_(Math.round(e[0]+r),0,255),_(Math.round(e[1]+r),0,255),_(Math.round(e[2]+r),0,255)]}function k(){let e=new Uint8ClampedArray(1024);return{buf:e,set:(t,n,r,i=255)=>{if(t|=0,n|=0,t<0||t>=E||n<0||n>=E)return;let a=(n*E+t)*4;e[a]=r[0],e[a+1]=r[1],e[a+2]=r[2],e[a+3]=i}}}function A(e,t,n,r=8){for(let i=0;i<E;i++)for(let a=0;a<E;a++)e(a,i,O(D(t,n),t,r))}function j(e,t){A(e,t,[[117,82,55],[125,88,61],[108,75,51],[133,95,64]],6);for(let n=0;n<11;n++){let n=1+Math.floor(t()*14),r=1+Math.floor(t()*14);e(n,r,t()>.5?[88,61,43]:[148,109,74]),t()>.55&&e(n+1,r,[92,64,45])}}function M(e,t){A(e,t,[[119,131,143],[126,138,149],[112,124,137],[133,144,154]],7);for(let[t,n]of[[3,3],[4,4],[4,5],[5,6],[5,7],[11,3],[12,4],[12,5],[10,11],[11,12],[12,12],[6,12],[7,13]])e(t,n,[86,99,113]);for(let[t,n]of[[2,5],[6,2],[13,9],[8,10],[2,12],[11,14]])e(t,n,[153,164,173])}function N(e,t){M(e,t);let n=[[4,4],[11,5],[7,11],[12,12],[2,10]];for(let t=0;t<n.length;t++){let[r,i]=n[t],a=t<2;e(r,i,[255,241,180]),a&&e(r+1,i,[255,222,135]),e(r-1,i,[91,207,201]),e(r+1,i+1,[73,189,192]),e(r,i+1,[138,238,221]),e(r,i-1,[176,245,233]),a?(e(r+1,i-1,[246,199,108]),e(r-1,i+1,[50,158,175]),e(r,i+2,[240,187,103])):e(r+1,i+1,[246,199,108])}e(8,2,[255,225,146]),e(14,8,[135,230,220]),e(3,14,[240,188,109])}function P(e,t){for(let t=0;t<E;t++)for(let n=0;n<E;n++)e(n,t,[40,40,55]);for(let n=2;n<=13;n++)for(let r=2;r<=13;r++){let i=Math.abs(r-7.5),a=Math.abs(n-7.5),o;o=i+a<2.2?[255,250,224]:i*3+a<3.2||a*3+i<3.2?[255,233,166]:i<.8||a<.8?[255,224,146]:i+a<6.4?[253,198,111]:[243,157,83],r!==2&&r!==13||n!==2&&n!==13||(o=[42,43,59]),e(r,n,O(o,t,3))}for(let t=0;t<E;t++)e(t,0,[27,31,47]),e(t,15,[27,31,47]),e(0,t,[27,31,47]),e(15,t,[27,31,47]),e(t,1,[69,65,80]),e(t,14,[55,53,68]),e(1,t,[61,58,74]),e(14,t,[52,51,67]);let n=[226,175,91];for(let[t,r]of[[0,0],[1,0],[0,1],[15,0],[14,0],[15,1],[0,15],[1,15],[0,14],[15,15],[14,15],[15,14]])e(t,r,n);for(let[t,n]of[[7,0],[8,0],[7,15],[8,15]])e(t,n,[244,206,125]);for(let[t,n]of[[2,1],[13,1],[2,14],[13,14],[1,2],[14,2],[1,13],[14,13]])e(t,n,[187,140,77])}function ee(e,t){for(let n=0;n<E;n++)for(let r=0;r<E;r++){let i=Math.floor(n/4),a=i%2==0?0:4;if(n%4==0||(r+a)%8==0)e(r,n,O([38,53,73],t,4));else{let o=Math.floor((r+a)/8)+i*7,s=O(o%3==0?[81,103,128]:o%3==1?[67,90,115]:[74,95,119],t,7);n%4==1&&t()>.62&&(s=[101,123,145]),n%4==3&&t()>.72&&(s=[49,68,91]),e(r,n,s)}}for(let[t,n]of[[3,2],[12,6],[8,10],[4,14],[14,13]])e(t,n,[204,177,118]);for(let[t,n]of[[6,3],[14,3],[10,7],[3,10]])e(t,n,[99,194,199])}function te(e,t){for(let n=0;n<E;n++)for(let r=0;r<E;r++){let i=O([23,34,54],t,4);(r===0||r===15||n===0||n===15)&&(i=[77,97,121]),(r===1||r===14||n===1||n===14)&&(i=[34,51,74]);let a=Math.abs(r-7.5),o=Math.abs(n-7.5),s=a+o;Math.abs(s-5.2)<.62&&(i=O([180,154,105],t,6)),s<2.6&&(i=[111,238,228]),a<1&&o<1&&(i=[230,255,246]),s>=2.6&&s<3.4&&(i=[57,161,183]),s>3.9&&s<4.4&&(r+n)%2==0&&(i=[13,25,44]),e(r,n,i)}for(let[t,n]of[[2,2],[3,3],[12,2],[11,3],[2,12],[3,11],[13,13],[12,12]])e(t,n,[197,171,117]);for(let[t,n]of[[7,2],[8,2],[7,13],[8,13],[2,7],[2,8],[13,7],[13,8]])e(t,n,[116,231,224])}function ne(e,t){for(let n=0;n<E;n++)for(let r=0;r<E;r++){let i,a=(r+n*.72+Math.abs(r-7.5)*.4)%9;i=a<2.7?[138,238,222]:a<4.8?[75,198,207]:a<7?[48,157,187]:[88,205,211],(r===0||n===0||r===15||n===15)&&(i=[172,244,233]),(r===1||n===1)&&(i=[124,225,222]),(r===15||n===15)&&(i=[44,143,173]),Math.abs((r-3)*2-(n-2))<1&&r>2&&r<9&&n>2&&n<9&&(i=[224,255,243]),(r===11||r===12)&&n===4&&(i=[236,255,249]),e(r,n,O(i,t,5))}for(let[t,n]of[[10,12],[11,11],[12,10],[9,13]])e(t,n,[182,166,244])}function re(e,t){for(let n of[{x:2,base:15,top:8,lean:-1,c:[101,165,90]},{x:4,base:15,top:5,lean:0,c:[138,195,102]},{x:6,base:15,top:9,lean:1,c:[84,145,86]},{x:9,base:15,top:7,lean:0,c:[116,179,95]},{x:11,base:15,top:4,lean:1,c:[153,207,111]},{x:13,base:15,top:10,lean:0,c:[91,155,90]}])for(let r=n.base;r>=n.top;r--){let i=(n.base-r)/Math.max(1,n.base-n.top),a=n.x+Math.round(n.lean*i*i);e(a,r,O(n.c,t,5)),r<n.top+4&&(n.base-r)%2==0&&e(a+1,r,[73,131,82])}e(11,4,[237,208,119]),e(12,5,[174,129,81])}function ie(e,t){for(let t=7;t<16;t++)e(7,t,t%3==0?[77,145,91]:[95,168,98]),t>10&&t%2==0&&e(8,t,[67,130,85]);for(let[t,n,r]of[[6,11,[119,188,105]],[5,11,[137,200,112]],[4,10,[95,165,99]],[3,9,[126,192,109]],[9,10,[123,190,104]],[10,9,[145,207,117]],[11,8,[100,170,102]],[9,9,[80,149,91]]])e(t,n,r);for(let n=0;n<=8;n++)for(let r=3;r<=11;r++){let i=r-7,a=n-4,o=Math.hypot(i,a);if(o>3.55)continue;let s=null;s=o<1.05?i<0||a<0?[255,236,160]:[246,186,102]:o<2.2?(i+a)%2==0?[226,247,235]:[185,232,233]:i>1&&a>0?[133,207,221]:[217,247,243],(i===-3||i===3)&&a>-1&&a<2&&(s=[244,225,168]),e(r,n,O(s,t,3))}for(let[t,n]of[[7,1],[11,4],[7,7],[3,4]])e(t,n,[235,253,247]);e(7,4,[255,248,211]),e(8,4,[255,228,148]),e(7,5,[244,189,101]),e(8,5,[255,224,144])}function ae(e,t){let n=[[24,27,60],[30,35,76],[20,22,50],[38,43,94]];for(let r=0;r<E;r++)for(let i=0;i<E;i++){let a=D(t,n);i===0||r===0||i===15||r===15?a=[15,17,39]:(i===1||i===14)&&r>1&&r<14?a=[46,53,112]:i>2&&i<13&&r>2&&r<13&&(i+r)%5==0&&(a=[47,55,119]),e(i,r,O(a,t,6))}for(let[n,r]of[[2,2],[3,2],[2,3],[13,2],[12,2],[13,3],[2,13],[3,13],[2,12],[13,13],[12,13],[13,12]])e(n,r,t()>.4?[243,213,142]:[126,235,223]);for(let[t,n,r]of[[7,6,[123,238,229]],[8,6,[123,238,229]],[6,7,[244,218,156]],[7,7,[255,248,213]],[8,7,[255,245,203]],[9,7,[244,218,156]],[7,8,[255,240,185]],[8,8,[250,226,155]],[7,9,[123,238,229]],[8,9,[123,238,229]],[5,8,[74,177,196]],[10,7,[74,177,196]],[8,4,[74,177,196]],[7,11,[74,177,196]]])e(t,n,r)}function F(e,t){for(let n=0;n<E;n++)for(let r=0;r<E;r++){let i=Math.hypot(r-7.5,n-7.5),a;a=i<2.1?[255,250,224]:i<3.6?t()>.35?[252,221,143]:[255,240,190]:i<5?t()>.45?[132,238,229]:[90,193,218]:i<6.5?t()>.4?[162,115,241]:[112,79,191]:t()>.45?[48,35,97]:[35,26,75],e(r,n,O(a,t,5))}for(let[t,n]of[[7,1],[8,1],[7,2],[8,2],[7,13],[8,13],[7,14],[8,14],[1,7],[1,8],[2,7],[2,8],[13,7],[13,8],[14,7],[14,8]])e(t,n,[255,247,211]);e(7,7,[255,255,246]),e(8,8,[255,248,217])}function I(e,t){for(let n=0;n<E;n++)for(let r=0;r<E;r++){let i=r-7.5,a=n-7.5,o=Math.hypot(i,a),s=Math.atan2(a,i),c=(Math.sin(s*3+o*.72)+1)/2,l=(Math.sin(s*2-o*1.1+1.8)+1)/2,u;u=o<2?[214,255,250]:o<3.2?c>.5?[122,241,234]:[255,205,237]:o<5.4?c>.55?[78,185,226]:l>.45?[143,97,236]:[56,62,155]:l>.55?[107,70,199]:[39,38,103],e(r,n,O(u,t,8))}for(let[n,r]of[[2,2],[13,3],[11,11],[4,13],[8,4],[5,7],[12,8],[7,12],[10,14],[1,8],[14,6]])t()>.15&&e(n,r,t()>.5?[255,252,232]:[191,255,247]);for(let n=2;n<14;n++)t()>.5&&e(n,0,[150,239,244]),t()>.5&&e(n,15,[190,152,255]),t()>.5&&e(0,n,[190,152,255]),t()>.5&&e(15,n,[150,239,244])}function oe(e,t){for(let n=0;n<E;n++){let r=Math.floor(n/4);for(let i=0;i<E;i++){let a=r%2==0?0:4,o=n%4==0||(i+a)%8==0,s;s=o?[94,82,133]:n%4==1?[198,181,229]:[170,151,205],e(i,n,O(s,t,9))}}for(let[t,n]of[[3,2],[10,5],[6,9],[13,11],[8,13],[1,6],[14,2]])e(t,n,[243,228,255]);for(let[t,n]of[[5,2],[11,6],[4,11],[12,14]])e(t,n,[125,226,220])}function se(e,t){for(let n=0;n<E;n++)for(let r=0;r<E;r++){if(r<=1||r>=14||n<=1||n>=14){e(r,n,O(t()>.5?[122,65,84]:[151,85,92],t,8));continue}let i=Math.hypot(r-7.5,n-7.5),a;a=i<2.2?[255,247,210]:i<4.3?t()>.4?[255,215,164]:[255,232,188]:t()>.48?[247,168,177]:[218,123,152],e(r,n,O(a,t,9))}for(let[t,n]of[[3,3],[12,3],[3,12],[12,12]])e(t,n,[255,235,172]);e(7,6,[255,255,236]),e(8,7,[255,255,236]),e(7,8,[255,246,208]),e(8,8,[255,246,208])}function ce(e,t){for(let n=0;n<E;n++)for(let r=0;r<E;r++){let i=Math.sin((r+1.5)*1.15+Math.sin((n+.7)*.82)*1.4),a;a=i>.55?[148,193,100]:i>-.1?[117,170,87]:i>-.65?[88,143,77]:[63,118,72],e(r,n,O(a,t,9))}for(let[t,n]of[[2,1],[3,2],[5,4],[6,4],[9,2],[10,2],[13,5],[8,8],[7,9],[2,10],[3,11],[11,12],[12,13],[5,14],[13,1]])e(t,n,[202,226,134]);for(let[t,n]of[[4,4],[5,4],[12,10],[13,10],[8,14]])e(t,n,[245,211,112]);for(let[t,n]of[[0,5],[15,9],[5,0],[10,15]])e(t,n,[78,135,82])}function le(e,t){let n=b(20903+e*7919);switch(e){case T.GRASS_TOP:{let e=[[120,167,83],[128,177,89],[111,158,78],[138,187,94],[103,149,76]];for(let r=0;r<E;r++)for(let i=0;i<E;i++){let a=O(D(n,e),n,6);n()<.08&&(a=[163,199,106]),n()<.05&&(a=[86,134,73]),t(i,r,a)}for(let[e,n]of[[2,3],[9,6],[13,11],[5,12],[11,2]])t(e,n,[212,211,127]);for(let[e,n]of[[3,3],[10,6],[14,11],[6,12]])t(e,n,[105,175,144]);break}case T.GRASS_SIDE:j(t,n);for(let e=0;e<E;e++){let r=3+Math.floor(x(e,77,20903)*3);for(let i=0;i<r;i++){let r=O(D(n,[[128,177,89],[111,158,78],[138,187,94]]),n,5);i===0&&(r=[149,194,101]),t(e,i,r)}n()>.55&&t(e,r,[100,150,78])}break;case T.DIRT:j(t,n);break;case T.STONE:M(t,n);break;case T.SAND:A(t,n,[[221,199,143],[228,209,158],[212,188,132],[231,216,170]],5);for(let e=0;e<9;e++)t(1+Math.floor(n()*14),1+Math.floor(n()*14),n()>.5?[194,169,116]:[244,229,184]);for(let[e,n]of[[4,4],[11,10]])t(e,n,[178,215,207]);break;case T.WATER:for(let e=0;e<E;e++)for(let r=0;r<E;r++){let i=Math.sin((r+e*.55)*.8)*.5+.5,a=_(e/15*.55+i*.35,0,1),o=[Math.round(v(43,70,a)),Math.round(v(126,160,a)),Math.round(v(177,194,a))];t(r,e,O(o,n,4))}for(let[e,n,r]of[[2,3,3],[9,2,2],[6,7,4],[12,8,2],[1,11,2],[9,13,3]])for(let i=0;i<r;i++)t(e+i,n,[117,200,219]);for(let[e,n]of[[3,4],[9,8],[13,14],[6,14]])t(e,n,[181,231,230]);break;case T.LOG_SIDE:for(let e=0;e<E;e++)for(let r=0;r<E;r++){let i=Math.sin(r*1.31+Math.sin(e*.33+r*.2)*1.2);t(r,e,O(i>.48?[124,89,59]:i>-.1?[102,72,48]:[78,55,39],n,8))}for(let[e,n,r]of[[2,1,4],[1,8,3],[13,2,5],[12,10,4],[6,3,2],[9,12,3]])for(let i=0;i<r;i++)t(e,n+i,[66,48,35]);for(let[e,n]of[[7,7],[8,7],[7,8],[8,8],[6,8],[9,8],[7,6],[8,9]])t(e,n,[58,43,33]);t(7,7,[135,100,66]),t(13,5,[87,134,84]),t(14,6,[108,153,88]);break;case T.LOG_TOP:for(let e=0;e<E;e++)for(let r=0;r<E;r++){let i=r-7.5,a=e-7.5,o=Math.max(Math.abs(i),Math.abs(a)),s;if(o>6.5)s=O(r===0||e===0?[117,83,55]:[86,61,42],n,8);else{let e=Math.hypot(i,a)+Math.sin(Math.atan2(a,i)*5)*.35;s=O(Math.floor(e*1.18)%2==0?[191,157,105]:[164,128,83],n,7)}t(r,e,s)}for(let[e,n]of[[7,7],[8,7],[7,8],[8,8]])t(e,n,[101,74,51]);t(3,3,[225,197,142]);break;case T.LEAVES:ce(t,n);break;case T.PLANKS:for(let e=0;e<E;e++){let r=Math.floor(e/4),i=r%2==0?5:11;for(let a=0;a<E;a++){let o;o=e%4==0?[127,96,62]:e%4==1?[206,170,113]:[189,151,99],a===i&&(o=[133,101,66]),e%4==2&&n()>.64&&(o=[165,128,83]),e%4==1&&a%5===r&&n()>.35&&(o=[223,192,134]),t(a,e,O(o,n,4))}}for(let[e,n]of[[2,2],[9,2],[3,6],[14,6],[8,10],[1,10],[4,14],[11,14]])t(e,n,[160,125,82]);break;case T.GLASS:for(let e=0;e<E;e++)for(let r=0;r<E;r++)r===0||r===15||e===0||e===15?t(r,e,O([188,230,234],n,6),255):t(r,e,[150,215,222],0);for(let[e,n]of[[2,2],[13,2],[2,13],[13,13]])t(e,n,[231,252,247],255);for(let[e,n]of[[4,10],[5,9],[6,8],[10,5],[11,4],[12,3],[8,7]])t(e,n,[219,246,246],255);break;case T.STAR_ORE:N(t,n);break;case T.LANTERN:P(t,n);break;case T.BRICK:ee(t,n);break;case T.SPROUT:re(t,n);break;case T.STARFLOWER:ie(t,n);break;case T.BEACON:te(t,n);break;case T.CRYSTAL:ne(t,n);break;case T.RIFT_FRAME:ae(t,n);break;case T.RIFT_CORE:F(t,n);break;case T.RIFT_PORTAL:I(t,n);break;case T.MOONBRICK:oe(t,n);break;case T.CLOUDLAMP:se(t,n)}}function ue(){let e=document.createElement(`canvas`);e.width=128,e.height=64;let t=e.getContext(`2d`);t.clearRect(0,0,e.width,e.height);for(let e=0;e<=T.CLOUDLAMP;e++){let{buf:n,set:r}=k();le(e,r);let i=new ImageData(n,E,E);t.putImageData(i,e%8*E,Math.floor(e/8)*E)}return e}function de(e,t){let n=document.createElement(`canvas`);n.width=16,n.height=16;let r=n.getContext(`2d`);r.imageSmoothingEnabled=!1;let{sx:i,sy:a,sw:o,sh:s}={sx:t%8*16,sy:Math.floor(t/8)*16,sw:16,sh:16};return r.drawImage(e,i,a,o,s,0,0,16,16),n}function fe(e,t,n){e.save(),e.setTransform(1,0,0,1,0,0),e.beginPath(),e.moveTo(t[0][0],t[0][1]);for(let n=1;n<t.length;n++)e.lineTo(t[n][0],t[n][1]);e.closePath(),e.fillStyle=n,e.fill(),e.restore()}function pe(e,t,n,r,i,a){let o=de(e.canvas.__atlas,t);e.save(),e.imageSmoothingEnabled=!1,e.setTransform(r[0]/16,r[1]/16,i[0]/16,i[1]/16,n[0],n[1]),e.drawImage(o,0,0),e.restore(),a&&fe(e,[n,[n[0]+r[0],n[1]+r[1]],[n[0]+r[0]+i[0],n[1]+r[1]+i[1]],[n[0]+i[0],n[1]+i[1]]],a)}function me(e){let t=document.createElement(`canvas`);t.width=64,t.height=64;let n=t.getContext(`2d`);n.imageSmoothingEnabled=!1;let r=(e,t,r,i,a)=>{n.fillStyle=a,n.fillRect(e,t,r,i)};r(28,10,8,44,`#65cfd3`),r(10,28,44,8,`#65cfd3`),r(22,16,20,32,`#8be3df`),r(16,22,32,20,`#8be3df`),r(26,18,12,28,`#d9fbf1`),r(18,26,28,12,`#d9fbf1`),r(28,26,8,12,`#ffffff`),r(22,22,8,8,`#ffe5a4`),r(36,36,8,8,`#ffcf78`),r(14,14,4,4,`#fff2be`),r(46,16,4,4,`#a9f4e7`),r(42,46,6,6,`#5bbcd0`),r(12,42,4,4,`#7cd9d8`),e.drawImage(t,0,0)}function he(e){let t=document.createElement(`canvas`);t.width=64,t.height=64;let n=t.getContext(`2d`);n.imageSmoothingEnabled=!1;let r=(e,t,r,i,a)=>{n.fillStyle=a,n.fillRect(e,t,r,i)};r(22,14,20,42,`#a9313e`),r(16,20,32,30,`#d94a4c`),r(12,26,40,18,`#db5350`),r(20,46,24,8,`#b33842`),r(22,20,16,16,`#f37162`),r(20,22,8,8,`#ffb392`),r(16,28,6,10,`#f07a69`),r(30,14,6,6,`#7a4b32`),r(34,8,12,8,`#6fb26a`),r(40,4,8,8,`#97d08a`),r(34,12,8,4,`#4e8e58`),r(38,40,6,8,`#8d2d3b`),e.drawImage(t,0,0)}function ge(e,t,n,r=64){let i=document.createElement(`canvas`);i.width=r,i.height=r,i.__atlas=t;let a=i.getContext(`2d`);if(a.imageSmoothingEnabled=!1,a.scale(r/64,r/64),e===`stardust`)return me(a),i.toDataURL(`image/png`);if(e===`apple`)return he(a),i.toDataURL(`image/png`);if(!n)return i.toDataURL(`image/png`);if(n.cross)return a.drawImage(de(t,n.tiles.side),4,4,56,56),i.toDataURL(`image/png`);let o=n.tiles;return pe(a,o.top,[32,4],[26,15],[-26,15],null),pe(a,o.side,[6,19],[26,15],[0,13],`rgba(12, 19, 44, 0.16)`),pe(a,o.side,[32,34],[26,-15],[0,13],`rgba(12, 19, 44, 0.34)`),a.strokeStyle=`rgba(7, 13, 28, 0.28)`,a.lineWidth=1,a.beginPath(),a.moveTo(6,32.5),a.lineTo(32,47.5),a.lineTo(58,32.5),a.stroke(),i.toDataURL(`image/png`)}function _e(e=64,t=`rgba(255,255,255,1)`,n=`rgba(255,231,166,.75)`,r=`rgba(255,210,120,0)`){let i=document.createElement(`canvas`);i.width=e,i.height=e;let a=i.getContext(`2d`),o=a.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return o.addColorStop(0,t),o.addColorStop(.28,n),o.addColorStop(1,r),a.fillStyle=o,a.fillRect(0,0,e,e),i}function et(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);t.clearRect(0,0,64,64);let n=b(49421),r=[];for(let e=0;e<24;e++)r.push({x:Math.floor(n()*64),y:Math.floor(n()*64),w:8+Math.floor(n()*15),h:3+Math.floor(n()*5),a:.35+n()*.4});for(let e of r){t.fillStyle=`rgba(255,255,255,${e.a.toFixed(2)})`;for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++){let i=e.x+r*64,a=e.y+n*64;i+e.w<0||i>64||a+e.h<0||a>64||(t.fillRect(i,a,e.w,e.h),e.w>12&&t.fillRect(i+3,a-2,e.w-6,2))}}return e}var tt=1/0;function nt(e){return{top:e,bottom:e,side:e}}var L=[];L[l.AIR]={id:l.AIR,name:`空气`,solid:!1,opaque:!1,cross:!1,liquid:!1,targetable:!1,replaceable:!0,hardness:0,glow:0,cullSame:!1,tint:null},L[l.GRASS]={id:l.GRASS,name:`草方块`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.55,glow:0,cullSame:!1,tint:`grass`,tiles:{top:T.GRASS_TOP,bottom:T.DIRT,side:T.GRASS_SIDE}},L[l.DIRT]={id:l.DIRT,name:`泥土`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.5,glow:0,cullSame:!1,tint:null,tiles:nt(T.DIRT)},L[l.STONE]={id:l.STONE,name:`石块`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:1.35,glow:0,cullSame:!1,tint:null,tiles:nt(T.STONE)},L[l.SAND]={id:l.SAND,name:`沙块`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.45,glow:0,cullSame:!1,tint:`sand`,tiles:nt(T.SAND)},L[l.WATER]={id:l.WATER,name:`水`,solid:!1,opaque:!1,cross:!1,liquid:!0,targetable:!1,replaceable:!0,hardness:tt,glow:0,cullSame:!0,tint:null,tiles:nt(T.WATER)},L[l.LOG]={id:l.LOG,name:`原木`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:1.05,glow:0,cullSame:!1,tint:null,tiles:{top:T.LOG_TOP,bottom:T.LOG_TOP,side:T.LOG_SIDE}},L[l.LEAVES]={id:l.LEAVES,name:`树叶`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.32,glow:0,cullSame:!1,tint:`leaves`,tiles:nt(T.LEAVES)},L[l.PLANKS]={id:l.PLANKS,name:`木板`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.85,glow:0,cullSame:!1,tint:null,tiles:nt(T.PLANKS)},L[l.GLASS]={id:l.GLASS,name:`星璃`,solid:!0,opaque:!1,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.35,glow:0,cullSame:!0,tint:null,tiles:nt(T.GLASS)},L[l.STAR_ORE]={id:l.STAR_ORE,name:`星辉矿`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:1.75,glow:.12,cullSame:!1,tint:null,tiles:nt(T.STAR_ORE)},L[l.LANTERN]={id:l.LANTERN,name:`星灯`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.75,glow:1,cullSame:!1,tint:null,tiles:nt(T.LANTERN)},L[l.BRICK]={id:l.BRICK,name:`星纹砖`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:1.55,glow:0,cullSame:!1,tint:null,tiles:nt(T.BRICK)},L[l.SPROUT]={id:l.SPROUT,name:`星芽草`,solid:!1,opaque:!1,cross:!0,liquid:!1,targetable:!0,replaceable:!0,hardness:.06,glow:.12,cullSame:!1,tint:null,tiles:{top:T.SPROUT,bottom:T.SPROUT,side:T.SPROUT}},L[l.STARFLOWER]={id:l.STARFLOWER,name:`星光花`,solid:!1,opaque:!1,cross:!0,liquid:!1,targetable:!0,replaceable:!1,hardness:.12,glow:.62,cullSame:!1,tint:null,tiles:{top:T.STARFLOWER,bottom:T.STARFLOWER,side:T.STARFLOWER}},L[l.BEACON]={id:l.BEACON,name:`星门信标`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:tt,glow:.5,cullSame:!1,tint:null,unbreakable:!0,tiles:nt(T.BEACON)},L[l.CRYSTAL]={id:l.CRYSTAL,name:`星辉水晶`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:2.4,glow:.85,cullSame:!1,tint:null,tiles:nt(T.CRYSTAL)},L[l.RIFT_FRAME]={id:l.RIFT_FRAME,name:`星界框石`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:1.55,glow:.12,cullSame:!1,tint:null,tiles:nt(T.RIFT_FRAME)},L[l.RIFT_CORE]={id:l.RIFT_CORE,name:`星界核心`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.85,glow:.95,cullSame:!1,tint:null,tiles:nt(T.RIFT_CORE)},L[l.RIFT_PORTAL]={id:l.RIFT_PORTAL,name:`星界幕`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.28,glow:1,cullSame:!1,tint:null,portal:!0,tiles:nt(T.RIFT_PORTAL)},L[l.MOONBRICK]={id:l.MOONBRICK,name:`月辉砖`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:1.15,glow:.18,cullSame:!1,tint:null,tiles:nt(T.MOONBRICK)},L[l.CLOUDLAMP]={id:l.CLOUDLAMP,name:`云珀灯`,solid:!0,opaque:!0,cross:!1,liquid:!1,targetable:!0,replaceable:!1,hardness:.62,glow:.82,cullSame:!1,tint:null,tiles:nt(T.CLOUDLAMP)};function R(e){return L[e]||L[l.AIR]}function rt(e){return R(e).name}function it(e){return h[e]||null}function at(e){return R(e).replaceable}function z(e){return R(e).solid}function ot(e){return R(e).opaque}var B={};for(let[e,t]of Object.entries(u))L[t]&&(B[e]=L[t]);var V=0x57a1d15e,st={grass:[[1,1,.92],[1.33,1.13,.66],[.78,1.02,.97],[1.45,.64,1.9],[.4,1.15,1.48],[1.6,.58,1.52]],leaves:[[1,1,.95],[1.42,1.11,.63],[.72,.98,1.03],[1.15,.55,2.05],[.38,1.12,1.38],[1.62,.48,1.62]],sand:[[1,1,1],[1,1,1],[1,1,1],[1.12,.91,1.28],[1.04,1.1,1.1],[1.12,.97,1.08]]},ct=class e{constructor(e=V){this.size=192,this.height=64,this.seaLevel=13,this.realm=`isle`,this.base=new Uint8Array(2359296),this.blocks=new Uint8Array(2359296),this.heights=new Int16Array(36864),this.biomeMap=new Uint8Array(36864),this.mods=new Map,this.lanterns=new Map,this.beacons=[],this.zones=[],this.mines=[],this.gate=null,this.protected=new Uint8Array(36864),this.spawn={x:0,y:0,z:0,yaw:0},this.reseed(e)}reseed(e=V,t=`isle`){let n=Number(e);this.seed=Number.isFinite(n)?n>>>0:0x57a1d15e,this.realm=s[t]?t:`isle`;let r=s[this.realm];this.seaLevel=r.seaLevel;let i=this.seed^r.salt|0;this.nLow=new C((i^439041101)>>>0),this.nMid=new C((i^5370206)>>>0),this.nHigh=new C((i^7454942)>>>0),this.nBiome=new C((i^45326)>>>0),this.nForest=new C((i^986711)>>>0),this.nCaveA=new w((i^829409)>>>0),this.nCaveB=new w((i^829410)>>>0),this.nCaveC=new w((i^829411)>>>0),this.generate()}index(e,t,n){return(t*192+n)*192+e}inBounds(e,t,n){return e>=0&&e<192&&t>=0&&t<64&&n>=0&&n<192}getBlock(e,t,n){return e|=0,t|=0,n|=0,t<0?l.STONE:e<0||e>=192||n<0||n>=192||t>=64?l.AIR:this.blocks[(t*192+n)*192+e]}getBaseBlock(e,t,n){return e<0||e>=192||n<0||n>=192||t<0||t>=64?l.AIR:this.base[(t*192+n)*192+e]}biomeAt(e,t){return e|=0,t|=0,e<0||e>=192||t<0||t>=192?0:this.biomeMap[t*192+e]}getTint(e,t,n){let r=st[n];return r?r[this.biomeAt(e,t)]||r[0]:[1,1,1]}isUndergroundAt(e,t,n){let r=Math.floor(e),i=Math.floor(n);return r<0||r>=192||i<0||i>=192?!1:t<this.heights[i*192+r]-2.4}rawHeight(e,t){let n=95.5,r=e-n,i=t-n,a=Math.sqrt(r*r+i*i)/96,o=this.nLow.fbm(e*.012+11.2,t*.012-7.8,4),s=this.nMid.fbm(e*.024-31.2,t*.024+17.8,3),c=1-Math.min(1,Math.abs(s)*2.25),l=this.nHigh.fbm(e*.06,t*.06,2);if(this.realm===`moon`){let n=this.nBiome.noise(e*.042+7.3,t*.042-2.8),r=y(.22,.58,n),i=y(.06,.22,n)*(1-y(.22,.46,n)),s=y(.68,.98,a)*11;return _(17.5+o*9.5+c*c*10.5+l*2.4+i*4.2-r*8.5+s,10,54)}if(this.realm===`cloud`){let n=1-y(.68+this.nBiome.fbm(e*.035+21,t*.035-14,3)*.14,1.03,a),r=5.2+o*17+c*c*15+l*3;return _(this.seaLevel-3.8+n*r,3,53)}let u=1-y(.72,1.03,a);return _(this.seaLevel-4.8+u*(7.6+o*18+c*c*17+l*3.2),3,53)}_avgRaw(e,t,n){let r=0,i=0;for(let a=-n;a<=n;a++)for(let o=-n;o<=n;o++)r+=this.rawHeight(e+o,t+a),i++;return r/i}_pickBeaconSite(e,t,n){let r=null;for(let i=0;i<=20&&!r;i+=2)for(let a=-i;a<=i;a+=2)for(let o=-i;o<=i;o+=2){if(Math.max(Math.abs(o),Math.abs(a))!==i)continue;let s=Math.round(e+o),c=Math.round(t+a);if(s<12||s>=180||c<12||c>=180||n.some(e=>Math.hypot(e.x-s,e.z-c)<27))continue;let l=this.rawHeight(s,c);if(l<this.seaLevel+4.2)continue;let u=this._avgRaw(s,c,2);if(u<this.seaLevel+3.2)continue;let d=l*.9-Math.abs(l-u)*1.35-Math.hypot(o,a)*.1+(u-this.seaLevel)*.25;(!r||d>r.score)&&(r={x:s,z:c,score:d})}if(!r)for(let i=0;i<=24&&!r;i+=3)for(let a=-i;a<=i&&!r;a+=3)for(let o=-i;o<=i&&!r;o+=3){let i=_(Math.round(e+o),10,181),s=_(Math.round(t+a),10,181);if(n.some(e=>Math.hypot(e.x-i,e.z-s)<24))continue;let c=this.rawHeight(i,s);c>=this.seaLevel+2.5&&(r={x:i,z:s,score:c})}return r||{x:_(Math.round(e),10,181),z:_(Math.round(t),10,181)}}_pickSpawnSite(e){let t=95.5,n=null;for(let r=60;r<=132;r+=3)for(let i=60;i<=132;i+=3){if(e.some(e=>Math.hypot(e.x-i,e.z-r)<24))continue;let a=this.rawHeight(i,r);if(a<this.seaLevel+5.5)continue;let o=this._avgRaw(i,r,2),s=a*.95+(a-o)*.9-Math.abs(a-o)*.35-Math.hypot(i-t,r-t)*.045+(o-this.seaLevel)*.1;(!n||s>n.score)&&(n={x:i,z:r,h:a,avg:o,score:s})}return n||(n={x:96,z:96,h:this.rawHeight(96,96),avg:0,score:0}),n}generate(){let e=this.base;e.fill(0),this.heights.fill(0),this.biomeMap.fill(0),this.protected.fill(0),this.beacons=[],this.zones=[],this.mines=[],this.mods.clear(),this.lanterns.clear();let t=95.5,n=[{sx:1,sz:-1},{sx:1,sz:1},{sx:-1,sz:1},{sx:-1,sz:-1}],r=[];for(let e=0;e<4;e++){let i=g[e],a=Math.round(t+n[e].sx*192*.245+(x(e,301,this.seed)-.5)*16),o=Math.round(t+n[e].sz*192*.225+(x(e,311,this.seed)-.5)*16),s=this._pickBeaconSite(a,o,r);r.push(s);let c=this._avgRaw(s.x,s.z,4),l=_(Math.round(c),this.seaLevel+3,47),u={id:i.id,index:e,name:i.name,hint:i.hint,color:i.color,x:s.x,z:s.z,baseY:l,awake:!1};this.beacons.push(u),this.zones.push({kind:`beacon`,x:s.x,z:s.z,half:5,baseY:l,beacon:u})}let i=this._pickSpawnSite(this.beacons),a=i.x,o=i.z,s=_(Math.round(i.h*.62+i.avg*.38),this.seaLevel+3,46);this.zones.push({kind:`spawn`,x:a,z:o,half:3,baseY:s});let c=Math.atan2(-(t-a),-(t-o));this.spawn={x:a+.5,y:s+1.001,z:o+.5,yaw:Number.isFinite(c)?c:0};let u=(e,t)=>(e-a)*(e-a)+(t-o)*(t-o)<=132.25,d=-Math.sin(this.spawn.yaw),f=-Math.cos(this.spawn.yaw),p=null,m=-1/0,h=Math.round(a+d*8),v=Math.round(o+f*8);for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){let n=_(h+t,14,177),r=_(v+e,14,177);if(this.zones.some(e=>Math.abs(e.x-n)<=e.half+3&&Math.abs(e.z-r)<=e.half+3))continue;let i=n-(a+.5),c=r-o,l=Math.hypot(i,c);if(l<6||l>10)continue;let u=(i*d+c*f)/l*5-Math.abs(l-8)*.12-Math.hypot(t,e)*.02;u>m&&(m=u,p={x:n,z:r,baseY:s})}p||(p={x:_(Math.round(a+d*8),14,177),z:_(Math.round(o+f*8),14,177),baseY:s}),this.gate=p,this.zones.push({kind:`gate`,x:p.x,z:p.z,half:3,baseY:p.baseY});let y=(e,t)=>{for(let n of this.zones)if(Math.abs(e-n.x)<=n.half&&Math.abs(t-n.z)<=n.half)return n;return null};for(let e of this.zones){let t=e.half+2;for(let n=-t;n<=t;n++)for(let r=-t;r<=t;r++){let t=e.x+r,i=e.z+n;t>=0&&t<192&&i>=0&&i<192&&(this.protected[i*192+t]=1)}}let b=(e,t)=>e<0||e>=192||t<0||t>=192||this.protected[t*192+e]===1;for(let t=0;t<192;t++)for(let n=0;n<192;n++){let r=y(n,t),i=this.rawHeight(n,t),a=r?r.baseY:_(Math.round(i),3,53);this.heights[t*192+n]=a;let o=this.nBiome.fbm(n*.011+40,t*.011-60,3),s;s=this.realm===`moon`?3:this.realm===`cloud`?o>.015?4:5:o>.065?1:o<-.06?2:0,this.biomeMap[t*192+n]=s;let c=this.realm===`moon`?a<35&&this.nHigh.fbm(n*.036+71,t*.036-19,2)>.075:a<=this.seaLevel+1;for(let r=0;r<=a;r++){let i;i=r===a?c?l.SAND:l.GRASS:r>=a-(c?2:3)?c?l.SAND:l.DIRT:l.STONE,e[(r*192+t)*192+n]=i}if(a<this.seaLevel)for(let r=a+1;r<=this.seaLevel;r++)e[(r*192+t)*192+n]=l.WATER}let C=(t,n,r,i)=>{t<0||t>=192||n<0||n>=64||r<0||r>=192||(e[(n*192+r)*192+t]=i)},w=(t,n,r)=>t<0||t>=192||n<0||n>=64||r<0||r>=192?l.AIR:e[(n*192+r)*192+t];for(let t=0;t<192;t++)for(let n=0;n<192;n++){let r=this.heights[t*192+n];for(let i=2;i<=r-4;i++){let r=(i*192+t)*192+n;e[r]===l.STONE&&S(n,i,t,this.seed^22287)>.9775&&(e[r]=l.STAR_ORE)}}for(let t=3;t<189;t++)for(let n=3;n<189;n++){if(b(n,t))continue;let r=this.heights[t*192+n];if(r<=this.seaLevel+3)continue;let i=(r*192+t)*192+n;if(e[i]===l.GRASS&&x(n,t,(this.seed^1028)>>>0)>.9972){if(e[i]=l.STAR_ORE,x(n+1,t,(this.seed^1029)>>>0)>.35&&n+1<189){let i=(r*192+t)*192+(n+1);e[i]===l.GRASS&&(e[i]=l.STAR_ORE)}r-1>0&&(e[((r-1)*192+t)*192+n]=l.STAR_ORE)}}for(let e of this.beacons){let t=e.baseY;for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=e.x+r,a=e.z+n;for(let e=t+1;e<=Math.min(63,t+15);e++)C(i,e,a,l.AIR);C(i,t,a,Math.abs(r)===4&&Math.abs(n)===4?l.STONE:l.BRICK)}for(let n of[-3,3])for(let r of[-3,3])C(e.x+n,t+1,e.z+r,l.BRICK),C(e.x+n,t+2,e.z+r,l.BRICK),C(e.x+n,t+3,e.z+r,l.CRYSTAL);C(e.x,t+1,e.z,l.BEACON)}for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++){let n=a+t,r=o+e;for(let e=s+1;e<=s+6;e++)C(n,e,r,l.AIR);C(n,s,r,Math.abs(t)===2&&Math.abs(e)===2?l.GRASS:Math.abs(t)<=1&&Math.abs(e)<=1||t===0||e===0?l.BRICK:l.GRASS)}if(this.gate){let e=this.gate;for(let t=-3;t<=3;t++)for(let n=-3;n<=3;n++){let r=e.x+n,i=e.z+t;for(let t=e.baseY+1;t<=e.baseY+9;t++)C(r,t,i,l.AIR);let a=Math.abs(n)===3||Math.abs(t)===3;C(r,e.baseY,i,a?l.RIFT_FRAME:l.BRICK)}let t=this.realm===`moon`?l.MOONBRICK:this.realm===`cloud`?l.CLOUDLAMP:l.BRICK;for(let[n,r]of[[-2,-2],[1,-2],[-2,2],[1,2]])C(e.x+n,e.baseY+1,e.z+r,t);let n=e.baseY+1;for(let t=-2;t<=1;t++)C(e.x+t,n,e.z,l.RIFT_FRAME),C(e.x+t,n+4,e.z,l.RIFT_FRAME);for(let t=1;t<=3;t++)C(e.x-2,n+t,e.z,l.RIFT_FRAME),C(e.x+1,n+t,e.z,l.RIFT_FRAME);for(let t=-1;t<=0;t++)for(let r=1;r<=3;r++)C(e.x+t,n+r,e.z,l.RIFT_PORTAL);C(e.x-2,n+5,e.z,l.CRYSTAL),C(e.x+1,n+5,e.z,l.CRYSTAL)}let T=(t,n,r,i,a=!0)=>{let o=Math.ceil(i),s=i*i;for(let i=-o;i<=o;i++){let c=n+i;if(!(c<3||c>=63))for(let n=-o;n<=o;n++)for(let u=-o;u<=o;u++){if(u*u+i*i*1.18+n*n>s)continue;let o=t+u,d=r+n;if(o<2||o>=190||d<2||d>=190||a&&this.protected[d*192+o])continue;let f=(c*192+d)*192+o,p=e[f];p!==l.AIR&&p!==l.WATER&&(e[f]=l.AIR)}}};for(let t=2;t<190;t++)for(let n=2;n<190;n++){if(this.protected[t*192+n])continue;let r=this.heights[t*192+n];for(let i=4;i<=r-4;i++){let a=(i*192+t)*192+n,o=e[a];if(o!==l.STONE&&o!==l.STAR_ORE)continue;let s=this.nCaveA.noise(n*.052,i*.085,t*.052),c=this.nCaveB.noise(n*.052+19.7,i*.085-7.1,t*.052+43.3),u=s*s+c*c<.0082;!u&&i<=r-9&&(u=this.nCaveC.noise(n*.026+5.3,i*.052-2.7,t*.026-9.1)>.305),u&&(e[a]=l.AIR)}}let E=[];for(let n=0;n<1500&&this.mines.length<10;n++){let r=x(n,11,(this.seed^19737)>>>0),i=x(n,23,(this.seed^19737)>>>0),a=x(n,37,(this.seed^19737)>>>0),o=r*Math.PI*2,s=192*(.2+i*.22),c=Math.round(t+Math.cos(o)*s),d=Math.round(t+Math.sin(o)*s);if(c<14||c>=178||d<14||d>=178||b(c,d)||u(c,d))continue;let f=this.heights[d*192+c];if(f<this.seaLevel+5.5||f>49)continue;let p=w(c,f,d);if(p!==l.GRASS&&p!==l.DIRT&&p!==l.STAR_ORE&&p!==l.SAND||this.mines.some(e=>Math.hypot(e.x-c,e.z-d)<22))continue;let m=t-c,h=t-d,g=Math.hypot(m,h);if(g<6)continue;m/=g,h/=g;let v=(a-.5)*1.15,y=Math.cos(v),S=Math.sin(v),D=m*y-h*S,O=m*S+h*y;m=D,h=O;let k=-h,A=m,j=(x(n,51,this.seed)-.5)*11,M=x(n,67,this.seed)*Math.PI*2,N=.82,P=.42,ee=34+Math.floor(a*13);if((ee=Math.min(ee,Math.floor((f-8.5)/P)))<22)continue;let te=!0;for(let e=2;e<=ee;e+=2){let t=e*N,n=Math.sin(e*.21+M)*j,r=Math.round(c+m*t+k*n),i=Math.round(d+h*t+A*n);if(r<10||r>=182||i<10||i>=182||this.heights[i*192+r]<this.seaLevel+4||b(r,i)){te=!1;break}}if(!te)continue;let ne={x:c,z:d,y:f+1,endX:0,endY:0,endZ:0,name:`星辉矿洞 ${this.mines.length+1}`},re=[],ie=c,ae=f,F=d;for(let e=0;e<=ee;e++){let t=e*N,r=Math.sin(e*.21+M)*j,i=c+m*t+k*r,a=d+h*t+A*r,o=f+.35-e*P+Math.sin(e*.17)*.25,s=1.65+.45*x(n*17+e,3,this.seed);T(Math.round(i),Math.round(o),Math.round(a),s),re.push({x:i,y:o,z:a,k:e}),ie=i,ae=o,F=a}let I=Math.round(ie),oe=Math.max(7,Math.round(ae)),se=Math.round(F);T(I,oe,se,3.5+i*.8),ne.endX=I,ne.endY=oe,ne.endZ=se,this.mines.push(ne),E.push({mine:ne,dirX:m,dirZ:h,perpX:k,perpZ:A,phase:M,lateral:j,steps:ee,stepLen:N,descend:P});for(let t=4;t<re.length;t++){let n=re[t];if(t%6==0){let e=.75*(t/6%2==0?1:-1),r=Math.round(n.x+k*e),i=Math.round(n.z+A*e);if(r>2&&r<189&&i>2&&i<189&&!this.protected[i*192+r]){let e=Math.min(60,Math.round(n.y)+1);for(let t=e;t>=3;t--)if(w(r,t,i)===l.AIR&&z(w(r,t-1,i))){C(r,t,i,l.CRYSTAL);break}}}if(t%3==0)for(let r=0;r<6;r++){let i=2+r*.3,a=(t*1.73+r*2.41+M)%(Math.PI*2),o=Math.round(n.x+Math.cos(a)*i),s=Math.round(n.z+Math.sin(a)*i),c=_(Math.round(n.y+Math.sin(a*2.3)*2.1),4,61);b(o,s)||w(o,c,s)===l.STONE&&(w(o+1,c,s)===l.AIR||w(o,c+1,s)===l.AIR||w(o,c,s+1)===l.AIR||w(o-1,c,s)===l.AIR||w(o,c,s-1)===l.AIR)&&(e[(c*192+s)*192+o]=l.STAR_ORE)}}for(let t=0;t<22;t++){let n=x(t,91,this.seed)*Math.PI*2,r=oe+Math.round((x(t,93,this.seed)-.5)*5.3),i=4.1+x(t,97,this.seed)*1.1,a=I+Math.round(Math.cos(n)*i),o=se+Math.round(Math.sin(n)*i);r<4||r>=61||b(a,o)||w(a,r,o)===l.STONE&&(w(a+1,r,o)===l.AIR||w(a,r+1,o)===l.AIR||w(a,r,o+1)===l.AIR||w(a-1,r,o)===l.AIR||w(a,r,o-1)===l.AIR)&&(e[(r*192+o)*192+a]=l.STAR_ORE)}for(let e of[-1,1]){let t=Math.round(c+k*3*e),n=Math.round(d+A*3*e);if(t<4||t>=188||n<4||n>=188||b(t,n))continue;let r=Math.min(58,f+2);for(;r>4&&w(t,r,n)===l.AIR;)r--;if(!(r<3)){for(let e of[r+1,r+2])(w(t,e,n)===l.AIR||w(t,e,n)===l.GRASS)&&C(t,e,n,l.BRICK);w(t,r+3,n)===l.AIR&&C(t,r+3,n,l.CRYSTAL)}}}for(let t=3;t<189;t++)for(let n=3;n<189;n++){if(y(n,t)||u(n,t))continue;let r=this.heights[t*192+n];if(r<=this.seaLevel+1||e[(r*192+t)*192+n]!==l.GRASS||this.mines.some(e=>Math.abs(e.x-n)<=2&&Math.abs(e.z-t)<=2))continue;let i=this.nForest.fbm(n*.03+90,t*.03+23,2),a=this.realm===`moon`?.001+Math.max(0,i+.17)*.017:this.realm===`cloud`?.002+Math.max(0,i+.17)*.036:.0016+Math.max(0,i+.17)*.032;if(x(n,t,(this.seed^30473)>>>0)>a)continue;let o=r+(4+Math.floor(x(n,t,(this.seed^30474)>>>0)*3));if(!(o+2>=64)){for(let i=r+1;i<=o;i++)e[(i*192+t)*192+n]=l.LOG;for(let r=-2;r<=1;r++){let i=r<=-1?2:1,a=o+r;for(let o=-i;o<=i;o++)for(let s=-i;s<=i;s++){let c=Math.abs(s),u=Math.abs(o);if(c===i&&u===i){let e=S(n+s,a,t+o,(this.seed^30475)>>>0);if(r>=0){if(c+u>1)continue}else if(e>.72)continue}if(r===1&&c+u>1||s===0&&o===0&&r<=0)continue;let d=n+s,f=t+o;if(d<0||d>=192||f<0||f>=192)continue;let p=(a*192+f)*192+d;e[p]===l.AIR&&(e[p]=l.LEAVES)}}}}if(this.realm===`moon`||this.realm===`cloud`){let t=(this.seed^(this.realm===`moon`?5046289:5046306))>>>0,n=this.realm===`moon`?.9984:.9994;for(let r=6;r<186;r++)for(let i=6;i<186;i++){if(y(i,r)||u(i,r)||x(i,r,t)<n)continue;let a=this.heights[r*192+i];if(a<this.seaLevel+2||e[(a*192+r)*192+i]!==l.GRASS||e[((a+1)*192+r)*192+i]!==l.AIR||this.mines.some(e=>Math.hypot(e.x-i,e.z-r)<5))continue;let o=3+Math.floor(x(i,r,(t^25)>>>0)*4);if(!(a+o+2>=64)){e[(a*192+r)*192+i]=this.realm===`moon`?l.MOONBRICK:l.CLOUDLAMP;for(let t=a+1;t<=a+o;t++)e[(t*192+r)*192+i]=l.CRYSTAL;for(let[n,a]of[[1,0],[0,1],[-1,0],[0,-1]]){if(x(i+n*7,r+a*7,t)<.55)continue;let o=i+n,s=r+a;if(o<4||o>=188||s<4||s>=188||b(o,s))continue;let c=this.heights[s*192+o];if(e[(c*192+s)*192+o]!==l.GRASS||e[((c+1)*192+s)*192+o]!==l.AIR)continue;let u=1+Math.floor(x(o,s,(t^43)>>>0)*2);for(let t=c+1;t<=c+u&&t<62;t++)e[(t*192+s)*192+o]=l.CRYSTAL}}}}for(let t=1;t<191;t++)for(let n=1;n<191;n++){if(y(n,t))continue;let r=this.heights[t*192+n];if(r+1>=64||e[(r*192+t)*192+n]!==l.GRASS||e[((r+1)*192+t)*192+n]!==l.AIR)continue;let i=x(n,t,(this.seed^2304)>>>0);i<.048?e[((r+1)*192+t)*192+n]=l.SPROUT:i<(this.realm===`moon`?.1:this.realm===`cloud`?.085:.061)&&(e[((r+1)*192+t)*192+n]=l.STARFLOWER)}this.blocks.set(e),this.mods.clear(),this.lanterns.clear();for(let e of this.beacons)e.awake=!1}reset(){this.blocks.set(this.base),this.mods.clear(),this.lanterns.clear();for(let e of this.beacons)e.awake=!1}static lanternKey(e,t,n){return`${e},${t},${n}`}setBlock(t,n,r,i,a=!0){if(t|=0,n|=0,r|=0,t<0||t>=192||r<0||r>=192||n<0||n>=64)return{changed:!1,previous:0,current:0};let o=(n*192+r)*192+t,s=this.blocks[o];return s===i?{changed:!1,previous:s,current:i}:(this.blocks[o]=i,s===l.LANTERN&&this.lanterns.delete(e.lanternKey(t,n,r)),i===l.LANTERN&&this.lanterns.set(e.lanternKey(t,n,r),{x:t,y:n,z:r}),a&&(this.base[o]===i?this.mods.delete(o):this.mods.set(o,i)),{changed:!0,previous:s,current:i})}getDiffArray(){let e=[];for(let[t,n]of this.mods)e.push([t,n]);return e}loadDiffs(t,n=[]){this.blocks.set(this.base),this.mods.clear(),this.lanterns.clear();for(let e of this.beacons)e.awake=!1;if(Array.isArray(t))for(let e of t){if(!Array.isArray(e)||e.length<2)continue;let t=e[0]|0,n=e[1]|0;!Number.isInteger(t)||t<0||t>=this.base.length||n<0||n>l.CLOUDLAMP||(this.blocks[t]=n,this.base[t]!==n&&this.mods.set(t,n))}for(let t=0;t<this.blocks.length;t++){if(this.blocks[t]!==l.LANTERN)continue;let n=t%192,r=Math.floor(t/192)%192,i=Math.floor(t/36864);this.lanterns.set(e.lanternKey(n,i,r),{x:n,y:i,z:r})}for(let e of this.beacons)Array.isArray(n)&&(n.includes(e.id)||n.includes(e.index))&&(e.awake=!0)}surfaceStandingY(e,t,n=63){e|=0,t|=0;let r=Math.min(62,Math.max(1,n|0));for(let n=r;n>=1;n--){if(!z(this.getBlock(e,n,t)))continue;let r=this.getBlock(e,n+1,t),i=this.getBlock(e,n+2,t);if(!z(r)&&!z(i))return n+1+.001}return 58}},lt,ut,dt,ft,pt,mt,ht,gt,_t,en=1e3,tn=1001,nn=1002,H=1003,rn=1004,an=1005,on=1006,sn=1007,cn=1008,ln=1009,un=1010,dn=1011,fn=1012,pn=1013,mn=1014,hn=1015,gn=1016,_n=1017,er=1018,tr=1020,nr=35902,rr=35899,ir=1021,ar=1022,or=1023,sr=1026,cr=1027,lr=1028,ur=1029,dr=1030,fr=1031,pr=1033,mr=33776,hr=33777,gr=33778,_r=33779,ei=35840,ti=35841,ni=35842,ri=35843,ii=36196,ai=37492,oi=37496,si=37488,ci=37489,li=37490,ui=37491,di=37808,fi=37809,pi=37810,mi=37811,hi=37812,gi=37813,_i=37814,ea=37815,ta=37816,na=37817,ra=37818,ia=37819,aa=37820,oa=37821,sa=36492,ca=36494,la=36495,ua=36283,da=36284,fa=36285,pa=36286,ma=2300,ha=2301,ga=2302,_a=2303,eo=2400,to=2401,no=2402,ro=3200,io=`srgb`,ao=`srgb-linear`,oo=`linear`,so=`srgb`,co=7680,lo=35044,uo=2e3;function fo(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function po(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function mo(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ho(){let e=mo(`canvas`);return e.style.display=`block`,e}var go={};function _o(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function es(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=es(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=es(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ts(...e){let t=e.join(` `);t in go||(go[t]=!0,U(...e))}function ns(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rs={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},as=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),os=Math.PI/180,ss=180/Math.PI;function cs(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(as[e&255]+as[e>>8&255]+as[e>>16&255]+as[e>>24&255]+`-`+as[t&255]+as[t>>8&255]+`-`+as[t>>16&15|64]+as[t>>24&255]+`-`+as[n&63|128]+as[n>>8&255]+`-`+as[n>>16&255]+as[n>>24&255]+as[r&255]+as[r>>8&255]+as[r>>16&255]+as[r>>24&255]).toLowerCase()}function G(e,t,n){return Math.max(t,Math.min(n,e))}function ls(e,t){return(e%t+t)%t}function us(e,t,n){return(1-n)*e+n*t}function ds(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function fs(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ps(e,t){if(t.constructor===Float32Array)return e;let n=fs(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ms(e,t){if(t.constructor===Float32Array)return e;let n=fs(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}ht=Symbol.iterator;var K=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[ht](){yield this.x,yield this.y}};lt=K,lt.prototype.isVector2=!0;var hs=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(G(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};gt=Symbol.iterator;var q=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_s.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_s.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gs.copy(this).projectOnVector(e),this.sub(gs)}reflect(e){return this.sub(gs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(G(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[gt](){yield this.x,yield this.y,yield this.z}};ut=q,ut.prototype.isVector3=!0;var gs=new q,_s=new hs,J=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ts(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ec.makeScale(e,t)),this}rotate(e){return ts(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ec.makeRotation(-e)),this}translate(e,t){return ts(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dt=J,dt.prototype.isMatrix3=!0;var ec=new J,tc=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nc=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Y=function(){let e={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rc(e.r),e.g=rc(e.g),e.b=rc(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ic(e.r),e.g=ic(e.g),e.b=ic(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?oo:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ao]:{primaries:t,whitePoint:r,transfer:oo,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:io},outputColorSpaceConfig:{drawingBufferColorSpace:io}},[io]:{primaries:t,whitePoint:r,transfer:so,toXYZ:tc,fromXYZ:nc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:io}}}),e}();function rc(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ic(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ac,oc=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ac===void 0&&(ac=mo(`canvas`)),ac.width=e.width,ac.height=e.height;let t=ac.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ac}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=mo(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rc(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rc(t[e]/255)*255):t[e]=rc(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sc=0,cc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lc(r[t].image)):e.push(lc(r[t]))}else e=lc(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lc(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?oc.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var uc=0,dc=new q,fc=class e extends is{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=tn,i=tn,a=on,o=cn,s=or,c=ln,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uc++}),this.uuid=cs(),this.name=``,this.source=new cc(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case en:e.x-=Math.floor(e.x);break;case tn:e.x=e.x<0?0:1;break;case nn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case en:e.y-=Math.floor(e.y);break;case tn:e.y=e.y<0?0:1;break;case nn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fc.DEFAULT_IMAGE=null,fc.DEFAULT_MAPPING=300,fc.DEFAULT_ANISOTROPY=1,_t=Symbol.iterator;var pc=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=G(this.x,e.x,t.x),this.y=G(this.y,e.y,t.y),this.z=G(this.z,e.z,t.z),this.w=G(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=G(this.x,e,t),this.y=G(this.y,e,t),this.z=G(this.z,e,t),this.w=G(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(G(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[_t](){yield this.x,yield this.y,yield this.z,yield this.w}};ft=pc,ft.prototype.isVector4=!0;var mc=class extends is{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pc(0,0,e,t),this.scissorTest=!1,this.viewport=new pc(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new fc({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new cc(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hc=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gc=class extends fc{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=H,this.minFilter=H,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_c=class extends fc{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=H,this.minFilter=H,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},el=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tl.setFromMatrixColumn(e,0).length(),i=1/tl.setFromMatrixColumn(e,1).length(),a=1/tl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rl,e,il)}lookAt(e,t,n){let r=this.elements;return sl.subVectors(e,t),sl.lengthSq()===0&&(sl.z=1),sl.normalize(),al.crossVectors(n,sl),al.lengthSq()===0&&(Math.abs(n.z)===1?sl.x+=1e-4:sl.z+=1e-4,sl.normalize(),al.crossVectors(n,sl)),al.normalize(),ol.crossVectors(sl,al),r[0]=al.x,r[4]=ol.x,r[8]=sl.x,r[1]=al.y,r[5]=ol.y,r[9]=sl.y,r[2]=al.z,r[6]=ol.z,r[10]=sl.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tl.set(r[0],r[1],r[2]).length(),o=tl.set(r[4],r[5],r[6]).length(),s=tl.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nl.copy(this);let c=1/a,l=1/o,u=1/s;return nl.elements[0]*=c,nl.elements[1]*=c,nl.elements[2]*=c,nl.elements[4]*=l,nl.elements[5]*=l,nl.elements[6]*=l,nl.elements[8]*=u,nl.elements[9]*=u,nl.elements[10]*=u,t.setFromRotationMatrix(nl),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=uo,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=uo,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};pt=el,pt.prototype.isMatrix4=!0;var tl=new q,nl=new el,rl=new q(0,0,0),il=new q(1,1,1),al=new q,ol=new q,sl=new q,cl=new el,ll=new hs,ul=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(G(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-G(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(G(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-G(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(G(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-G(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ll.setFromEuler(this),this.setFromQuaternion(ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ul.DEFAULT_ORDER=`XYZ`;var dl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fl=0,pl=new q,ml=new hs,hl=new el,gl=new q,_l=new q,eu=new q,tu=new hs,nu=new q(1,0,0),ru=new q(0,1,0),iu=new q(0,0,1),au={type:`added`},ou={type:`removed`},su={type:`childadded`,child:null},cu={type:`childremoved`,child:null},lu=class e extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fl++}),this.uuid=cs(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new ul,r=new hs,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new el},normalMatrix:{value:new J}}),this.matrix=new el,this.matrixWorld=new el,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ml.setFromAxisAngle(e,t),this.quaternion.multiply(ml),this}rotateOnWorldAxis(e,t){return ml.setFromAxisAngle(e,t),this.quaternion.premultiply(ml),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return pl.copy(e).applyQuaternion(this.quaternion),this.position.add(pl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hl.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gl.copy(e):gl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hl.lookAt(_l,gl,this.up):hl.lookAt(gl,_l,this.up),this.quaternion.setFromRotationMatrix(hl),r&&(hl.extractRotation(r.matrixWorld),ml.setFromRotationMatrix(hl),this.quaternion.premultiply(ml.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(au),su.child=e,this.dispatchEvent(su),su.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ou),cu.child=e,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hl.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hl.multiply(e.parent.matrixWorld)),e.applyMatrix4(hl),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(au),su.child=e,this.dispatchEvent(su),su.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,e,eu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,tu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};lu.DEFAULT_UP=new q(0,1,0),lu.DEFAULT_MATRIX_AUTO_UPDATE=!0,lu.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var uu=class extends lu{constructor(){super(),this.isGroup=!0,this.type=`Group`}},du={type:`move`},fu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(du)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new uu;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pu={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mu={h:0,s:0,l:0},hu={h:0,s:0,l:0};function gu(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=io){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Y.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Y.workingColorSpace){return this.r=e,this.g=t,this.b=n,Y.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Y.workingColorSpace){if(e=ls(e,1),t=G(t,0,1),n=G(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gu(i,r,e+1/3),this.g=gu(i,r,e),this.b=gu(i,r,e-1/3)}return Y.colorSpaceToWorking(this,r),this}setStyle(e,t=io){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=io){let n=pu[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rc(e.r),this.g=rc(e.g),this.b=rc(e.b),this}copyLinearToSRGB(e){return this.r=ic(e.r),this.g=ic(e.g),this.b=ic(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=io){return Y.workingToColorSpace(_u.copy(this),e),Math.round(G(_u.r*255,0,255))*65536+Math.round(G(_u.g*255,0,255))*256+Math.round(G(_u.b*255,0,255))}getHexString(e=io){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Y.workingColorSpace){Y.workingToColorSpace(_u.copy(this),t);let n=_u.r,r=_u.g,i=_u.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Y.workingColorSpace){return Y.workingToColorSpace(_u.copy(this),t),e.r=_u.r,e.g=_u.g,e.b=_u.b,e}getStyle(e=io){Y.workingToColorSpace(_u.copy(this),e);let t=_u.r,n=_u.g,r=_u.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mu),this.setHSL(mu.h+e,mu.s+t,mu.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mu),e.getHSL(hu);let n=us(mu.h,hu.h,t),r=us(mu.s,hu.s,t),i=us(mu.l,hu.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_u=new X;X.NAMES=pu;var ed=class extends lu{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ul,this.environmentIntensity=1,this.environmentRotation=new ul,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},td=new q,nd=new q,rd=new q,id=new q,ad=new q,od=new q,sd=new q,cd=new q,ld=new q,ud=new q,dd=new pc,fd=new pc,pd=new pc,md=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),td.subVectors(e,t),r.cross(td);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){td.subVectors(r,t),nd.subVectors(n,t),rd.subVectors(e,t);let a=td.dot(td),o=td.dot(nd),s=td.dot(rd),c=nd.dot(nd),l=nd.dot(rd),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,id)!==null&&id.x>=0&&id.y>=0&&id.x+id.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,id)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,id.x),s.addScaledVector(a,id.y),s.addScaledVector(o,id.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return dd.setScalar(0),fd.setScalar(0),pd.setScalar(0),dd.fromBufferAttribute(e,t),fd.fromBufferAttribute(e,n),pd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(dd,i.x),a.addScaledVector(fd,i.y),a.addScaledVector(pd,i.z),a}static isFrontFacing(e,t,n,r){return td.subVectors(n,t),nd.subVectors(e,t),td.cross(nd).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return td.subVectors(this.c,this.b),nd.subVectors(this.a,this.b),td.cross(nd).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ad.subVectors(r,n),od.subVectors(i,n),cd.subVectors(e,n);let s=ad.dot(cd),c=od.dot(cd);if(s<=0&&c<=0)return t.copy(n);ld.subVectors(e,r);let l=ad.dot(ld),u=od.dot(ld);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ad,a);ud.subVectors(e,i);let f=ad.dot(ud),p=od.dot(ud);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(od,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sd.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sd,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ad,a).addScaledVector(od,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hd=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_d.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_d.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_d.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_d):_d.fromBufferAttribute(r,t),_d.applyMatrix4(e.matrixWorld),this.expandByPoint(_d);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ef.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ef.copy(e.boundingBox)),ef.applyMatrix4(e.matrixWorld),this.union(ef)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_d),_d.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cf),lf.subVectors(this.max,cf),tf.subVectors(e.a,cf),nf.subVectors(e.b,cf),rf.subVectors(e.c,cf),af.subVectors(nf,tf),of.subVectors(rf,nf),sf.subVectors(tf,rf);let t=[0,-af.z,af.y,0,-of.z,of.y,0,-sf.z,sf.y,af.z,0,-af.x,of.z,0,-of.x,sf.z,0,-sf.x,-af.y,af.x,0,-of.y,of.x,0,-sf.y,sf.x,0];return!ff(t,tf,nf,rf,lf)||(t=[1,0,0,0,1,0,0,0,1],!ff(t,tf,nf,rf,lf))?!1:(uf.crossVectors(af,of),t=[uf.x,uf.y,uf.z],ff(t,tf,nf,rf,lf))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_d).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_d).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gd[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gd[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gd[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gd[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gd[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gd[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gd[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gd[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gd)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gd=[new q,new q,new q,new q,new q,new q,new q,new q],_d=new q,ef=new hd,tf=new q,nf=new q,rf=new q,af=new q,of=new q,sf=new q,cf=new q,lf=new q,uf=new q,df=new q;function ff(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){df.fromArray(e,a);let o=i.x*Math.abs(df.x)+i.y*Math.abs(df.y)+i.z*Math.abs(df.z),s=t.dot(df),c=n.dot(df),l=r.dot(df);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pf=new q,mf=new K,hf=0,gf=class extends is{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hf++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=lo,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e===void 0?void 0:fs(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mf.fromBufferAttribute(this,t),mf.applyMatrix3(e),this.setXY(t,mf.x,mf.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.applyMatrix3(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.applyMatrix4(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.applyNormalMatrix(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pf.fromBufferAttribute(this,t),pf.transformDirection(e),this.setXYZ(t,pf.x,pf.y,pf.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ps(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ms(e,this.array):Math.round(e*t)}},_f=class extends gf{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ep=class extends gf{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Z=class extends gf{constructor(e,t,n){super(new Float32Array(e),t,n)}},tp=new hd,np=new q,rp=new q,ip=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?tp.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;np.subVectors(e,this.center);let t=np.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(np,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(np.copy(e.center).add(rp)),this.expandByPoint(np.copy(e.center).sub(rp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ap=0,op=new el,sp=new lu,cp=new q,lp=new hd,up=new hd,dp=new q,fp=class e extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=cs(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(fo(e)?ep:_f)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return op.makeRotationFromQuaternion(e),this.applyMatrix4(op),this}rotateX(e){return op.makeRotationX(e),this.applyMatrix4(op),this}rotateY(e){return op.makeRotationY(e),this.applyMatrix4(op),this}rotateZ(e){return op.makeRotationZ(e),this.applyMatrix4(op),this}translate(e,t,n){return op.makeTranslation(e,t,n),this.applyMatrix4(op),this}scale(e,t,n){return op.makeScale(e,t,n),this.applyMatrix4(op),this}lookAt(e){return sp.lookAt(e),sp.updateMatrix(),this.applyMatrix4(sp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cp).negate(),this.translate(cp.x,cp.y,cp.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Z(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hd);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lp.setFromBufferAttribute(n),this.morphTargetsRelative?(dp.addVectors(this.boundingBox.min,lp.min),this.boundingBox.expandByPoint(dp),dp.addVectors(this.boundingBox.max,lp.max),this.boundingBox.expandByPoint(dp)):(this.boundingBox.expandByPoint(lp.min),this.boundingBox.expandByPoint(lp.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ip);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(lp.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];up.setFromBufferAttribute(n),this.morphTargetsRelative?(dp.addVectors(lp.min,up.min),lp.expandByPoint(dp),dp.addVectors(lp.max,up.max),lp.expandByPoint(dp)):(lp.expandByPoint(up.min),lp.expandByPoint(up.max))}lp.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)dp.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(dp));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)dp.fromBufferAttribute(a,t),o&&(cp.fromBufferAttribute(e,t),dp.add(cp)),r=Math.max(r,n.distanceToSquared(dp))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gf(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gf(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dp.fromBufferAttribute(e,t),dp.normalize(),e.setXYZ(t,dp.x,dp.y,dp.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gf(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pp=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=lo,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=mp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mp(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=cs()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var hp=new q,gp=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:fs(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hp.fromBufferAttribute(this,t),hp.applyMatrix4(e),this.setXYZ(t,hp.x,hp.y,hp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hp.fromBufferAttribute(this,t),hp.applyNormalMatrix(e),this.setXYZ(t,hp.x,hp.y,hp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hp.fromBufferAttribute(this,t),hp.transformDirection(e),this.setXYZ(t,hp.x,hp.y,hp.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){_o(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new gf(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_o(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ps(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ms(e,this.data.array):Math.round(e*t)}},_p=new q,em=new q,tm=new J,nm=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_p.subVectors(n,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_p),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tm.getNormalMatrix(e),r=this.coplanarPoint(_p).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rm=0,im=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=cs(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new nm().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},am=class extends im{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},om,sm=new q,cm=new q,lm=new q,um=new K,dm=new K,fm=new el,pm=new q,mm=new q,hm=new q,gm=new K,_m=new K,eh=new K,th=class extends lu{constructor(e=new am){if(super(),this.isSprite=!0,this.type=`Sprite`,om===void 0){om=new fp;let e=new pp(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);om.setIndex([0,1,2,0,2,3]),om.setAttribute(`position`,new gp(e,3,0,!1)),om.setAttribute(`uv`,new gp(e,2,3,!1))}this.geometry=om,this.material=e,this.center=new K(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),cm.setFromMatrixScale(this.matrixWorld),fm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lm.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cm.multiplyScalar(-lm.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;nh(pm.set(-.5,-.5,0),lm,a,cm,r,i),nh(mm.set(.5,-.5,0),lm,a,cm,r,i),nh(hm.set(.5,.5,0),lm,a,cm,r,i),gm.set(0,0),_m.set(1,0),eh.set(1,1);let o=e.ray.intersectTriangle(pm,mm,hm,!1,sm);if(o===null&&(nh(mm.set(-.5,.5,0),lm,a,cm,r,i),_m.set(0,1),(o=e.ray.intersectTriangle(pm,hm,mm,!1,sm))===null))return;let s=e.ray.origin.distanceTo(sm);s<e.near||s>e.far||t.push({distance:s,point:sm.clone(),uv:md.getInterpolation(sm,pm,mm,hm,gm,_m,eh,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function nh(e,t,n,r,i,a){um.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?dm.copy(um):(dm.x=a*um.x-i*um.y,dm.y=i*um.x+a*um.y),e.copy(t),e.x+=dm.x,e.y+=dm.y,e.applyMatrix4(fm)}var rh=new q,ih=new q,ah=new q,oh=new q,sh=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rh)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rh.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rh.copy(this.origin).addScaledVector(this.direction,t),rh.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ih.copy(e).add(t).multiplyScalar(.5),ah.copy(t).sub(e).normalize(),oh.copy(this.origin).sub(ih);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ah),o=oh.dot(this.direction),s=-oh.dot(ah),c=oh.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ih).addScaledVector(ah,d),f}intersectSphere(e,t){if(e.radius<0)return null;rh.subVectors(e.center,this.origin);let n=rh.dot(this.direction),r=rh.dot(rh)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rh)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,re=E-ee*D,ie=O-P*A,ae=k-ee*A,F=j-P*N,I=M-ee*N,oe=F*ae-I*ie,se=ne*I-re*F,ce=ie*re-ae*ne;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=te*(oe*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ch=class extends im{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ul,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lh=new el,uh=new sh,dh=new ip,fh=new q,ph=new q,mh=new q,hh=new q,gh=new q,_h=new q,eg=new q,tg=new q,ng=class extends lu{constructor(e=new fp,t=new ch){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){_h.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(gh.fromBufferAttribute(s,e),a?_h.addScaledVector(gh,r):_h.addScaledVector(gh.sub(t),r))}t.add(_h)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dh.copy(n.boundingSphere),dh.applyMatrix4(i),uh.copy(e.ray).recast(e.near),dh.containsPoint(uh.origin)===!1&&(uh.intersectSphere(dh,fh)===null||uh.origin.distanceToSquared(fh)>(e.far-e.near)**2)||(lh.copy(i).invert(),uh.copy(e.ray).applyMatrix4(lh),(n.boundingBox===null||uh.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,uh)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ig(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ig(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ig(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ig(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rg(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tg.copy(s),tg.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tg);return c<n.near||c>n.far?null:{distance:c,point:tg.clone(),object:e}}function ig(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ph),e.getVertexPosition(c,mh),e.getVertexPosition(l,hh);let u=rg(e,t,n,r,ph,mh,hh,eg);if(u){let e=new q;md.getBarycoord(eg,ph,mh,hh,e),i&&(u.uv=md.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=md.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=md.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};md.getNormal(ph,mh,hh,t.normal),u.face=t,u.barycoord=e}return u}var ag=class extends fc{constructor(e=null,t=1,n=1,r,i,a,o,s,c=H,l=H,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},og=new ip,sg=new K(.5,.5),cg=new q,lg=class{constructor(e=new nm,t=new nm,n=new nm,r=new nm,i=new nm,a=new nm){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=uo,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),og.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),og.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(og)}intersectsSprite(e){return og.center.set(0,0,0),og.radius=.7071067811865476+sg.distanceTo(e.center),og.applyMatrix4(e.matrixWorld),this.intersectsSphere(og)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cg.x=r.normal.x>0?e.max.x:e.min.x,cg.y=r.normal.y>0?e.max.y:e.min.y,cg.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cg)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ug=new el,dg=class e{constructor(){this.coordinateSystem=uo,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ug.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new lg),n[e].setFromProjectionMatrix(ug,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new lg),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fg=class extends im{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pg=new q,mg=new q,hg=new el,gg=new sh,_g=new ip,e_=new q,t_=new q,n_=class extends lu{constructor(e=new fp,t=new fg){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)pg.fromBufferAttribute(t,e-1),mg.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=pg.distanceTo(mg);e.setAttribute(`lineDistance`,new Z(n,1))}else U(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_g.copy(n.boundingSphere),_g.applyMatrix4(r),_g.radius+=i,e.ray.intersectsSphere(_g)===!1)return;hg.copy(r).invert(),gg.copy(e.ray).applyMatrix4(hg);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=r_(this,e,gg,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=r_(this,e,gg,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=r_(this,e,gg,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=r_(this,e,gg,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function r_(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(pg.fromBufferAttribute(s,i),mg.fromBufferAttribute(s,a),n.distanceSqToSegment(pg,mg,e_,t_)>r)return;e_.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(e_);if(!(c<t.near||c>t.far))return{distance:c,point:t_.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var i_=new q,a_=new q,o_=class extends n_{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)i_.fromBufferAttribute(t,e),a_.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+i_.distanceTo(a_);e.setAttribute(`lineDistance`,new Z(n,1))}else U(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},s_=class extends im{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},c_=new el,l_=new sh,u_=new ip,d_=new q,f_=class extends lu{constructor(e=new fp,t=new s_){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),u_.copy(n.boundingSphere),u_.applyMatrix4(r),u_.radius+=i,e.ray.intersectsSphere(u_)===!1)return;c_.copy(r).invert(),l_.copy(e.ray).applyMatrix4(c_);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);d_.fromBufferAttribute(l,n),p_(d_,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)d_.fromBufferAttribute(l,a),p_(d_,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function p_(e,t,n,r,i,a,o){let s=l_.distanceSqToPoint(e);if(s<n){let n=new q;l_.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var m_=class extends fc{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},h_=class extends fc{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},g_=class extends fc{constructor(e,t,n=mn,r,i,a,o=H,s=H,c,l=sr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},__=class extends g_{constructor(e,t=mn,n=301,r,i,a=H,o=H,s,c=sr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},e1=class extends fc{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},t1=class e extends fp{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},n1=class e extends fp{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},r1=class e extends fp{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new Z(i,3)),this.setAttribute(`normal`,new Z(i.slice(),3)),this.setAttribute(`uv`,new Z(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},i1=new q,a1=new q,o1=new q,s1=new md,c1=class extends fp{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(os*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=s1;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),s1.getNormal(o1),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=s1[c[e]],o=s1[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(o1.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:o1.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;i1.fromBufferAttribute(a,t),a1.fromBufferAttribute(a,n),d.push(i1.x,i1.y,i1.z),d.push(a1.x,a1.y,a1.z)}this.setAttribute(`position`,new Z(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},l1=class e extends r1{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},u1=class e extends fp{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},d1=class e extends fp{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},f1=class e extends fp{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function p1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(h1(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(h1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function m1(e){let t={};for(let n=0;n<e.length;n++){let r=p1(e[n]);for(let e in r)t[e]=r[e]}return t}function h1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function g1(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Y.workingColorSpace}var e0={clone:p1,merge:m1},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,r0=class extends im{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=p1(e.uniforms),this.uniformsGroups=g1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pc().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new el().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},i0=class extends r0{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},a0=class extends im{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ro,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},o0=class extends im{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function s0(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function c0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var l0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},u0=class extends l0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eo,endingEnd:eo}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case to:i=e,o=2*t-n;break;case no:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case to:a=e,s=2*n-t;break;case no:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},d0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},f0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},p0=class extends l0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=g0(n,t,g,y,r);i[p]=m0(x,o,_,b,m)}return i}};function m0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function h0(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function g0(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=m0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=h0(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var _0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=s0(t,this.TimeBufferType),this.values=s0(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:s0(e.times,Array),values:s0(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),c0(e.settings)&&(n.settings={inTangents:s0(e.settings.inTangents,Array),outTangents:s0(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new f0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new d0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new u0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new p0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case ga:t=this.InterpolantFactoryMethodSmooth;break;case _a:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return ga;case this.InterpolantFactoryMethodBezier:return _a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;c0(this.settings)&&(ev(this.settings.inTangents,e),ev(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;c0(this.settings)&&(tv(this.settings.inTangents,e),tv(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&po(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ga,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,c0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ev(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function tv(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}_0.prototype.ValueTypeName=``,_0.prototype.TimeBufferType=Float32Array,_0.prototype.ValueBufferType=Float32Array,_0.prototype.DefaultInterpolation=ha;var nv=class extends _0{constructor(e,t,n){super(e,t,n)}};nv.prototype.ValueTypeName=`bool`,nv.prototype.ValueBufferType=Array,nv.prototype.DefaultInterpolation=ma,nv.prototype.InterpolantFactoryMethodLinear=void 0,nv.prototype.InterpolantFactoryMethodSmooth=void 0;var rv=class extends _0{constructor(e,t,n,r){super(e,t,n,r)}};rv.prototype.ValueTypeName=`color`;var iv=class extends _0{constructor(e,t,n,r){super(e,t,n,r)}};iv.prototype.ValueTypeName=`number`;var av=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hs.slerpFlat(i,0,a,c-o,a,c,s);return i}},ov=class extends _0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new av(this.times,this.values,this.getValueSize(),e)}};ov.prototype.ValueTypeName=`quaternion`,ov.prototype.InterpolantFactoryMethodSmooth=void 0;var sv=class extends _0{constructor(e,t,n){super(e,t,n)}};sv.prototype.ValueTypeName=`string`,sv.prototype.ValueBufferType=Array,sv.prototype.DefaultInterpolation=ma,sv.prototype.InterpolantFactoryMethodLinear=void 0,sv.prototype.InterpolantFactoryMethodSmooth=void 0;var cv=class extends _0{constructor(e,t,n,r){super(e,t,n,r)}};cv.prototype.ValueTypeName=`vector`;var lv=new q,uv=new hs,dv=new q,fv=class extends lu{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new el,this.projectionMatrix=new el,this.projectionMatrixInverse=new el,this.coordinateSystem=uo,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lv,uv,dv),dv.x===1&&dv.y===1&&dv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lv,uv,dv.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(lv,uv,dv),dv.x===1&&dv.y===1&&dv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lv,uv,dv.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pv=new q,mv=new K,hv=new K,gv=class extends fv{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(os*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ss*2*Math.atan(Math.tan(os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pv.x,pv.y).multiplyScalar(-e/pv.z),pv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pv.x,pv.y).multiplyScalar(-e/pv.z)}getViewSize(e,t){return this.getViewBounds(e,mv,hv),t.subVectors(hv,mv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(os*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_v=class extends fv{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ey=-90,ty=1,ny=class extends lu{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gv(ey,ty,e,t);r.layers=this.layers,this.add(r);let i=new gv(ey,ty,e,t);i.layers=this.layers,this.add(i);let a=new gv(ey,ty,e,t);a.layers=this.layers,this.add(a);let o=new gv(ey,ty,e,t);o.layers=this.layers,this.add(o);let s=new gv(ey,ty,e,t);s.layers=this.layers,this.add(s);let c=new gv(ey,ty,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ry=class extends gv{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},iy=RegExp(`[\\[\\]\\.:\\/]`,`g`),ay=`[^\\[\\]\\.:\\/]`,oy=`((?:WC+[\\/:])*)`.replace(`WC`,ay),sy=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ay),cy=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ay),ly=RegExp(`^`+oy+`([^\\[\\]:\\/]+)?`+sy+cy+`$`),uy=[`material`,`materials`,`bones`,`map`],dy=class{constructor(e,t,n){let r=n||fy.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fy=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(iy,``)}static parseTrackName(e){let t=ly.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);uy.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fy.Composite=dy,fy.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fy.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fy.prototype.GetterByBindingType=[fy.prototype._getValue_direct,fy.prototype._getValue_array,fy.prototype._getValue_arrayElement,fy.prototype._getValue_toArray],fy.prototype.SetterByBindingTypeAndVersioning=[[fy.prototype._setValue_direct,fy.prototype._setValue_direct_setNeedsUpdate,fy.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fy.prototype._setValue_array,fy.prototype._setValue_array_setNeedsUpdate,fy.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fy.prototype._setValue_arrayElement,fy.prototype._setValue_arrayElement_setNeedsUpdate,fy.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fy.prototype._setValue_fromArray,fy.prototype._setValue_fromArray_setNeedsUpdate,fy.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],mt=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},mt.prototype.isMatrix2=!0;function py(e,t,n,r){let i=my(r);switch(n){case ir:return e*t;case lr:case ur:return e*t/i.components*i.byteLength;case dr:case fr:return e*t*2/i.components*i.byteLength;case ar:return e*t*3/i.components*i.byteLength;case or:case pr:return e*t*4/i.components*i.byteLength;case mr:case hr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gr:case _r:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ti:case ri:return Math.max(e,16)*Math.max(t,8)/4;case ei:case ni:return Math.max(e,8)*Math.max(t,8)/2;case ii:case ai:case si:case ci:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oi:case li:case ui:case di:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fi:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pi:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case mi:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case hi:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gi:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _i:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ea:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ta:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case na:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ra:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ia:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case aa:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case oa:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case sa:case ca:case la:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ua:case da:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fa:case pa:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function my(e){switch(e){case ln:case un:return{byteLength:1,components:1};case fn:case dn:case gn:return{byteLength:2,components:1};case _n:case er:return{byteLength:2,components:4};case mn:case pn:case hn:return{byteLength:4,components:1};case nr:case rr:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function hy(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gy(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},_y={basic:{uniforms:m1([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:m1([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:m1([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:m1([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:m1([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new X(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:m1([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:m1([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:m1([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:m1([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:m1([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:m1([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:m1([$.common,$.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:m1([$.lights,$.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};_y.physical={uniforms:m1([_y.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var e2={r:0,b:0,g:0},t2=new el,n2=new J;n2.set(-1,0,0,0,1,0,0,0,1);function r2(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(e2,_1(e)),n.buffers.color.setClear(e2.r,e2.g,e2.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ng(new t1(1,1,1),new r0({name:`BackgroundCubeMaterial`,uniforms:p1(_y.backgroundCube.uniforms),vertexShader:_y.backgroundCube.vertexShader,fragmentShader:_y.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(t2.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(n2),l.material.toneMapped=Y.getTransfer(i.colorSpace)!==so,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ng(new u1(2,2),new r0({name:`BackgroundMaterial`,uniforms:p1(_y.background.uniforms),vertexShader:_y.background.vertexShader,fragmentShader:_y.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Y.getTransfer(i.colorSpace)!==so,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function i2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function a2(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function o2(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(U(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function s2(e){let t=this,n=null,r=0,i=!1,a=!1,o=new nm,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var c2=class extends hc{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new m_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new t1(5,5,5),i=new r0({name:`CubemapFromEquirect`,uniforms:p1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ng(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=on),new ny(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},l2=256,u2=3,d2=20,f2=256,p2=16,m2=3,h2=new q,g2=new X,_2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ny(1,10,null),this._boxMesh=new ng(new t1(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=h2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(g2));let h=new ny(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o4(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a4(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(l2,ds(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?l2:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=e4(e,!1,!1),n=Math.log2(e)-u2;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=e4(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=o4()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=a4()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n4(),this._integrationMaterial=r4());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/p2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-m2)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(f2*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i4());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function e4(e,t,n){return new c2(e,{minFilter:cn,generateMipmaps:t,type:gn,colorSpace:ao,depthBuffer:n})}function t4(e,t,n){return new r0({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function n4(){return t4(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f2}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function r4(){return t4(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p2}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function i4(){return t4(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function a4(){return t4(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function o4(){return t4(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s4(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new c2(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new _2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function c4(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ts(`WebGLRenderer: `+e+` extension not supported.`),t}}}function l4(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ep:_f)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function u4(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function d4(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}}}function f4(e,t,n){let r=new WeakMap,i=new pc;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gc(h,p,m,u);g.type=hn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function p4(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var m4={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function h4(e,t,n,r,i,a){let o=new hc(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fp;u.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Z([0,2,0,0,2,0],2));let d=new i0({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ng(u,d),p=new _v(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new hc(t,n,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new hc(t,n,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new g_(t,n),a===!0&&(l.format=cr,l.type=tr)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Y.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=m4[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var g4=new fc,_4=new g_(1,1),e3=new __(1),t3=new gc,n3=new _c,r3=new m_,i3=[],a3=[],o3=new Float32Array(16),s3=new Float32Array(9),c3=new Float32Array(4);function l3(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=i3[i];if(a===void 0&&(a=new Float32Array(i),i3[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function u3(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function d3(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function f3(e,t){let n=a3[t];n===void 0&&(n=new Int32Array(t),a3[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function p3(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function m3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u3(n,t))return;e.uniform2fv(this.addr,t),d3(n,t)}}function h3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(u3(n,t))return;e.uniform3fv(this.addr,t),d3(n,t)}}function g3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u3(n,t))return;e.uniform4fv(this.addr,t),d3(n,t)}}function _3(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u3(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),d3(n,t)}else{if(u3(n,r))return;c3.set(r),e.uniformMatrix2fv(this.addr,!1,c3),d3(n,r)}}function e6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u3(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),d3(n,t)}else{if(u3(n,r))return;s3.set(r),e.uniformMatrix3fv(this.addr,!1,s3),d3(n,r)}}function t6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u3(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),d3(n,t)}else{if(u3(n,r))return;o3.set(r),e.uniformMatrix4fv(this.addr,!1,o3),d3(n,r)}}function n6(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function r6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u3(n,t))return;e.uniform2iv(this.addr,t),d3(n,t)}}function i6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u3(n,t))return;e.uniform3iv(this.addr,t),d3(n,t)}}function a6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u3(n,t))return;e.uniform4iv(this.addr,t),d3(n,t)}}function o6(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function s6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u3(n,t))return;e.uniform2uiv(this.addr,t),d3(n,t)}}function c6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u3(n,t))return;e.uniform3uiv(this.addr,t),d3(n,t)}}function l6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u3(n,t))return;e.uniform4uiv(this.addr,t),d3(n,t)}}function u6(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function d6(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?u6(_4):g4,n.setTexture2D(t||a,i)}function f6(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||n3,i)}function p6(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?u6(e3):r3,n.setTextureCube(t||a,i)}function m6(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||t3,i)}function h6(e){switch(e){case 5126:return p3;case 35664:return m3;case 35665:return h3;case 35666:return g3;case 35674:return _3;case 35675:return e6;case 35676:return t6;case 5124:case 35670:return n6;case 35667:case 35671:return r6;case 35668:case 35672:return i6;case 35669:case 35673:return a6;case 5125:return o6;case 36294:return s6;case 36295:return c6;case 36296:return l6;case 35678:case 36198:case 36298:case 36306:case 35682:return d6;case 35679:case 36299:case 36307:return f6;case 35680:case 36300:case 36308:case 36293:return p6;case 36289:case 36303:case 36311:case 36292:return m6}}function g6(e,t){e.uniform1fv(this.addr,t)}function _6(e,t){let n=l3(t,this.size,2);e.uniform2fv(this.addr,n)}function eb(e,t){let n=l3(t,this.size,3);e.uniform3fv(this.addr,n)}function tb(e,t){let n=l3(t,this.size,4);e.uniform4fv(this.addr,n)}function nb(e,t){let n=l3(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rb(e,t){let n=l3(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ib(e,t){let n=l3(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ab(e,t){e.uniform1iv(this.addr,t)}function ob(e,t){e.uniform2iv(this.addr,t)}function sb(e,t){e.uniform3iv(this.addr,t)}function cb(e,t){e.uniform4iv(this.addr,t)}function lb(e,t){e.uniform1uiv(this.addr,t)}function ub(e,t){e.uniform2uiv(this.addr,t)}function db(e,t){e.uniform3uiv(this.addr,t)}function fb(e,t){e.uniform4uiv(this.addr,t)}function pb(e,t,n){let r=this.cache,i=t.length,a=f3(n,i),o;u3(r,a)||(e.uniform1iv(this.addr,a),d3(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?u6(_4):g4;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function mb(e,t,n){let r=this.cache,i=t.length,a=f3(n,i);u3(r,a)||(e.uniform1iv(this.addr,a),d3(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||n3,a[e])}function hb(e,t,n){let r=this.cache,i=t.length,a=f3(n,i),o;u3(r,a)||(e.uniform1iv(this.addr,a),d3(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?u6(e3):r3;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gb(e,t,n){let r=this.cache,i=t.length,a=f3(n,i);u3(r,a)||(e.uniform1iv(this.addr,a),d3(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||t3,a[e])}function _b(e){switch(e){case 5126:return g6;case 35664:return _6;case 35665:return eb;case 35666:return tb;case 35674:return nb;case 35675:return rb;case 35676:return ib;case 5124:case 35670:return ab;case 35667:case 35671:return ob;case 35668:case 35672:return sb;case 35669:case 35673:return cb;case 5125:return lb;case 36294:return ub;case 36295:return db;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return pb;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return hb;case 36289:case 36303:case 36311:case 36292:return gb}}var e8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h6(t.type)}},t8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_b(t.type)}},n8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r8=/(\w+)(\])?(\[|\.)?/g;function i8(e,t){e.seq.push(t),e.map[t.id]=t}function a8(e,t,n){let r=e.name,i=r.length;for(r8.lastIndex=0;;){let a=r8.exec(r),o=r8.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i8(n,l===void 0?new e8(s,e,t):new t8(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n8(s),i8(n,e)),n=e}}}var o8=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a8(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s8(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c8=37297,l8=0;function u8(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var d8=new J;function f8(e){Y._getMatrix(d8,Y.workingColorSpace,e);let t=`mat3( ${d8.elements.map(e=>e.toFixed(4))} )`;switch(Y.getTransfer(e)){case oo:return[t,`LinearTransferOETF`];case so:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function p8(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+u8(e.getShaderSource(t),r)}return i}var m8={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},h8=new q;function g8(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _8(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ex(e){return e!==``}function tx(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nx(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ix(e){return e.replace(rx,ax)}function ax(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ix(n)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sx(e){return e.replace(ox,cx)}function cx(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function lx(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ux={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},dx={302:`ENVMAP_MODE_REFRACTION`},fx={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function px(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ux[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:dx[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:fx[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ex).join(`
`),p=g8(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ex).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ex).join(`
`)).length>0&&(g+=`
`)):(h=[lx(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ex).join(`
`),g=[lx(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=m8[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=f8(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Y.getLuminanceCoefficients(h8),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${h8.x.toFixed(4)}, ${h8.y.toFixed(4)}, ${h8.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ex).join(`
`)),o=ix(o),o=tx(o,n),o=nx(o,n),s=ix(s),s=tx(s,n),s=nx(s,n),o=sx(o),s=sx(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s8(i,i.VERTEX_SHADER,v),x=s8(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=p8(i,b,`vertex`),n=p8(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o8(i,m),w=_8(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c8)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l8++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var mx=0,hx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gx(e),t.set(e,n)),n}},gx=class{constructor(e){this.id=mx++,this.code=e,this.usedTimes=0}};function _x(e,t,n,r,i,a){let o=new dl,s=new hx,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_y[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,F=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,et=ue&&!!i.anisotropyMap,tt=de&&!!i.clearcoatMap,nt=de&&!!i.clearcoatNormalMap,L=de&&!!i.clearcoatRoughnessMap,R=fe&&!!i.diffuseRoughnessMap,rt=he&&!!i.iridescenceMap,it=he&&!!i.iridescenceThicknessMap,at=ge&&!!i.sheenColorMap,z=ge&&!!i.sheenRoughnessMap,ot=!!i.specularMap,B=!!i.specularColorMap,V=!!i.specularIntensityMap,st=_e&&!!i.transmissionMap,ct=_e&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,ft=!!i.alphaHash,pt=!!i.extensions,mt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(mt=e.toneMapping);let ht=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,gt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Y.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ht.length-1:null,envMapSize:re?ht[0].width:null,aoMap:ie,lightMap:ae,bumpMap:F,normalMap:I,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:et,clearcoat:de,clearcoatMap:tt,clearcoatNormalMap:nt,clearcoatRoughnessMap:L,diffuseRoughness:fe,diffuseRoughnessMap:R,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:rt,iridescenceThicknessMap:it,sheen:ge,sheenColorMap:at,sheenRoughnessMap:z,specularMap:ot,specularColorMap:B,specularIntensityMap:V,transmission:_e,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:ft,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:F&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:et&&p(i.anisotropyMap.channel),clearcoatMapUv:tt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:nt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:it&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:at&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:ot&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:mt,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Y.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Y.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:pt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(pt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_y[t];n=e0.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new px(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function e5(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function t5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r5(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t5),r.length>1&&r.sort(t||n5),i.length>1&&i.sort(t||n5)}}}function i5(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r5,e.set(t,[i])):n>=r.length?(i=new r5,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function a5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new X};break;case`SpotLight`:n={position:new q,direction:new q,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function o5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var s5=0;function c5(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function l5(e){let t=new a5,n=o5(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new el,o=new el;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(c5);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=s5++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function u5(e){let t=new l5(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function d5(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new u5(e),t.set(n,[a])):r>=i.length?(a=new u5(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var f5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p5=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,m5=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],h5=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],g5=new el,_5=new q,e7=new q;function t7(e,t,n){let r=new lg,i=new K,a=new K,o=new pc,s=new a0,c=new o0,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new r0({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:f5,fragmentShader:p5}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new fp;m.setAttribute(`position`,new gf(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new ng(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){U(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hc(i.x,i.y,{format:dr,type:gn,minFilter:on,magFilter:on,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new g_(i.x,i.y,hn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=sr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=H,d.map.depthTexture.magFilter=H}else l.isPointLight?(d.map=new c2(i.x),d.map.depthTexture=new __(i.x,mn)):(d.map=new hc(i.x,i.y),d.map.depthTexture=new g_(i.x,i.y,mn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=sr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=on,d.map.depthTexture.magFilter=on):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=H,d.map.depthTexture.magFilter=H);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),_5.setFromMatrixPosition(l.matrixWorld),e.position.copy(_5),e7.copy(e.position),e7.add(m5[t]),e.up.copy(h5[t]),e.lookAt(e7),e.updateMatrixWorld(),n.makeTranslation(-_5.x,-_5.y,-_5.z),g5.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(g5,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new hc(i.x,i.y,{format:dr,type:gn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n7(e,t){let n=new function(){let t=!1,n=new pc,r=null,i=new pc(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rs[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new pc().fromArray(ee),re=new pc().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),F(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),F(e.CULL_FACE),ce(0);function F(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(F(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?I(e.CULL_FACE):(F(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(F(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:F,disable:I,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):F(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?F(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r7(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):mo(`canvas`)}function v(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?oo:Y.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ne(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let re={[en]:e.REPEAT,[tn]:e.CLAMP_TO_EDGE,[nn]:e.MIRRORED_REPEAT},ie={[H]:e.NEAREST,[rn]:e.NEAREST_MIPMAP_NEAREST,[an]:e.NEAREST_MIPMAP_LINEAR,[on]:e.LINEAR,[sn]:e.LINEAR_MIPMAP_NEAREST,[cn]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function F(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,re[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,re[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,re[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ie[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ie[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function I(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=I(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Y.getPrimaries(Y.workingColorSpace),r=o.colorSpace===``?null:Y.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=_e(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);F(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===cr,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&se(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=py(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=py(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=et(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=et(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=I(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Y.getPrimaries(Y.workingColorSpace),r=o.colorSpace===``?null:Y.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=_e(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(F(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===cr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=et(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ue(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,he(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ge(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ne(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=he(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ge(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(i.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Y.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ne,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ge(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),de(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),F(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),F(c,a),ue(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),F(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function i7(e,t){return{convert:function(n,r=``){let i,a=Y.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a7=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o7=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,s7=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new e1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new r0({vertexShader:a7,fragmentShader:o7,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ng(new u1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c7=class extends is{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new s7,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new gv;T.viewport=new pc;let E=new gv;E.viewport=new pc;let D=[T,E],O=new ry,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new fu,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new fu,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new fu,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?cr:sr,a=_.stencil?tr:mn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hc(d.textureWidth,d.textureHeight,{format:or,type:ln,depthTexture:new g_(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new hc(f.framebufferWidth,f.framebufferHeight,{format:or,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ss*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new hy;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new gv,o.layers.enable(n),o.viewport=new pc,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new e1,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},l7=new el,u7=new J;u7.set(-1,0,0,0,1,0,0,0,1);function d7(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l7.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u7),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,_1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function f7(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var p7=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m7=null;function h7(){return m7===null&&(m7=new ag(p7,16,16,dr,gn),m7.name=`DFG_LUT`,m7.minFilter=on,m7.magFilter=on,m7.wrapS=tn,m7.wrapT=tn,m7.generateMipmaps=!1,m7.needsUpdate=!0),m7}var g7=class{constructor(e={}){let{canvas:t=ho(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ln}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([pr,fr,ur]),g=new Set([ln,mn,fn,tr,_n,er]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=io;let j=0,M=0,N=null,P=-1,ee=null,te=new pc,ne=new pc,re=null,ie=new X(0),ae=0,F=t.width,I=t.height,oe=1,se=null,ce=null,le=new pc(0,0,F,I),ue=new pc(0,0,F,I),de=!1,fe=new lg,pe=new dg,me=!1,he=!1,ge=new el,_e=new q,et=new pc,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function L(){return N===null?oe:1}let R=n;function rt(e,n){return t.getContext(e,n)}let it,at,z,ot,B,V,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,en,tn,nn,H,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),R===null){let t=`webgl2`;if((R=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),W(`WebGLRenderer: `+e.message),e}function on(){it=new c4(R),it.init(),H=new i7(R,it),at=new o2(R,it,e,H),z=new n7(R,it),at.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),ot=new d4(R),B=new e5,V=new r7(R,it,z,B,at,H,ot),st=new s4(T),ct=new gy(R),rn=new i2(R,ct),lt=new l4(R,ct,ot,rn),ut=new p4(R,lt,ct,rn,ot),en=new f4(R,at,V),ht=new s2(B),dt=new _x(T,st,it,at,rn,ht),ft=new d7(T,B),pt=new i5,mt=new d5(it),_t=new r2(T,st,z,ut,p,s),gt=new t7(T,ut,at),an=new f7(R,ot,at,z),tn=new a2(R,it,ot),nn=new u4(R,it,ot),ot.programs=dt.programs,T.capabilities=at,T.extensions=it,T.properties=B,T.renderLists=pt,T.shadowMap=gt,T.state=z,T.info=ot}m!==1009&&(w=new h4(m,t.width,t.height,o,r,i));let sn=new c7(T,R);this.xr=sn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&(oe=e,this.setSize(F,I,!1))},this.getSize=function(e){return e.set(F,I)},this.setSize=function(e,n,r=!0){sn.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(F=e,I=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(F*oe,I*oe).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,I=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.viewport(te.copy(le).multiplyScalar(L()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),z.scissor(ne.copy(ue).multiplyScalar(L()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){z.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=_t.getClearColor(),r=_t.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),_t.dispose(),pt.dispose(),mt.dispose(),V.dispose(),B.dispose(),st.dispose(),ut.dispose(),lt.dispose(),rn.dispose(),an.dispose(),dt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,ir),sn.removeEventListener(`sessionend`,ar),or.stop()};function un(e){e.preventDefault(),_o(`WebGLRenderer: Context Lost.`),E=!0}function dn(){_o(`WebGLRenderer: Context Restored.`),E=!1;let e=ot.autoReset,t=gt.enabled,n=gt.autoUpdate,r=gt.needsUpdate,i=gt.type;on(),ot.autoReset=e,gt.enabled=t,gt.autoUpdate=n,gt.needsUpdate=r,gt.type=i}function pn(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){dt.releaseProgram(e)}),e.isShaderMaterial&&dt.releaseShaderCache(e))})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ni(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=lt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=ct.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*L()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*L()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ct.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function nr(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&ht.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gr(e,t,r),e.side=0,e.needsUpdate=!0,gr(e,t,r),e.side=2):gr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=mt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=ht.init(this.clippingPlanes,he))===!0&&ht.setGlobalState(this.clippingPlanes,t),D!==null&&gt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];nr(o,n,t,e),r.add(o)}else nr(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let rr=null;function ir(){or.stop()}function ar(){or.start()}let or=new hy;or.setAnimationLoop(function(e){rr&&rr(e)}),typeof self<`u`&&or.setContext(self),this.setAnimationLoop=function(e){rr=e,sn.setAnimationLoop(e),e===null?or.stop():or.start()},sn.addEventListener(`sessionstart`,ir),sn.addEventListener(`sessionend`,ar),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=mt.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,uo,t.reversedDepth),he=this.localClippingEnabled,me=ht.init(this.clippingPlanes,he),b=pt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&sr(e,t,-1/0,T.sortObjects)}sr(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(nt=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&_t.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&ht.beginShadows();let i=x.state.shadowsArray;if(gt.render(i,e,t),me===!0&&ht.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)lr(n,r,e,i[t]);nt&&_t.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];cr(b,e,n,n.viewport)}}else r.length>0&&lr(n,r,e,t),nt&&_t.render(e),cr(b,e,t)}N!==null&&M===0&&(V.updateMultisampleRenderTarget(N),V.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rn.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),me===!0&&ht.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function sr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&et.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=ut.update(e),a=e.material;a.visible&&b.push(e,i,a,n,et.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ut.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),et.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),et.copy(e.boundingSphere.center)),et.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,et.z,s,t)}}else a.visible&&b.push(e,i,a,n,et.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)sr(i[e],t,n,r)}function cr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&ht.setGlobalState(T.clippingPlanes,n),r&&z.viewport(te.copy(r)),i.length>0&&dr(i,t,n),a.length>0&&dr(a,t,n),o.length>0&&dr(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function lr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new hc(1,1,{generateMipmaps:!0,type:e?gn:ln,minFilter:cn,samples:Math.max(4,at.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Y.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),nt&&_t.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&ht.setGlobalState(T.clippingPlanes,r),dr(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mr(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function dr(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mr(o,t,n,s,l,c)}}function mr(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function hr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function gr(e,t,n){t.isScene!==!0&&(t=tt);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=dt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=dt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=st.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ti(e,s),d}else s.uniforms=dt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=dt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ht.uniform),ti(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=hr(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function _r(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=gr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function ei(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o8.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ti(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ni(e,t,n,r,i){t.isScene!==!0&&(t=tt),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Y.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=st.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==ee)){let t=e===ee&&r.id===P;ht.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ht.numPlanes||v.numIntersection!==ht.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===hr(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?_r(r,t,i,s,h):gr(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,_e.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=h7()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ri(j,k),a&&r.fog===!0&&ft.refreshFogUniforms(j,a),ft.refreshMaterialUniforms(j,r,oe,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}o8.upload(R,ei(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o8.upload(R,ei(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}function ri(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,z.viewport(te),z.scissor(ne),z.setScissorTest(re),P=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(le).multiplyScalar(oe).floor(),ne.copy(ue).multiplyScalar(oe).floor(),re=de;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(te),z.scissor(ne),z.setScissorTest(re),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function ii(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=at.textureFormatReadable(e.format),t.__typeReadable=at.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=ii(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,H.convert(c),H.convert(l),a)}finally{let e=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=ii(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,H.convert(l),H.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ns(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=H.convert(t.format),_=H.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return uo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Y._getDrawingBufferColorSpace(e),t.unpackColorSpace=Y._getUnpackColorSpace()}},_7=.025;function e9(e){let t=e%8,n=Math.floor(e/8);return{u0:(t*16+_7)/128,u1:((t+1)*16-_7)/128,vTop:1-(n*16+_7)/64,vBottom:1-((n+1)*16-_7)/64}}var t9=[{name:`px`,n:[1,0,0],shade:.84,corners:[{p:[1,0,1],u:0,v:0},{p:[1,0,0],u:1,v:0},{p:[1,1,0],u:1,v:1},{p:[1,1,1],u:0,v:1}]},{name:`nx`,n:[-1,0,0],shade:.8,corners:[{p:[0,0,0],u:0,v:0},{p:[0,0,1],u:1,v:0},{p:[0,1,1],u:1,v:1},{p:[0,1,0],u:0,v:1}]},{name:`py`,n:[0,1,0],shade:1,corners:[{p:[0,1,1],u:0,v:0},{p:[1,1,1],u:1,v:0},{p:[1,1,0],u:1,v:1},{p:[0,1,0],u:0,v:1}]},{name:`ny`,n:[0,-1,0],shade:.54,corners:[{p:[0,0,0],u:0,v:0},{p:[1,0,0],u:1,v:0},{p:[1,0,1],u:1,v:1},{p:[0,0,1],u:0,v:1}]},{name:`pz`,n:[0,0,1],shade:.74,corners:[{p:[0,0,1],u:0,v:0},{p:[1,0,1],u:1,v:0},{p:[1,1,1],u:1,v:1},{p:[0,1,1],u:0,v:1}]},{name:`nz`,n:[0,0,-1],shade:.64,corners:[{p:[1,0,0],u:0,v:0},{p:[0,0,0],u:1,v:0},{p:[0,1,0],u:1,v:1},{p:[1,1,0],u:0,v:1}]}],n9=[.5,.68,.85,1],r9=.87,i9={px:0,nx:0,py:1,ny:1,pz:2,nz:2},a9=class{constructor(){this.positions=[],this.uvs=[],this.colors=[],this.glows=[],this.winds=[],this.indices=[]}get vertexCount(){return this.colors.length/3}vertex(e,t,n,r,i,a,o,s,c,l){return this.positions.push(e,t,n),this.uvs.push(r,i),this.colors.push(a,o,s),this.glows.push(c),this.winds.push(l),this.colors.length/3-1}face(e,t,n,r,i,a){let o=this.vertex(e,t.u0,t.vBottom,...n),s=this.vertex(e,t.u1,t.vBottom,...r),c=this.vertex(e,t.u1,t.vTop,...i),l=this.vertex(e,t.u0,t.vTop,...a);this.indices.push(o,s,c,o,c,l)}toGeometry(){if(this.indices.length===0)return null;let e=new fp;return e.setAttribute(`position`,new Z(this.positions,3)),e.setAttribute(`uv`,new Z(this.uvs,2)),e.setAttribute(`aColor`,new Z(this.colors,3)),e.setAttribute(`aGlow`,new Z(this.glows,1)),e.setAttribute(`aWind`,new Z(this.winds,1)),e.setIndex(new ep(this.indices,1)),e.computeBoundingSphere(),e}},o9=.56;function s9(e,t,n,r,i,a,o,s,c=1){let l=s.n,u=n+l[0],d=r+l[1],f=i+l[2],p=e9(l[1]>0?o.tiles.top:l[1]<0?o.tiles.bottom:o.tiles.side),m=i9[s.name],h=[0,1,2].filter(e=>e!==m),g=o.tint,_=[1,1,1];g===`leaves`?_=t.getTint(n,i,`leaves`):g===`sand`?_=t.getTint(n,i,`sand`):g===`grass`&&!(m===1&&l[1]<0)&&(_=t.getTint(n,i,`grass`));let v=[],y=[];for(let a=0;a<4;a++){let l=s.corners[a],m=l.p[0],g=l.p[1],b=l.p[2],x=u,S=d,C=f,w=[x,S,C],T=[x,S,C],E=[x,S,C],D=h[0],O=h[1],k=l.p[D],A=l.p[O],j=k===1?1:-1,M=A===1?1:-1;w[D]+=j,T[O]+=M,E[D]+=j,E[O]+=M;let N=+!!ot(t.getBlock(w[0],w[1],w[2])),P=+!!ot(t.getBlock(T[0],T[1],T[2])),ee=+!!ot(t.getBlock(E[0],E[1],E[2])),te;te=N&&P?0:3-(N+P+ee),y.push(te);let ne=s.shade*n9[te]*c;v.push(e.vertex(n+m,r+g,i+b,p.u0+(p.u1-p.u0)*l.u,p.vBottom+(p.vTop-p.vBottom)*l.v,ne*_[0],ne*_[1],ne*_[2],o.glow,0))}let b=o.glow,x=e.vertexCount-4;for(let t=0;t<4;t++){let n=x+t,r=y[t],i=s.shade*n9[r]*c;e.colors[n*3]=i*_[0],e.colors[n*3+1]=i*_[1],e.colors[n*3+2]=i*_[2],e.glows[n]=b}y[0]+y[2]<y[1]+y[3]?e.indices.push(v[1],v[2],v[3],v[1],v[3],v[0]):e.indices.push(v[0],v[1],v[2],v[0],v[2],v[3])}function c9(e,t,n,r,i,a,o,s=1){let c=e9(a.tiles.side),l=(x(t,r,o+3)-.5)*.14,u=(x(t+5,r-3,o+4)-.5)*.14,d=a.id===13?.72+x(t,r,o+5)*.2:.86+x(t,r,o+6)*.1,f=.1,p=.9,m=[[[f,f],[p,p]],[[p,f],[f,p]]],h=a.glow,g=[.78,.86,1,.98];m.forEach((i,a)=>{let[[o,f],[p,m]]=i,_=l*(a===0?1:-1),v=u*(a===0?1:-1),y=[[t+o+_,n,r+f+v],[t+p+_,n,r+m+v],[t+p+_,n+d,r+m+v],[t+o+_,n+d,r+f+v]],b=[[c.u0,c.vBottom],[c.u1,c.vBottom],[c.u1,c.vTop],[c.u0,c.vTop]],x=[0,0,1,1],S=[];for(let t=0;t<4;t++){let n=g[t]*s;S.push(e.vertex(y[t][0],y[t][1],y[t][2],b[t][0],b[t][1],n,n,n,h,x[t]))}e.indices.push(S[0],S[1],S[2],S[0],S[2],S[3])})}function l9(e,t,n,r,i,a,o,s){let c=o.n,l=e9(a.tiles.side),u=s?1:r9,d=[];for(let e=0;e<4;e++){let t=o.corners[e];d.push([n+t.p[0],r+(t.p[1]?u:0),i+t.p[2],t.u,t.v])}let f=[],p=c[1]===1;for(let t=0;t<4;t++){let n=d[t],r=o.shade;p&&(r=.96),r*=.92+.08*n[1];let i=p&&t>=2?.25:t>=2?.2:0;f.push(e.vertex(n[0],n[1],n[2],l.u0+(l.u1-l.u0)*n[3],l.vBottom+(l.vTop-l.vBottom)*n[4],r,r,r*1.02,0,i))}e.indices.push(f[0],f[1],f[2],f[0],f[2],f[3])}function u9(e,t,n,r,i,a,o,s,c){let l=e.getBlock(t+o,n+s,r+c);return l!==0&&!!(R(l).opaque||a.cullSame&&l===i)}function d9(e,t,n){let r=new a9,i=new a9,a=t*16,o=n*16,s=new Int16Array(256);for(let t=0;t<16;t++)for(let n=0;n<16;n++){let r=-1;for(let i=e.height-1;i>=0;i--)if(R(e.getBlock(a+n,i,o+t)).opaque){r=i;break}s[t*16+n]=r}for(let t=0;t<e.height;t++)for(let n=0;n<16;n++){let c=o+n;for(let o=0;o<16;o++){let l=a+o,u=e.getBlock(l,t,c);if(u===0)continue;let d=R(u),f=t<s[n*16+o]?o9:1;if(d.cross)c9(r,l,t,c,u,d,e.seed,f);else if(d.liquid){let n=e.getBlock(l,t+1,c)===u;for(let r of t9){let a=r.n;u9(e,l,t,c,u,d,a[0],a[1],a[2])||a[1]===1&&n||l9(i,e,l,t,c,d,r,n)}}else for(let n of t9){let i=n.n;u9(e,l,t,c,u,d,i[0],i[1],i[2])||s9(r,e,l,t,c,u,d,n,f)}}}return{solid:r.toGeometry(),water:i.toGeometry()}}var f9=`
  uniform float uTime;
  attribute vec3 aColor;
  attribute float aGlow;
  attribute float aWind;
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vGlow;
  varying float vFogDepth;
  varying vec3 vWorld;
  void main() {
    vec3 p = position;
    if (aWind > 0.0) {
      float t = uTime;
      float sway = sin(t * 1.5 + position.x * 0.62 + position.z * 0.53) * 0.65
                 + sin(t * 0.83 + position.x * 0.31 - position.z * 0.41) * 0.35;
      p.x += sway * aWind * 0.075;
      p.z += cos(t * 1.22 + position.z * 0.45 + position.x * 0.27) * aWind * 0.06;
    }
    vWorld = p;
    vUv = uv;
    vColor = aColor;
    vGlow = aGlow;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFogDepth = length(mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`,p9=`
  uniform sampler2D uAtlas;
  uniform float uTime;
  uniform float uAlphaTest;
  uniform float uOpacity;
  uniform float uAmbient;
  uniform vec3 uLightColor;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform vec3 uLampPos[MAX_LIGHTS];
  uniform vec3 uLampColor[MAX_LIGHTS];
  uniform float uLampRange[MAX_LIGHTS];
  varying vec2 vUv;
  varying vec3 vColor;
  varying float vGlow;
  varying float vFogDepth;
  varying vec3 vWorld;
  void main() {
    vec4 tex = texture2D(uAtlas, vUv);
    if (tex.a < uAlphaTest) discard;
    vec3 base = tex.rgb * vColor;
    vec3 lit = base * uLightColor * uAmbient;
    float g = clamp(vGlow, 0.0, 1.0);
    lit = mix(lit, tex.rgb * vec3(1.12, 1.1, 1.0), g);
    vec3 lamps = vec3(0.0);
    for (int i = 0; i < MAX_LIGHTS; i++) {
      float range = uLampRange[i];
      if (range > 0.0) {
        vec3 delta = vWorld - uLampPos[i];
        float d = length(delta);
        float att = clamp(1.0 - d / range, 0.0, 1.0);
        att = att * att;
        // 近距离更亮，让星灯像一颗小小的太阳
        float boost = 1.0 + 0.55 * clamp(1.0 - d / 2.2, 0.0, 1.0);
        lamps += uLampColor[i] * att * boost;
      }
    }
    lit += base * lamps;
    float fog = smoothstep(uFogNear, uFogFar, vFogDepth);
    vec3 col = mix(lit, uFogColor, fog);
    gl_FragColor = vec4(col, tex.a * uOpacity);
    #include <colorspace_fragment>
  }
`;function m9(e,t=8){let n=function(e){let t=new h_(e);return t.magFilter=H,t.minFilter=H,t.generateMipmaps=!1,t.colorSpace=io,t.wrapS=tn,t.wrapT=tn,t.needsUpdate=!0,t}(e),r=[],i=[],a=[];for(let e=0;e<t;e++)r.push(new q(0,-1e3,0)),i.push(new q(0,0,0)),a.push(0);let o={uAtlas:{value:n},uTime:{value:0},uAmbient:{value:1},uLightColor:{value:new q(1,1,1)},uFogColor:{value:new q(.68,.84,.95)},uFogNear:{value:58},uFogFar:{value:90},uLampPos:{value:r},uLampColor:{value:i},uLampRange:{value:a}},s={MAX_LIGHTS:t};return{solid:new r0({vertexShader:f9,fragmentShader:p9,uniforms:{...o,uAlphaTest:{value:.5},uOpacity:{value:1}},defines:s,side:2,transparent:!1,depthWrite:!0,depthTest:!0}),water:new r0({vertexShader:f9,fragmentShader:p9,uniforms:{...o,uAlphaTest:{value:.01},uOpacity:{value:.79}},defines:{...s},side:2,transparent:!0,depthWrite:!1,depthTest:!0}),uniforms:o,atlasTexture:n}}function h9(e,t){let n=[],r=[],i=[],a=[],o=(e,t,a,o,s,c,l,u)=>(n.push(e,t,a),r.push(o,s),i.push(c,l,u),n.length/3-1);if(t.cross){let e=e9(t.tiles.side);for(let t of[[[-.45,-.5,0],[.45,-.5,0],[.45,.5,0],[-.45,.5,0]],[[0,-.5,.45],[0,-.5,-.45],[0,.5,-.45],[0,.5,.45]]]){let r=n.length/3;t.forEach((t,n)=>o(t[0],t[1],t[2],n%2==0?e.u0:e.u1,n<2?e.vBottom:e.vTop,1,1,1)),a.push(r,r+1,r+2,r,r+2,r+3)}}else for(let e of t9){let r=e9(e.n[1]>0?t.tiles.top:e.n[1]<0?t.tiles.bottom:t.tiles.side),i=n.length/3,s=e.shade;e.corners.forEach(e=>{o(e.p[0]-.5,e.p[1]-.5,e.p[2]-.5,e.u?r.u1:r.u0,e.v?r.vTop:r.vBottom,s,s,s)}),a.push(i,i+1,i+2,i,i+2,i+3)}let s=new fp;return s.setAttribute(`position`,new Z(n,3)),s.setAttribute(`uv`,new Z(r,2)),s.setAttribute(`color`,new Z(i,3)),s.setIndex(a),s.computeBoundingSphere(),s}var g9=class{constructor(e,t,n,{isMobile:r=!1}={}){this.canvas=e,this.world=t,this.isMobile=r,this.width=1,this.height=1,this.pixelRatio=1,this.renderDistance=r?3:6,this.currentRangeKey=``,this.renderer=new g7({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`,stencil:!1,preserveDrawingBuffer:!1}),this.renderer.outputColorSpace=io,this.renderer.setClearColor(6989528,1),this.renderer.autoClear=!0,this.renderer.info.autoReset=!0,this.scene=new ed,this.camera=new gv(72,1,.07,720),this.camera.rotation.order=`YXZ`,this.scene.add(this.camera),this.materials=m9(n,8),this.chunks=new Map,this.chunkGroup=new uu,this.chunkGroup.matrixAutoUpdate=!1,this.scene.add(this.chunkGroup),this.heldMat=new ch({map:this.materials.atlasTexture,vertexColors:!0,alphaTest:.5,side:2,fog:!1}),this.heldGroup=new uu,this.heldGroup.matrixAutoUpdate=!0,this.camera.add(this.heldGroup),this.heldCaches=new Map,this.heldMesh=null,this.heldId=null,this.heldCurrent=``,this.heldPop=0,this.heldBasePos=new q(.52,-.41,-.9),this.heldBaseRot=new ul(.12,-.55,.06);let i=new c1(new t1(1.006,1.006,1.006));this.highlightMat=new fg({color:0xfff0c4,transparent:!0,opacity:.9,depthTest:!0,depthWrite:!1}),this.highlight=new o_(i,this.highlightMat),this.highlight.visible=!1,this.highlight.renderOrder=6,this.scene.add(this.highlight)}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t);let n=Math.min(window.devicePixelRatio||1,this.isMobile?1.3:1.8);this.setPixelRatio(n)}setPixelRatio(e){this.pixelRatio=e,this.renderer.setPixelRatio(e),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.updateHeldLayout()}updateHeldLayout(){let e=this.width/Math.max(1,this.height);if(this.isMobile)this.heldBasePos.set(.43,-.31,-.86),this.heldGroup.scale.setScalar(.2);else{let t=e>2?.47:.54;this.heldBasePos.set(t,-.42,-.9),this.heldGroup.scale.setScalar(e<1.1?.2:.225)}this.heldGroup.rotation.copy(this.heldBaseRot)}_createChunk(e,t){let n=`${e},${t}`,r=this.chunks.get(n);r&&(r.solid&&(this.chunkGroup.remove(r.solid),r.solid.geometry.dispose()),r.water&&(this.chunkGroup.remove(r.water),r.water.geometry.dispose()));let{solid:i,water:a}=d9(this.world,e,t),o={cx:e,cz:t,solid:null,water:null};if(i){let n=new ng(i,this.materials.solid);n.matrixAutoUpdate=!1,n.updateMatrix(),n.name=`chunk-${e}-${t}`,this.chunkGroup.add(n),o.solid=n}if(a){let n=new ng(a,this.materials.water);n.matrixAutoUpdate=!1,n.updateMatrix(),n.renderOrder=2,n.name=`water-${e}-${t}`,this.chunkGroup.add(n),o.water=n}this.chunks.set(n,o),this.currentRangeKey=``}async buildAllChunks(e){for(let e of this.chunks.values())e.solid&&(this.chunkGroup.remove(e.solid),e.solid.geometry.dispose()),e.water&&(this.chunkGroup.remove(e.water),e.water.geometry.dispose());this.chunks.clear();let t=0;for(let n=0;n<12;n++)for(let r=0;r<12;r++)this._createChunk(r,n),t++,e&&e(t/144),(t%4==0||t===144)&&await new Promise(e=>setTimeout(e,0))}onBlockChanged(e,t,n=!0){let r=Math.floor(e/16),i=Math.floor(t/16),a=(e%16+16)%16,o=(t%16+16)%16,s=new Set([`${r},${i}`]),c=[0],l=[0];a===0&&c.push(-1),a===15&&c.push(1),o===0&&l.push(-1),o===15&&l.push(1);for(let e of c)for(let t of l)(e!==0||t!==0)&&s.add(`${r+e},${i+t}`);for(let e of s){let[t,r]=e.split(`,`).map(Number);t<0||r<0||t>=12||r>=12||n&&this._createChunk(t,r)}}updateVisibility(e,t,n,r=!1){let i=`${e},${t},${n},${+!!r}`;if(i!==this.currentRangeKey){this.currentRangeKey=i;for(let i of this.chunks.values()){let a=r||Math.abs(i.cx-e)<=n&&Math.abs(i.cz-t)<=n;i.solid&&(i.solid.visible=a),i.water&&(i.water.visible=a)}}}updateEnvironment(e,t){let n=this.materials.uniforms;n.uTime.value=t,n.uAmbient.value=e.ambient,n.uLightColor.value.set(e.lightColor.x,e.lightColor.y,e.lightColor.z),n.uFogColor.value.set(e.fogColor.x,e.fogColor.y,e.fogColor.z),n.uFogNear.value=e.fogNear,n.uFogFar.value=e.fogFar,this.renderer.setClearColor(new X(e.fogColor.x,e.fogColor.y,e.fogColor.z))}setLights(e){let t=this.materials.uniforms,n=t.uLampPos.value,r=t.uLampColor.value,i=t.uLampRange.value,a=Math.min(8,e.length);for(let t=0;t<8;t++)if(t<a){let a=e[t];n[t].set(a.x,a.y,a.z),r[t].set(a.r,a.g,a.b),i[t]=a.range}else n[t].set(0,-1e3,0),r[t].set(0,0,0),i[t]=0}setHeldItem(e){if(e===this.heldId)return;this.heldId=e,this.heldMesh&&(this.heldGroup.remove(this.heldMesh),this.heldMesh=null);let t=B[e];if(!t)return;let n=this.heldCaches.get(e);n||(n=new ng(h9(t.id,t),this.heldMat),n.frustumCulled=!1,n.renderOrder=8,this.heldCaches.set(e,n)),this.heldMesh=n,this.heldMesh.scale.setScalar(1),this.heldGroup.add(n),this.heldPop=1}animateHeld(e,t,n){this.heldPop=Math.max(0,this.heldPop-e*4.6);let r=1+Math.sin(this.heldPop*Math.PI)*.1+this.heldPop*.045,i=n.bobAmp||0,a=Math.sin(n.bobTime||0)*.017*i,o=-Math.abs(Math.cos(n.bobTime||0))*.014*i,s=Math.sin(t*1.35)*.006;this.heldGroup.position.set(this.heldBasePos.x+a+(n.swayX||0),this.heldBasePos.y+o+s+(n.swayY||0),this.heldBasePos.z),this.heldGroup.rotation.copy(this.heldBaseRot),this.heldGroup.rotation.z+=Math.sin(t*1.15)*.012+a*.7,this.heldMesh&&(this.heldMesh.scale.setScalar(r),this.heldMesh.rotation.set(.02,n.lookSway||0,0));let c=n.env?n.env.ambient:1,l=n.env?n.env.lightColor:{x:1,y:1,z:1},u=this.heldId===`lantern`||this.heldId===`starflower`,d=u?1:Math.min(1.05,Math.max(.3,.35+c*.65));this.heldMat.color.setRGB(u?1:d*(.45+l.x*.58),u?1:d*(.45+l.y*.58),u?1:d*(.45+l.z*.58))}setTarget(e,t=0){if(!e){this.highlight.visible=!1;return}this.highlight.visible=!0,this.highlight.position.set(e.x+.5,e.y+.5,e.z+.5);let n=Math.max(0,Math.min(1,t||0));this.highlightMat.color.setRGB(1,.86+.09*n,.64+.26*n),this.highlightMat.opacity=.75+.2*Math.sin(performance.now()*.008)}render(){this.renderer.render(this.scene,this.camera)}},_9=[-.32,0,.17,.42],eS=[{top:`#030817`,horizon:`#152744`,fog:`#1a2e4b`,light:`#7c96dd`,cloud:`#5b719e`,halo:`#7698ff`,ambient:.36},{top:`#1f3267`,horizon:`#ef927d`,fog:`#c68d9e`,light:`#ffbd8c`,cloud:`#dca9b9`,halo:`#ffad7b`,ambient:.62},{top:`#407fbd`,horizon:`#f8c694`,fog:`#efc8ab`,light:`#ffd7a6`,cloud:`#ffe8d4`,halo:`#ffd084`,ambient:.84},{top:`#3290dd`,horizon:`#b7e8f8`,fog:`#b5e2f2`,light:`#fff9ea`,cloud:`#ffffff`,halo:`#fff1c2`,ambient:1}],tS={isle:eS,moon:[{top:`#02030d`,horizon:`#1c1742`,fog:`#211b46`,light:`#a9b3ff`,cloud:`#3b356d`,halo:`#b5a4ff`,ambient:.36},{top:`#0d0a25`,horizon:`#5e3a88`,fog:`#5a407c`,light:`#ffc7ee`,cloud:`#8b6caf`,halo:`#dca8ff`,ambient:.5},{top:`#26205d`,horizon:`#ad86c9`,fog:`#9d80b8`,light:`#f4d9ff`,cloud:`#cdb6e6`,halo:`#ffd6f4`,ambient:.64},{top:`#3a3d8b`,horizon:`#d6c6f5`,fog:`#c6b8e9`,light:`#ffffff`,cloud:`#e8ddff`,halo:`#ffe1ff`,ambient:.74}],cloud:[{top:`#111a3d`,horizon:`#2b3563`,fog:`#35426e`,light:`#98adff`,cloud:`#5f6fa6`,halo:`#a8baff`,ambient:.4},{top:`#28417a`,horizon:`#ef8d9f`,fog:`#c994a3`,light:`#ffc3b0`,cloud:`#e4b4c4`,halo:`#ffadc9`,ambient:.68},{top:`#4f7cba`,horizon:`#ffc7c4`,fog:`#f3c3c6`,light:`#fff2d9`,cloud:`#ffe6e8`,halo:`#ffc7d3`,ambient:.88},{top:`#3d9fc2`,horizon:`#d4f4ed`,fog:`#c9ebdf`,light:`#fffef2`,cloud:`#ffffff`,halo:`#ffe4d3`,ambient:1}]};for(let e of Object.values(tS))for(let t of e)t._top=new X(t.top),t._horizon=new X(t.horizon),t._fog=new X(t.fog),t._light=new X(t.light),t._cloud=new X(t.cloud),t._halo=new X(t.halo);function nS(e,t,n=eS){if(e<=_9[0])return rS(n[0],t),t;if(e>=_9[_9.length-1])return rS(n[n.length-1],t),t;let r=0;for(;r<_9.length-2&&e>_9[r+1];)r++;let i=n[r],a=n[r+1],o=y(_9[r],_9[r+1],e);return t.top.copy(i._top).lerp(a._top,o),t.horizon.copy(i._horizon).lerp(a._horizon,o),t.fog.copy(i._fog).lerp(a._fog,o),t.light.copy(i._light).lerp(a._light,o),t.cloud.copy(i._cloud).lerp(a._cloud,o),t.halo.copy(i._halo).lerp(a._halo,o),t.ambient=i.ambient+(a.ambient-i.ambient)*o,t}function rS(e,t){return t.top.copy(e._top),t.horizon.copy(e._horizon),t.fog.copy(e._fog),t.light.copy(e._light),t.cloud.copy(e._cloud),t.halo.copy(e._halo),t.ambient=e.ambient,t}function iS(){return{top:new X,horizon:new X,fog:new X,light:new X,cloud:new X,halo:new X,ambient:1}}function aS(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);for(let e=4;e<60;e+=4)for(let n=4;n<60;n+=4){let r=n+2-32,i=e+2-32,a=Math.hypot(r,i);a<23&&(t.fillStyle=a<12?`#fffbe8`:a<18?`#ffeaa3`:`#ffd073`,t.fillRect(n,e,4,4))}return e}function oS(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);t.imageSmoothingEnabled=!1;for(let e=4;e<60;e+=4)for(let n=4;n<60;n+=4){let r=n+2-31,i=e+2-32,a=Math.hypot(r,i),o=Math.hypot(r+9,i+4);a<22&&o>19&&(t.fillStyle=a>17?`#c5d7f4`:`#f3f7ff`,a<15&&r>3&&(t.fillStyle=`#d8e5fb`),t.fillRect(n,e,4,4))}return t.fillStyle=`#c8d7fb`,t.fillRect(48,16,4,4),t.fillRect(52,26,2,2),t.fillRect(42,6,2,2),e}var sS=class{constructor(e,t){this.scene=e,this.camera=t,this.orbit=new uu,this.orbit.frustumCulled=!1,e.add(this.orbit),this.palette=iS(),this.realm=`isle`,this.rawPalette=eS,this.sunDir=new q(0,1,0),this.moonDir=new q(0,-1,0),this.environment={sunY:1,isNight:!1,ambient:1,lightColor:new q(1,1,1),fogColor:new q(.7,.86,.94),fogNear:60,fogFar:95,daylight:1,phase:`白昼`},this.domeUniforms={uTopColor:{value:new X(`#3290dd`)},uHorizonColor:{value:new X(`#b7e8f8`)},uHaloColor:{value:new X(`#fff1c2`)},uSunDir:{value:new q(0,1,0)}};let n=new r0({uniforms:this.domeUniforms,side:1,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uHaloColor;
        uniform vec3 uSunDir;
        varying vec3 vDir;
        void main() {
          vec3 dir = normalize(vDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.58));
          if (dir.y < 0.0) col = mix(col, uHorizonColor * 0.52, clamp(-dir.y * 1.8, 0.0, 1.0));
          float sd = max(dot(dir, normalize(uSunDir)), 0.0);
          col += uHaloColor * (pow(sd, 26.0) * 0.26 + pow(sd, 5.0) * 0.1);
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
        }
      `});this.dome=new ng(new d1(320,32,20),n),this.dome.renderOrder=-100,this.dome.frustumCulled=!1,this.orbit.add(this.dome);let r=b(358949),i=new Float32Array(1560),a=new Float32Array(1560);for(let e=0;e<520;e++){let t,n,o,s;do t=r()*2-1,n=r()*2-1,o=r()*2-1,s=Math.hypot(t,n,o);while(s>1||s<.1||n<-.04);t/=s,n/=s,o/=s,i[e*3]=t*295,i[e*3+1]=n*295,i[e*3+2]=o*295;let c=r(),l=c>.8?[1,.86,.68]:c>.55?[.75,.87,1]:[.9,.94,1],u=.55+r()*.45;a[e*3]=l[0]*u,a[e*3+1]=l[1]*u,a[e*3+2]=l[2]*u}let o=new fp;o.setAttribute(`position`,new gf(i,3)),o.setAttribute(`color`,new gf(a,3)),this.starMat=new s_({size:1.85,sizeAttenuation:!1,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.stars=new f_(o,this.starMat),this.stars.renderOrder=-90,this.stars.frustumCulled=!1,this.orbit.add(this.stars);let s=new h_(_e(96,`rgba(255,247,219,1)`,`rgba(255,208,120,.72)`,`rgba(255,170,80,0)`));s.colorSpace=io;let c=new h_(_e(96,`rgba(233,244,255,1)`,`rgba(150,193,255,.55)`,`rgba(110,145,255,0)`));c.colorSpace=io,this.sunHaloMat=new am({map:s,transparent:!0,opacity:.72,blending:2,depthWrite:!1,fog:!1}),this.sunHalo=new th(this.sunHaloMat),this.sunHalo.scale.set(125,125,1),this.sunHalo.renderOrder=-80,this.orbit.add(this.sunHalo);let l=new h_(aS());l.colorSpace=io,l.magFilter=H,l.minFilter=H,l.generateMipmaps=!1,this.sunCore=new th(new am({map:l,transparent:!0,depthWrite:!1,fog:!1})),this.sunCore.scale.set(38,38,1),this.sunCore.renderOrder=-79,this.orbit.add(this.sunCore),this.moonHaloMat=new am({map:c,transparent:!0,opacity:.42,blending:2,depthWrite:!1,fog:!1}),this.moonHalo=new th(this.moonHaloMat),this.moonHalo.scale.set(85,85,1),this.moonHalo.renderOrder=-80,this.orbit.add(this.moonHalo);let u=new h_(oS());u.colorSpace=io,u.magFilter=H,u.minFilter=H,u.generateMipmaps=!1,this.moonCore=new th(new am({map:u,transparent:!0,depthWrite:!1,fog:!1})),this.moonCore.scale.set(32,32,1),this.moonCore.renderOrder=-79,this.orbit.add(this.moonCore),this.cloudTexture=new h_(et()),this.cloudTexture.colorSpace=io,this.cloudTexture.wrapS=en,this.cloudTexture.wrapT=en,this.cloudTexture.repeat.set(192*.024,192*.024),this.cloudTexture.magFilter=H,this.cloudTexture.minFilter=H,this.cloudTexture.generateMipmaps=!1,this.cloudMaterial=new ch({map:this.cloudTexture,transparent:!1,alphaTest:.26,side:2,depthWrite:!0,depthTest:!0,fog:!1,color:new X(`#ffffff`)}),this.clouds=new ng(new u1(192*3.2,192*3.2),this.cloudMaterial),this.clouds.rotation.x=-Math.PI/2,this.clouds.position.set(96,72,96),this.clouds.renderOrder=-1,e.add(this.clouds)}setRealm(e){this.realm=tS[e]?e:`isle`,this.rawPalette=tS[this.realm]}update(e,t,n=96){let r=(e%1+1)%1,i=(r-.25)*Math.PI*2;this.sunDir.set(-Math.sin(i),Math.cos(i),-.28).normalize(),this.moonDir.set(Math.sin(i),-Math.cos(i),-.34).normalize();let a=this.sunDir.y,o=nS(a,this.palette,this.rawPalette),s=y(-.12,.24,a),c=1-y(-.16,.06,a),l=this.environment;l.sunY=a,l.daylight=s,l.isNight=c>.58,l.ambient=o.ambient,l.lightColor.set(o.light.r,o.light.g,o.light.b),l.fogColor.set(o.fog.r,o.fog.g,o.fog.b),l.fogNear=n*.56,l.fogFar=n,l.phase=this.phaseName(r),l.palette=o;let u=this.camera.position;this.orbit.position.copy(u),this.domeUniforms.uTopColor.value.copy(o.top),this.domeUniforms.uHorizonColor.value.copy(o.horizon),this.domeUniforms.uSunDir.value.copy(this.sunDir);let d=.55+.65*_(1-Math.abs(a),0,1);this.domeUniforms.uHaloColor.value.copy(o.halo).multiplyScalar(d);let f=this.realm===`moon`?.34:this.realm===`cloud`?.05:0;this.starMat.opacity=_((f+c*.92)*(this.realm===`moon`?1.15:1),0,1);let p=.9+.1*Math.sin(t*1.7);this.stars.material.size=1.75+.2*p,this.stars.rotation.y=t*.002,this.sunHalo.position.copy(this.sunDir).multiplyScalar(245),this.sunCore.position.copy(this.sunDir).multiplyScalar(244),this.moonHalo.position.copy(this.moonDir).multiplyScalar(245),this.moonCore.position.copy(this.moonDir).multiplyScalar(244);let m=a>-.16,h=-a>-.12;return this.sunHalo.visible=m,this.sunCore.visible=m,this.moonHalo.visible=h,this.moonCore.visible=h,this.sunHaloMat.opacity=.45+.45*y(-.16,.12,a),this.moonHaloMat.opacity=.35+.35*c,this.sunCore.material.opacity=.82+.18*s,this.moonCore.material.opacity=.5+.5*c,this.cloudMaterial.color.copy(o.cloud),this.cloudTexture.offset.x=t*.0023%1,this.cloudTexture.offset.y=t*9e-4%1,l}phaseName(e){let t=(e%1+1)%1,n=(t-.25)*Math.PI*2,r=Math.cos(n);return r>.42?`白昼`:r>.05?t<.5?`金色午后`:`暮色将至`:r>-.12?t<.5?`晚霞`:`破晓`:r>-.5?t<.5?`星夜初临`:`黎明之前`:`深蓝星夜`}},cS=new q(0,1,0);function lS(){let e=document.createElement(`canvas`);e.width=32,e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,0,16,16,16);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.3,`rgba(255,255,255,.8)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,32,32);let r=new h_(e);return r.colorSpace=io,r}var uS=class{constructor(e,t=260){this.capacity=t,this.positions=new Float32Array(t*3),this.colors=new Float32Array(t*3),this.velocities=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.gravity=new Float32Array(t),this.baseColor=new Float32Array(t*3),this.cursor=0;for(let e=0;e<t;e++)this.positions[e*3+1]=-1e3;let n=new fp;n.setAttribute(`position`,new gf(this.positions,3)),n.setAttribute(`color`,new gf(this.colors,3)),this.geo=n,this.mat=new s_({size:.2,map:lS(),vertexColors:!0,transparent:!0,opacity:.95,blending:2,depthWrite:!1,fog:!1,sizeAttenuation:!0,alphaTest:.01}),this.points=new f_(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=4,e.add(this.points),this.rng=b(64017)}emit(e,t,n,r,i,a,o,s=1,c=-1.2){let l=this.cursor;this.cursor=(this.cursor+1)%this.capacity,this.positions[l*3]=e,this.positions[l*3+1]=t,this.positions[l*3+2]=n,this.velocities[l*3]=r,this.velocities[l*3+1]=i,this.velocities[l*3+2]=a,this.life[l]=s,this.maxLife[l]=s,this.gravity[l]=c,this.baseColor[l*3]=o[0],this.baseColor[l*3+1]=o[1],this.baseColor[l*3+2]=o[2],this.colors[l*3]=o[0],this.colors[l*3+1]=o[1],this.colors[l*3+2]=o[2]}update(e){if(e<=0)return;let t=this.capacity;for(let n=0;n<t;n++){if(this.life[n]<=0)continue;if(this.life[n]-=e,this.life[n]<=0){this.positions[n*3+1]=-1e3,this.colors[n*3]=0,this.colors[n*3+1]=0,this.colors[n*3+2]=0;continue}this.velocities[n*3+1]+=this.gravity[n]*e,this.positions[n*3]+=this.velocities[n*3]*e,this.positions[n*3+1]+=this.velocities[n*3+1]*e,this.positions[n*3+2]+=this.velocities[n*3+2]*e;let t=_(this.life[n]/this.maxLife[n],0,1),r=t*t;this.colors[n*3]=this.baseColor[n*3]*r,this.colors[n*3+1]=this.baseColor[n*3+1]*r,this.colors[n*3+2]=this.baseColor[n*3+2]*r}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0}},dS=class{constructor(e){this.scene=e,this.elapsed=0,this.links=new uu,this.links.name=`lantern-links`,e.add(this.links),this.beaconGroup=new uu,this.beaconGroup.name=`beacons`,e.add(this.beaconGroup),this.beaconStates=[],this.particles=new uS(e,280),this.rng=b(305441741),this.emitTimer=0,this.coreGeo=new n1(.036,.036,1,5,1,!0),this.glowGeo=new n1(.14,.14,1,7,1,!0),this.linkOnCore=new ch({color:0xffe8aa,transparent:!0,opacity:.94,blending:2,depthWrite:!1,depthTest:!0,side:2,fog:!1}),this.linkOnGlow=new ch({color:0xffc769,transparent:!0,opacity:.16,blending:2,depthWrite:!1,depthTest:!0,side:2,fog:!1}),this.linkOff=new ch({color:9423068,transparent:!0,opacity:.26,blending:2,depthWrite:!1,depthTest:!0,side:2,fog:!1}),this.glowTexture=new h_(_e(96,`rgba(255,255,255,1)`,`rgba(255,255,255,.55)`,`rgba(255,255,255,0)`)),this.glowTexture.colorSpace=io}setNetworks(e){for(let e of[...this.links.children])this.links.remove(e);if(e)for(let t of e){let e=new q(t.a.x+.5,t.a.y+.5,t.a.z+.5),n=new q(t.b.x+.5,t.b.y+.5,t.b.z+.5),r=new q().subVectors(n,e),i=r.length();if(i<.01)continue;let a=new q().addVectors(e,n).multiplyScalar(.5),o=new hs().setFromUnitVectors(cS,r.clone().normalize()),s=new ng(this.coreGeo,t.resonant?this.linkOnCore:this.linkOff);if(s.position.copy(a),s.quaternion.copy(o),s.scale.set(1,i,1),s.renderOrder=3,this.links.add(s),t.resonant){let e=new ng(this.glowGeo,this.linkOnGlow);e.position.copy(a),e.quaternion.copy(o),e.scale.set(1,i,1),e.renderOrder=2,this.links.add(e)}}}syncBeacons(e){for(let e of[...this.beaconGroup.children])this.beaconGroup.remove(e);this.beaconStates=[];for(let t=0;t<e.length;t++){let n=e[t],r=new X(n.color),i=n.x+.5,a=n.baseY+3.05,o=n.z+.5,s=new uu;s.position.set(i,a,o),this.beaconGroup.add(s);let c=new am({map:this.glowTexture,color:r,transparent:!0,opacity:.15,blending:2,depthWrite:!1,fog:!1}),l=new th(c);l.scale.set(2.7,2.7,1),l.position.set(0,.05,0),l.renderOrder=3,s.add(l);let u=new ch({color:n.awake?r:new X(`#7a8dab`),transparent:!0,opacity:n.awake?1:.88,fog:!1}),d=new ng(new l1(.42,0),u);d.scale.set(.82,1.28,.82),d.renderOrder=4,s.add(d);let f=new ch({color:n.awake?0xffffff:0xc2d5ea,transparent:!0,opacity:n.awake?.9:.34,fog:!1}),p=new ng(new l1(.17,0),f);p.scale.set(.75,1.3,.75),p.renderOrder=5,s.add(p);let m=new ch({color:n.awake?r:new X(`#7891a7`),transparent:!0,opacity:n.awake?.86:.36,blending:2,depthWrite:!1,side:2,fog:!1}),h=new ng(new f1(.88,.028,6,40),m);h.rotation.x=Math.PI/2,h.renderOrder=4,s.add(h);let g=m.clone(),_=new ng(new f1(1.04,.016,6,40),g);_.rotation.x=Math.PI/2,_.renderOrder=4,s.add(_);let v=new n1(.16,.46,52,12,1,!0);v.translate(0,26,0);let y=new ch({color:r,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2,fog:!1}),b=new ng(v,y);b.position.set(i,n.baseY+2.05,o),b.visible=!1,b.renderOrder=2,this.beaconGroup.add(b);let x=new n1(.045,.11,52,8,1,!0);x.translate(0,26,0);let S=new ch({color:0xfff8e5,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2,fog:!1}),C=new ng(x,S);C.position.copy(b.position),C.visible=!1,C.renderOrder=2,this.beaconGroup.add(C);let w=new Float32Array(30),T=new Float32Array(30);for(let e=0;e<10;e++){let t=e/10*Math.PI*2,n=.78+e%3*.14;w[e*3]=Math.cos(t)*n,w[e*3+1]=Math.sin(t*2)*.24+.06,w[e*3+2]=Math.sin(t)*n;let i=e%2==0?r:new X(`#fff4cf`);T[e*3]=i.r,T[e*3+1]=i.g,T[e*3+2]=i.b}let E=new fp;E.setAttribute(`position`,new gf(w,3)),E.setAttribute(`color`,new gf(T,3));let D=new s_({size:.13,sizeAttenuation:!0,map:lS(),vertexColors:!0,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1}),O=new f_(E,D);O.renderOrder=4,s.add(O);let k={beacon:n,group:s,halo:l,haloMat:c,crystal:d,crystalMat:u,inner:p,innerMat:f,ringA:h,ringB:_,ringMatA:m,ringMatB:g,beam:b,beamMat:y,beam2:C,beamMat2:S,motes:O,moteMat:D,color:r,dormantColor:new X(`#7a8dab`),awake:n.awake,activationStart:n.awake?-100:0};b.visible=n.awake,C.visible=n.awake,b.scale.y=n.awake?1:.001,C.scale.y=n.awake?1:.001,this.beaconStates.push(k),this.applyBeaconVisual(k,1)}}resetBeacons(e=!1){for(let t of this.beaconStates)t.awake=e,t.activationStart=-100,t.beam.visible=e,t.beam2.visible=e,t.beam.scale.y=e?1:.001,t.beam2.scale.y=e?1:.001,this.applyBeaconVisual(t,1)}activateBeacon(e,t=!1){let n=this.beaconStates[e];n&&(n.awake=!0,n.activationStart=t?-100:this.elapsed,n.beam.visible=!t,n.beam2.visible=!t,n.beam.scale.y=t?1:.001,n.beam2.scale.y=t?1:.001,t&&this.applyBeaconVisual(n,1))}applyBeaconVisual(e,t){let n=e.color,r=e.dormantColor,i=e.awake?y(0,1,t):0;e.crystalMat.color.copy(r).lerp(n,i),e.crystalMat.opacity=v(.86,1,i),e.innerMat.opacity=v(.3,.95,i),e.ringMatA.color.copy(r).lerp(n,i),e.ringMatA.opacity=v(.36,.86,i),e.ringMatB.color.copy(e.ringMatA.color),e.ringMatB.opacity=e.ringMatA.opacity,e.haloMat.opacity=v(.11,.55,i),e.moteMat.opacity=i}update(e,t){this.elapsed=t;let n=.5+.5*Math.sin(t*2.2);this.linkOnCore.opacity=.84+.14*n,this.linkOnGlow.opacity=.11+.09*n,this.linkOff.opacity=.19+.08*(.5+.5*Math.sin(t*1.2+1));for(let e=0;e<this.beaconStates.length;e++){let r=this.beaconStates[e],i=Math.sin(t*1.4+e*1.7)*.09;if(r.crystal.position.y=i,r.inner.position.y=i,r.crystal.rotation.y=t*.65+e,r.inner.rotation.y=-t*1.2+e,r.ringA.rotation.z=t*.34+e*.8,r.ringB.rotation.z=-t*.22+e*1.4,r.ringB.rotation.y=Math.sin(t*.45+e)*.35,r.motes.rotation.y=t*.55+e,r.motes.position.y=i*.7,r.awake){let e=_((t-r.activationStart)/1.6,0,1);this.applyBeaconVisual(r,e);let i=1-(1-e)**3;r.beam.visible=e>0,r.beam2.visible=e>0,r.beam.scale.y=Math.max(.001,i),r.beam2.scale.y=Math.max(.001,i),r.beamMat.opacity=(.18+.1*n)*y(0,.65,e),r.beamMat2.opacity=(.36+.14*n)*y(0,.65,e),r.haloMat.opacity=v(.15,.5,e)+.06*n,r.halo.scale.setScalar(2.7+.22*n);let a=e<1?1+.25*Math.sin(e*Math.PI):1;r.crystal.scale.set(.82*a,1.28*a,.82*a)}else r.beam.visible=!1,r.beam2.visible=!1,this.applyBeaconVisual(r,0),r.crystal.scale.set(.82,1.28,.82)}this.particles.update(e)}burst(e,t,n,r=`#ffd67d`,i=22,a={}){let o=new X(r),s=a.speed??2.2,c=a.life??1,l=a.gravity??-2.4,u=a.up??1.2,d=a.spread??.1,f=this.rng;for(let r=0;r<i;r++){let r=f()*Math.PI*2,i=Math.acos(2*f()-1),a=s*(.3+f()*.7),p=Math.sin(i)*Math.cos(r)*a,m=Math.sin(i)*Math.sin(r)*a,h=Math.cos(i)*a*.65+u*(.4+f()*.8),g=.65+f()*.5;this.particles.emit(e+(f()-.5)*d,t+(f()-.5)*d,n+(f()-.5)*d,p,h,m,[o.r*g,o.g*g,o.b*g],c*(.65+f()*.65),l)}}emitLanternMotes(e,t){if(!e||e.length===0||(this.emitTimer+=t,this.emitTimer<.16))return;this.emitTimer=0;let n=this.rng,r=e[Math.floor(n()*e.length)],i=[`#ffd887`,`#fff2c4`,`#8ce8e0`],a=new X(i[Math.floor(n()*i.length)]),o=.5+n()*.45;this.particles.emit(r.x+.5+(n()-.5)*1.3,r.y+.5+n()*.8,r.z+.5+(n()-.5)*1.3,(n()-.5)*.18,.2+n()*.25,(n()-.5)*.18,[a.r*o,a.g*o,a.b*o],1.5+n()*1.6,.05)}},fS=e=>440*2**((e-69)/12),pS=[60,62,64,67,69,72,74,76,79,81],mS=[57,60,62,64,67,69,72,74,76,79],hS=[[48,55,64,67,72],[45,52,60,64,67],[41,48,57,60,64],[43,50,59,62,67],[48,55,64,67,72],[40,47,55,59,64],[41,48,57,64,69],[43,50,59,62,67]],gS=[[45,52,60,64,67],[41,48,57,60,64],[48,55,64,67,72],[43,50,59,62,67],[45,52,60,64,71],[40,47,55,60,64],[41,48,57,64,69],[50,57,62,65,69]],_S=class{constructor(){this.ctx=null,this.master=null,this.musicBus=null,this.sfxBus=null,this.delay=null,this.ambientGain=null,this.enabled=!0,this.started=!1,this.scene=`menu`,this.tempo=.7,this.nextBeat=0,this.beat=0,this.scaleIndex=4,this.chordIndex=0,this.rng=b(658704),this.noiseBuffer=null,this.ambientSource=null,this.ambientFilter=null,this.volume=.9;try{localStorage.getItem(`starlight-audio-enabled`)===`0`&&(this.enabled=!1)}catch{}}async unlock(){if((this.enabled||this.ctx)&&(this.ctx||this._create(),this.ctx&&this.ctx.state===`suspended`))try{await this.ctx.resume()}catch{}}_create(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e}catch{this.ctx=null;return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=this.enabled?this.volume:0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=3,n.attack.value=.006,n.release.value=.25,this.master.connect(n),n.connect(t.destination),this.musicBus=t.createGain(),this.musicBus.gain.value=.72,this.musicBus.connect(this.master),this.sfxBus=t.createGain(),this.sfxBus.gain.value=.9,this.sfxBus.connect(this.master),this.delay=t.createDelay(1),this.delay.delayTime.value=.39;let r=t.createGain();r.gain.value=.28;let i=t.createGain();i.gain.value=.27;let a=t.createBiquadFilter();a.type=`lowpass`,a.frequency.value=2300,this.delay.connect(a),a.connect(r),r.connect(this.delay),a.connect(i),i.connect(this.master);let o=t.sampleRate*3,s=t.createBuffer(1,o,t.sampleRate),c=s.getChannelData(0),l=b(6669),u=0;for(let e=0;e<o;e++){let t=l()*2-1;u=u*.985+t*.015,c[e]=u*2.3}this.noiseBuffer=s,this.ambientSource=t.createBufferSource(),this.ambientSource.buffer=s,this.ambientSource.loop=!0,this.ambientFilter=t.createBiquadFilter(),this.ambientFilter.type=`lowpass`,this.ambientFilter.frequency.value=520,this.ambientFilter.Q.value=.45,this.ambientGain=t.createGain(),this.ambientGain.gain.value=.055,this.ambientSource.connect(this.ambientFilter),this.ambientFilter.connect(this.ambientGain),this.ambientGain.connect(this.master);try{this.ambientSource.start()}catch{}this.nextBeat=t.currentTime+.35,this.beat=0,this._schedulePad(t.currentTime+.1,0)}setEnabled(e){this.enabled=!!e;try{localStorage.setItem(`starlight-audio-enabled`,this.enabled?`1`:`0`)}catch{}if(!this.ctx)return;let t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.enabled?this.volume:0,t,.04),this.enabled&&this.unlock()}toggle(){return this.setEnabled(!this.enabled),this.enabled}_envGain(e,t,n,r,i,a=1e-4){let o=e.gain;o.cancelScheduledValues(t),o.setValueAtTime(1e-4,t),o.exponentialRampToValueAtTime(Math.max(1e-4,r),t+n),o.exponentialRampToValueAtTime(Math.max(1e-4,a),t+n+i)}_tone({freq:e,freqEnd:t=null,type:n=`sine`,dur:r=.2,gain:i=.08,attack:a=.008,delay:o=0,bus:s=null,detune:c=0,toDelay:l=!1}){if(!this.ctx)return;let u=this.ctx,d=u.currentTime+o,f=u.createOscillator();f.type=n,f.frequency.setValueAtTime(Math.max(20,e),d),t!==null&&f.frequency.exponentialRampToValueAtTime(Math.max(20,t),d+r),c&&(f.detune.value=c);let p=u.createGain();this._envGain(p,d,Math.min(a,r*.4),i,r),f.connect(p),p.connect(s||this.sfxBus),l&&this.delay&&p.connect(this.delay),f.start(d),f.stop(d+r+a+.05)}_noise({dur:e=.12,gain:t=.08,filterType:n=`bandpass`,freq:r=900,q:i=.9,delay:a=0,frequencyEnd:o=null,attack:s=.004,bus:c=null}){if(!this.ctx||!this.noiseBuffer)return;let l=this.ctx,u=l.currentTime+a,d=l.createBufferSource();d.buffer=this.noiseBuffer;let f=l.createBiquadFilter();f.type=n,f.frequency.setValueAtTime(r,u),o&&f.frequency.exponentialRampToValueAtTime(o,u+e),f.Q.value=i;let p=l.createGain();this._envGain(p,u,Math.min(s,e*.3),t,e),d.connect(f),f.connect(p),p.connect(c||this.sfxBus),d.start(u,Math.random()*.8),d.stop(u+e+s+.05)}_bell(e,t,n=.1,r=1.4){this.ctx&&(this._tone({freq:e,type:`sine`,dur:r,gain:n,attack:.008,delay:t,bus:this.musicBus,toDelay:!0}),this._tone({freq:e*2.004,type:`sine`,dur:r*.65,gain:n*.32,attack:.006,delay:t,bus:this.musicBus,toDelay:!0}),this._tone({freq:e*3.01,type:`triangle`,dur:r*.25,gain:n*.11,attack:.004,delay:t,bus:this.musicBus}))}_schedulePad(e,t=0){if(!this.ctx)return;let n=this.ctx,r=this.scene===`night`,i=r?gS:hS,a=i[(this.chordIndex+t)%i.length],o=this.tempo*8.2,s=n.createBiquadFilter();s.type=`lowpass`,s.frequency.value=r?760:980,s.Q.value=.4;let c=n.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(.04,e+2),c.gain.setValueAtTime(.04,e+Math.max(2,o-2.8)),c.gain.exponentialRampToValueAtTime(1e-4,e+o),s.connect(c),c.connect(this.musicBus);for(let t=0;t<a.length;t++){let r=fS(a[t]),i=n.createOscillator();i.type=t===0?`sine`:t<3?`triangle`:`sine`,i.frequency.value=r,i.detune.value=(t%2==0?-1:1)*(2+t*.3);let c=n.createGain();c.gain.value=t===0?.75:t<3?.38:.24,i.connect(c),c.connect(s),i.start(e),i.stop(e+o+.1)}}_scheduleMusicStep(e){if(!this.ctx)return;let t=this.ctx;for(;this.nextBeat<e+.65;){let n=Math.max(this.nextBeat,e+.05),r=this.beat,i=this.scene===`night`,a=i?mS:pS,o=this.scene===`menu`?70:i?62:74;this.tempo=60/o,r%8==0&&(r>0&&(this.chordIndex=(this.chordIndex+1)%(i?gS.length:hS.length)),this._schedulePad(n,0));let s=this.rng(),c=this.scene===`menu`?.35:i?.27:.32;if(this.scene!==`menu`&&s>c){let e=Math.floor(this.rng()*5)-2;this.rng()<.22&&(e*=2),this.scaleIndex=_(this.scaleIndex+e,0,a.length-1);let i=a[this.scaleIndex],o=.036+this.rng()*.026,s=Math.max(0,n-t.currentTime);if(this._bell(fS(i),s,o,1.15+this.rng()*.7),r%4==2&&this.rng()>.55){let e=a[Math.min(a.length-1,this.scaleIndex+2)]+12;this._bell(fS(e),s+.18,o*.45,1.2)}}else if(this.scene===`menu`&&s>.62){let e=a[Math.floor(this.rng()*4)+(i?3:4)],r=Math.max(0,n-t.currentTime);this._bell(fS(e),r,.03,1.6)}this.beat++,this.nextBeat=n+this.tempo}}tick(e,t=`game`){if(!this.ctx)return;let n=e&&e.isNight?`night`:t===`menu`?`menu`:`day`;if(n!==this.scene&&(this.scene=n,this.ctx.state===`running`&&this._schedulePad(this.ctx.currentTime+.15)),this.ctx.state!==`running`)return;let r=this.ctx.currentTime;if(this.nextBeat<r-2&&(this.nextBeat=r+.3),this._scheduleMusicStep(r),this.ambientFilter){let n=t===`menu`?600:this.scene===`night`?390:this.scene===`day`&&e&&e.sunY<.18?700:560;this.ambientFilter.frequency.setTargetAtTime(n,r,1.8)}}sfx(e,t={}){if(this.ctx&&this.enabled)switch(this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{}),e){case`ui`:this._tone({freq:620,freqEnd:760,type:`sine`,dur:.07,gain:.045});break;case`uiSoft`:this._tone({freq:420,type:`sine`,dur:.08,gain:.035});break;case`deny`:this._tone({freq:190,freqEnd:140,type:`triangle`,dur:.16,gain:.07});break;case`open`:this._noise({dur:.08,gain:.025,freq:1900,q:1.2}),this._tone({freq:520,freqEnd:680,type:`sine`,dur:.1,gain:.035});break;case`close`:this._tone({freq:560,freqEnd:400,type:`sine`,dur:.09,gain:.03});break;case`select`:this._tone({freq:740,type:`sine`,dur:.055,gain:.035});break;case`jump`:this._tone({freq:300,freqEnd:460,type:`triangle`,dur:.13,gain:.045});break;case`starJump`:this._tone({freq:520,freqEnd:1040,type:`triangle`,dur:.24,gain:.075}),this._bell(fS(84),.01,.07,.7),this._bell(fS(91),.06,.04,.55);break;case`land`:this._noise({dur:.09,gain:.07,filterType:`lowpass`,freq:320,q:.6}),this._tone({freq:95,freqEnd:60,type:`sine`,dur:.1,gain:.07});break;case`step`:{let e=t.material||`grass`;e===`stone`?(this._noise({dur:.055,gain:.035,freq:1300+Math.random()*350,q:1.5}),this._tone({freq:180+Math.random()*30,freqEnd:110,type:`triangle`,dur:.05,gain:.025})):e===`wood`?(this._tone({freq:150+Math.random()*25,freqEnd:90,type:`triangle`,dur:.065,gain:.04}),this._noise({dur:.04,gain:.025,freq:650,q:1.1})):e===`water`?this._noise({dur:.14,gain:.03,freq:800,q:.6,frequencyEnd:1400}):this._noise({dur:.065,gain:.035,filterType:`lowpass`,freq:680+Math.random()*250,q:.7});break}case`break`:{let e=t.material||`grass`;e===`stone`?(this._noise({dur:.16,gain:.085,freq:1100,q:1.2}),this._tone({freq:240,freqEnd:120,type:`triangle`,dur:.15,gain:.075}),this._tone({freq:1650,freqEnd:980,type:`sine`,dur:.12,gain:.03})):e===`wood`?(this._noise({dur:.13,gain:.075,freq:520,q:1.2}),this._tone({freq:190,freqEnd:105,type:`triangle`,dur:.15,gain:.075})):e===`glass`?(this._tone({freq:1380,freqEnd:870,type:`sine`,dur:.2,gain:.06}),this._noise({dur:.11,gain:.05,freq:2500,q:2}),this._bell(fS(91),.01,.035,.45)):e===`sand`?this._noise({dur:.14,gain:.075,freq:690,q:.5,frequencyEnd:310}):(this._noise({dur:.13,gain:.07,freq:1050,q:.7,frequencyEnd:600}),this._tone({freq:150,freqEnd:90,type:`triangle`,dur:.1,gain:.04}));break}case`place`:{let e=t.material||`stone`;e===`wood`?(this._tone({freq:210,freqEnd:145,type:`triangle`,dur:.1,gain:.09}),this._noise({dur:.065,gain:.045,freq:620,q:1.1})):e===`glass`||e===`lantern`?(this._bell(fS(e===`lantern`?79:86),0,.06,.75),this._tone({freq:260,freqEnd:185,type:`triangle`,dur:.09,gain:.04})):e===`sand`?this._noise({dur:.09,gain:.065,freq:500,q:.5}):(this._tone({freq:170,freqEnd:115,type:`triangle`,dur:.1,gain:.085}),this._noise({dur:.06,gain:.045,freq:900,q:1.1}));break}case`pickup`:this._bell(fS(84),0,.04,.45),this._bell(fS(88),.07,.03,.45);break;case`craft`:this._bell(fS(72),0,.065,.55),this._bell(fS(76),.09,.065,.65),this._bell(fS(79),.18,.07,.9),this._noise({dur:.08,gain:.03,freq:1700,q:1.1});break;case`eat`:this._noise({dur:.08,gain:.065,freq:1400,q:.8}),this._noise({dur:.08,gain:.055,freq:1100,q:.8,delay:.13}),this._tone({freq:460,freqEnd:720,type:`sine`,dur:.16,gain:.04,delay:.24});break;case`hurt`:this._tone({freq:240,freqEnd:85,type:`sawtooth`,dur:.23,gain:.07}),this._noise({dur:.12,gain:.085,filterType:`lowpass`,freq:520,q:.7});break;case`splash`:this._noise({dur:.3,gain:.065,freq:900,q:.5,frequencyEnd:1800});break;case`resonance`:[72,76,79,84].forEach((e,t)=>this._bell(fS(e),t*.085,.085,1.7)),this._bell(fS(60),.02,.055,2);break;case`lanternPlace`:this._bell(fS(79),0,.075,1.25),this._bell(fS(86),.07,.042,1);break;case`beacon`:[60,64,67,72,76,79,84,88].forEach((e,t)=>this._bell(fS(e),t*.12,.11-t*.006,3)),this._tone({freq:130.8,freqEnd:196,type:`sine`,dur:3,gain:.085,attack:.4,bus:this.musicBus}),this._noise({dur:2.2,gain:.025,freq:2800,q:.5,frequencyEnd:6200});break;case`win`:[60,64,67,72,76,79,84,88,91,96].forEach((e,t)=>this._bell(fS(e),t*.14,.1-t*.004,3.4)),this._tone({freq:130.8,type:`sine`,dur:4.5,gain:.1,attack:.6,bus:this.musicBus}),this._tone({freq:196,type:`sine`,dur:4.2,gain:.065,attack:.8,bus:this.musicBus});break;case`quest`:[67,72,76,79].forEach((e,t)=>this._bell(fS(e),t*.1,.075,1.7));break;case`respawn`:[60,67,72,76].forEach((e,t)=>this._bell(fS(e),t*.11,.065,1.6));break;case`portal`:this._noise({dur:.95,gain:.075,freq:420,q:.55,frequencyEnd:3600}),this._tone({freq:196,freqEnd:392,type:`sine`,dur:.75,gain:.055}),[72,76,79,84,88].forEach((e,t)=>this._bell(fS(e),.16+t*.085,.052,1.5))}}};function eC(e){return e?e.includes(`草`)||e.includes(`叶`)||e.includes(`花`)?`grass`:e.includes(`木`)?`wood`:e.includes(`沙`)||e.includes(`土`)?`soil`:e.includes(`星灯`)?`lantern`:e.includes(`璃`)||e.includes(`水晶`)||e.includes(`星辉`)?`glass`:e.includes(`水`)?`water`:(e.includes(`石`)||e.includes(`砖`)||e.includes(`矿`),`stone`):`stone`}var tC=Object.freeze({halfWidth:.3,height:1.8,eyeHeight:1.62,reach:6,reachCreative:7,walkSpeed:4.45,sprintSpeed:6.1,flySpeed:10,flySprintSpeed:14,flyVerticalSpeed:7.2,gravity:26,jumpVelocity:8.6,starJumpVelocity:7.6,maxHealth:10}),nC=1e-4,rC=class{constructor(e){this.world=e,this.pos=new q,this.vel=new q,this.yaw=0,this.pitch=0,this.onGround=!1,this.onGroundLast=!1,this.inWater=!1,this.headUnderwater=!1,this.flying=!1,this.health=tC.maxHealth,this.airJumpsUsed=0,this.maxAirJumps=0,this.coyote=0,this.fallPeak=0,this.bobTime=0,this.bobAmp=0,this.dead=!1,this.spawnTimer=0,this.stepDistance=0,this.hurtCooldown=0,this.resetAtSpawn()}resetAtSpawn(){let e=this.world.spawn;this.pos.set(e.x,e.y,e.z),this.vel.set(0,0,0),this.yaw=e.yaw||0,this.pitch=-.05,this.health=tC.maxHealth,this.dead=!1,this.flying=!1,this.airJumpsUsed=0,this.fallPeak=this.pos.y,this.coyote=0,this.spawnTimer=1.2,this.onGround=this._collidesAt(this.pos.x,this.pos.y-.02,this.pos.z),this.onGroundLast=this.onGround,this.bobTime=0,this.bobAmp=0}teleportTo(e,t,n=this.world.height-2){let r=this.world.surfaceStandingY(e,t,n);this.pos.set(e+.5,r+.002,t+.5),this.vel.set(0,0,0),this.fallPeak=this.pos.y,this.onGround=this._collidesAt(this.pos.x,this.pos.y-.02,this.pos.z),this.onGroundLast=this.onGround,this.airJumpsUsed=0,this.fallPeak=this.pos.y,this.coyote=0}get eyePosition(){return new q(this.pos.x,this.pos.y+tC.eyeHeight,this.pos.z)}getLookDir(e=new q){let t=Math.cos(this.pitch);return e.set(-Math.sin(this.yaw)*t,Math.sin(this.pitch),-Math.cos(this.yaw)*t)}rotateLook(e,t,n=.0022){this.yaw-=e*n,this.pitch=_(this.pitch-t*n,-1.52,1.52),this.yaw>Math.PI*4&&(this.yaw-=Math.PI*4),this.yaw<-Math.PI*4&&(this.yaw+=Math.PI*4)}_isWaterAt(e,t,n){return this.world.getBlock(Math.floor(e),Math.floor(t),Math.floor(n))===l.WATER}_collidesAt(e,t,n){let r=tC.halfWidth-5e-4;if(e-r<0||e+r>192||n-r<0||n+r>192||t<0)return!0;let i=Math.floor(e-r),a=Math.floor(e+r),o=Math.floor(n-r),s=Math.floor(n+r),c=Math.floor(t+nC),l=Math.floor(t+tC.height-nC);for(let e=c;e<=l;e++)for(let t=o;t<=s;t++)for(let n=i;n<=a;n++)if(z(this.world.getBlock(n,e,t)))return!0;return!1}collides(){return this._collidesAt(this.pos.x,this.pos.y,this.pos.z)}intersectsBlock(e,t,n){let r=tC.halfWidth;return this.pos.x+r>e&&this.pos.x-r<e+1&&this.pos.y+tC.height>t&&this.pos.y<t+1&&this.pos.z+r>n&&this.pos.z-r<n+1}toggleFlying(e){return e===`creative`?(this.flying=!this.flying,this.vel.y=0,this.flying&&(this.airJumpsUsed=0),this.flying):(this.flying=!1,!1)}hurt(e,t=`hurt`){if(this.dead||e<=0)return 0;let n=this.health;return this.health=Math.max(0,this.health-e),this.health<=0&&(this.dead=!0),n-this.health}heal(e){let t=this.health;return this.health=Math.min(tC.maxHealth,this.health+e),this.health-t}_moveAxis(e,t){if(t===0)return!1;let n=this.pos[e];if(this.pos[e]=n+t,!this._collidesAt(this.pos.x,this.pos.y,this.pos.z))return!1;let r=0,i=t;for(let t=0;t<11;t++){let t=(r+i)*.5;this.pos[e]=n+t,this._collidesAt(this.pos.x,this.pos.y,this.pos.z)?i=t:r=t}return this.pos[e]=n+r,!0}update(e,t,n){let r={jumped:!1,starJump:!1,landed:!1,fallDistance:0,fallDamage:0,stepped:0,inWater:!1,headUnderwater:!1,hitWall:!1,dodged:!1};if(this.dead||e<=0)return r;n!==`creative`&&this.flying&&(this.flying=!1),this.spawnTimer>0&&(this.spawnTimer=Math.max(0,this.spawnTimer-e));let i=Math.max(1,Math.ceil(e/.012)),a=e/i,o=!!t.jumpPressed,s=this.pos.x,c=this.pos.z;for(let e=0;e<i;e++)this._step(a,t,n,o&&e===0,r);t.jumpPressed=!1;let l=Math.hypot(this.pos.x-s,this.pos.z-c);r.stepped=l,this.stepDistance+=l;let u=this._isWaterAt(this.pos.x,this.pos.y+.12,this.pos.z),d=this._isWaterAt(this.pos.x,this.pos.y+.85,this.pos.z);this.inWater=u||d,this.headUnderwater=this._isWaterAt(this.pos.x,this.pos.y+tC.eyeHeight-.05,this.pos.z),r.inWater=this.inWater,r.headUnderwater=this.headUnderwater;let f=Math.hypot(this.vel.x,this.vel.z);return this.onGround&&!this.flying&&f>.8?(this.bobTime+=e*(f>5?11.5:8.8),this.bobAmp+=(1-this.bobAmp)*Math.min(1,e*9)):this.bobAmp+=(0-this.bobAmp)*Math.min(1,e*8),this.spawnTimer>0&&(r.fallDamage=0),r}_step(e,t,n,r,i){let a=this._isWaterAt(this.pos.x,this.pos.y+.12,this.pos.z),o=this._isWaterAt(this.pos.x,this.pos.y+.85,this.pos.z),s=a||o,c=this.onGround;this.coyote=c?.1:Math.max(0,this.coyote-e);let l=-Math.sin(this.yaw),u=-Math.cos(this.yaw),d=Math.cos(this.yaw),f=-Math.sin(this.yaw),p=_(t.mx||0,-1,1),m=_(t.mz||0,-1,1),h=Math.hypot(p,m);h>1&&(p/=h,m/=h);let g=d*p+l*m,v=f*p+u*m,y=Math.abs(g)+Math.abs(v)>.001,b;r&&!this.flying&&(s?(this.vel.y=Math.max(this.vel.y,4.2),i.jumped=!0,r=!1):c||this.coyote>0?(this.vel.y=tC.jumpVelocity,this.onGround=!1,this.coyote=0,i.jumped=!0,r=!1):this.airJumpsUsed<this.maxAirJumps&&(this.airJumpsUsed++,this.vel.y=tC.starJumpVelocity,i.starJump=!0,r=!1)),b=this.flying?tC.flySpeed:s?3.1:t.sprintHeld&&m>.1?tC.sprintSpeed:tC.walkSpeed;let x=y?g*b:0,S=y?v*b:0,C;if(C=this.flying?1-Math.exp(-8.5*e):s?1-Math.exp(-(y?5:3.2)*e):c?1-Math.exp(-(y?15:12)*e):1-Math.exp(-(y?4.3:1.1)*e),this.vel.x+=(x-this.vel.x)*C,this.vel.z+=(S-this.vel.z)*C,this.flying){let n=((t.jumpHeld||t.jumpPressed?1:0)-!!t.downHeld)*tC.flyVerticalSpeed;this.vel.y+=(n-this.vel.y)*(1-Math.exp(-10*e))}else s?(this.vel.y-=5.5*e,t.jumpHeld&&(this.vel.y+=26*e),this.vel.y*=Math.exp(-2.7*e),this.vel.y=_(this.vel.y,-3.1,3.7),c&&!t.jumpHeld&&(this.vel.y=Math.max(this.vel.y,0))):(this.vel.y-=tC.gravity*e,this.vel.y<-39&&(this.vel.y=-39));let w=this._moveAxis(`x`,this.vel.x*e);w&&(this.vel.x=0);let T=this._moveAxis(`z`,this.vel.z*e);T&&(this.vel.z=0),i.hitWall=i.hitWall||w||T;let E=this.vel.y*e,D=this._moveAxis(`y`,E);if(this.onGround=!1,D&&(E<0&&(this.onGround=!0),this.vel.y=0),!this.onGround&&!this.flying&&this.vel.y<=0&&this._collidesAt(this.pos.x,this.pos.y-.03,this.pos.z)&&(this.onGround=!0),this.onGround||s||this.flying){if(this.onGround&&!c&&!s&&!this.flying){let e=this.fallPeak-this.pos.y;i.landed=!0,i.fallDistance=Math.max(0,e),e>4&&n!==`creative`&&this.spawnTimer<=0&&(i.fallDamage=Math.max(1,Math.floor(e-3)))}this.airJumpsUsed=0,this.fallPeak=this.pos.y}else this.fallPeak=Math.max(this.fallPeak,this.pos.y);this.onGroundLast=c}};function iC(e,t,n,r=tC.reach){let i=t.x,a=t.y,o=t.z,s=Math.floor(i),c=Math.floor(a),u=Math.floor(o),d=n.x,f=n.y,p=n.z,m=d>0?1:d<0?-1:0,h=f>0?1:f<0?-1:0,g=p>0?1:p<0?-1:0,_=m===0?1/0:Math.abs(1/d),v=h===0?1/0:Math.abs(1/f),y=g===0?1/0:Math.abs(1/p),b=m>0?(s+1-i)/d:m<0?(i-s)/-d:1/0,x=h>0?(c+1-a)/f:h<0?(a-c)/-f:1/0,S=g>0?(u+1-o)/p:g<0?(o-u)/-p:1/0,C=0,w=0,T=0,E=0;for(let t=0;t<160;t++){let t=e.getBlock(s,c,u);if(t!==l.AIR&&t!==l.WATER&&R(t).targetable)return{x:s,y:c,z:u,id:t,normal:{x:C,y:w,z:T},distance:E,place:{x:s+C,y:c+w,z:u+T},point:new q(i+d*E,a+f*E,o+p*E)};if(b<=x&&b<=S?(s+=m,E=b,b+=_,C=-m,T=w=0):x<=S?(c+=h,E=x,x+=v,C=0,w=-h,T=0):(u+=g,E=S,S+=y,w=C=0,T=-g),E>r)break}return null}function aC(e,t=r,n=3){let i=Array.from(e.values()),a=i.length,o=t*t,s=Array.from({length:a},()=>[]),c=[];for(let e=0;e<a;e++)for(let t=e+1;t<a;t++){let n=i[e].x-i[t].x,r=i[e].y-i[t].y,a=i[e].z-i[t].z,l=n*n+r*r+a*a;l<=o&&(s[e].push(t),s[t].push(e),c.push({i:e,j:t,d2:l}))}let l=new Int32Array(a).fill(-1),u=[];for(let e=0;e<a;e++){if(l[e]!==-1)continue;let t=u.length,r=[e];l[e]=t;let i=[];for(;r.length;){let e=r.pop();i.push(e);for(let n of s[e])l[n]===-1&&(l[n]=t,r.push(n))}u.push({id:t,nodes:i,resonant:i.length>=n})}let d=new Set;for(let e=0;e<a;e++)u[l[e]].resonant&&d.add(e);let f=[];for(let e of d)f.push(i[e]);c.sort((e,t)=>e.d2-t.d2);let p=Array.from({length:a},(e,t)=>t),m=e=>{for(;p[e]!==e;)p[e]=p[p[e]],e=p[e];return e},h=new Int32Array(a),g=[],_=new Set,v=e=>{let t=`${e.i}-${e.j}`;_.has(t)||(_.add(t),g.push(e),h[e.i]++,h[e.j]++)};for(let e of c){let t=m(e.i),n=m(e.j);t!==n&&(p[t]=n,v(e))}for(let e of c)_.has(`${e.i}-${e.j}`)||h[e.i]<4&&h[e.j]<4&&v(e);let y=g.map(e=>({a:i[e.i],b:i[e.j],resonant:u[l[e.i]].resonant,distance:Math.sqrt(e.d2)})),b=u.filter(e=>e.resonant);return{lanterns:i,edges:y,components:u,resonantComponents:b,resonantLanterns:f,resonant:b.length>0}}var oC=class{constructor(e,t={}){this.world=e,this.onNetworkChange=t.onNetworkChange||null,this.onBeaconAwake=t.onBeaconAwake||null,this.linkRange=r,this.minSize=3,this.beaconRange=8,this.network=aC(e.lanterns,this.linkRange,this.minSize),this.beaconsActivated=[],this.refreshBeaconCounts()}refreshBeaconCounts(){for(let e of this.world.beacons)e.nearResonantCount=0,e.nearLanternCount=0;let e=new Set;for(let t of this.network.resonantLanterns)e.add(`${t.x},${t.y},${t.z}`);let t=this.beaconRange*this.beaconRange;for(let n of this.world.beacons){let r=n.x+.5,i=n.baseY+2,a=n.z+.5;for(let o of this.network.lanterns){let s=o.x+.5-r,c=o.y+.5-i,l=o.z+.5-a;s*s+c*c+l*l<=t&&(n.nearLanternCount++,e.has(`${o.x},${o.y},${o.z}`)&&n.nearResonantCount++)}}}recompute({checkBeacons:e=!0,instant:t=!1,silent:n=!1}={}){let r=this.network,i=aC(this.world.lanterns,this.linkRange,this.minSize);if(this.network=i,this.refreshBeaconCounts(),this.beaconsActivated=[],!n&&this.onNetworkChange&&this.onNetworkChange(i,r,{instant:t}),e)for(let e of this.world.beacons)!e.awake&&e.nearResonantCount>=this.minSize&&(e.awake=!0,this.beaconsActivated.push(e),this.onBeaconAwake&&this.onBeaconAwake(e,{instant:t}));return i}nearestDormantBeacon(e){let t=null,n=1/0;for(let r of this.world.beacons){if(r.awake)continue;let i=r.x+.5-e.x,a=r.baseY+2-e.y,o=r.z+.5-e.z,s=i*i+a*a+o*o;s<n&&(n=s,t=r)}return t?{beacon:t,distance:Math.sqrt(n)}:null}nearestAnyBeacon(e){let t=null,n=1/0;for(let r of this.world.beacons){let i=r.x+.5-e.x,a=r.z+.5-e.z,o=i*i+a*a;o<n&&(n=o,t=r)}return t?{beacon:t,distance:Math.sqrt(n)}:null}};function sC(e,t,n,r,i=!1){let a=e.getBlock(t,n,r),o=e=>e===l.AIR||e===l.RIFT_CORE||i&&e===l.RIFT_PORTAL;if(!o(a))return null;for(let i of[`x`,`z`]){let a=(n,a)=>i===`x`?e.getBlock(n,a,r):e.getBlock(t,a,n),s=i===`x`?t:r,c=s-1;for(;c>=s-8&&a(c,n)!==l.RIFT_FRAME;){if(!o(a(c,n))){c=null;break}c--}if(c===null||a(c,n)!==l.RIFT_FRAME)continue;let u=s+1;for(;u<=s+8&&a(u,n)!==l.RIFT_FRAME;){if(!o(a(u,n))){u=null;break}u++}if(u===null||a(u,n)!==l.RIFT_FRAME)continue;let d=u-c-1;if(d<2||d>5||s<=c||s>=u)continue;let f=e=>{let t=!0;for(let n=c+1;n<=u-1;n++){let r=a(n,e);if(r!==l.RIFT_FRAME&&(t=!1),!o(r)&&r!==l.RIFT_FRAME)return{ok:!1,allFrame:!1}}return{ok:!0,allFrame:t}},p=null;for(let e=n;e>=n-9;e--){let t=f(e);if(!t.ok)break;if(t.allFrame){p=e;break}}if(p===null)continue;let m=null;for(let e=n;e<=n+9;e++){let t=f(e);if(!t.ok)break;if(t.allFrame){m=e;break}}if(m===null)continue;let h=m-p-1;if(h<3||h>6||n<=p||n>=m)continue;let g=!0,_=[];for(let e=p;e<=m&&g;e++){if(a(c,e)!==l.RIFT_FRAME||a(u,e)!==l.RIFT_FRAME){g=!1;break}for(let n=c+1;n<=u-1;n++){let s=a(n,e);if(e===p||e===m){if(s!==l.RIFT_FRAME){g=!1;break}}else{if(!o(s)){g=!1;break}_.push(i===`x`?{x:n,y:e,z:r}:{x:t,y:e,z:n})}}}if(g)return{axis:i,left:c,right:u,bottom:p,top:m,width:d,height:h,cells:_}}return null}function cC(e,t,n,r,i=80){if(e.getBlock(t,n,r)!==l.RIFT_PORTAL)return[];let a=[],o=new Set,s=[[t,n,r]];o.add(`${t},${n},${r}`);let c=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];for(;s.length&&a.length<i;){let[t,n,r]=s.shift();a.push({x:t,y:n,z:r});for(let[i,a,u]of c){let c=t+i,d=n+a,f=r+u,p=`${c},${d},${f}`;o.has(p)||e.getBlock(c,d,f)===l.RIFT_PORTAL&&(o.add(p),s.push([c,d,f]))}}return a}var lC={grass:`#9bce70`,wood:`#c69a60`,stone:`#9eacba`,sand:`#e5cf98`,soil:`#9d7652`,glass:`#bfe8ec`,lantern:`#ffd67d`,water:`#8bdcf0`};function uC(){return{mined:0,placed:0,crafted:0,deaths:0,peakNetwork:0}}function dC(){return{...p}}var fC=class{constructor({world:e,renderer:t,sky:n,fx:r,audio:i}){this.world=e,this.renderer=t,this.sky=n,this.fx=r,this.audio=i,this.player=new rC(e),this.mode=`survival`,this.inventory=dC(),this.selected=0,this.time=.4,this.day=1,this.playTime=0,this.stats=uC(),this.completed=!1,this.air=10,this.drownTimer=0,this.stepAccum=0,this.wasInWater=!1,this.target=null,this.mineKey=``,this.mineTime=0,this.mineProgress=0,this.mineTick=0,this.placeCooldown=0,this.unbreakableToastAt=-10,this.placeDeniedAt=-10,this.fovKick=0,this.starKick=0,this.pendingWin=0,this.env=null,this.lightTimer=0,this.listeners=new Map,this._tmpDir=new q,this._tmpEye=new q,this.beaconColors=e.beacons.map(e=>new X(e.color)),this.lampColor=new X(`#ffd082`),this.lampColorOn=new X(`#ffd88a`),this.playerUnderground=!1,this.mechanics=new oC(e,{onNetworkChange:(e,t,n)=>this._onNetworkChange(e,t,n),onBeaconAwake:(e,t)=>this._onBeaconAwake(e,t)}),this.fx.syncBeacons(e.beacons),this.fx.setNetworks(this.mechanics.network.edges),this.player.resetAtSpawn(),this.renderer.setHeldItem(f[0]),this.refreshLights(!0)}on(e,t){return this.listeners.has(e)||this.listeners.set(e,new Set),this.listeners.get(e).add(t),()=>this.off(e,t)}off(e,t){this.listeners.get(e)?.delete(t)}emit(e,t){let n=this.listeners.get(e);if(n)for(let r of n)try{r(t)}catch(t){console.error(`[${e}] listener failed`,t)}}toast(e,t,n={}){this.emit(`toast`,{title:e,text:t,...n})}get awakeCount(){let e=0;for(let t of this.world.beacons)t.awake&&e++;return e}resetSession(e,t=null,n=`isle`){this.mode=e===`creative`?`creative`:`survival`,this.inventory=dC(),this.selected=0,this.time=.4,this.day=1,this.playTime=0,this.stats=uC(),this.completed=!1,this.air=10,this.drownTimer=0,this.stepAccum=0,this.mineKey=``,this.mineTime=0,this.mineProgress=0,this.mineTick=0,this.placeCooldown=0,this.pendingWin=0,this.target=null,this.playerUnderground=!1,this.fovKick=0,this.starKick=0,t==null?this.world.reset():this.world.reseed(t,n),this.sky.setRealm(this.world.realm),this.fx.syncBeacons(this.world.beacons),this.player.resetAtSpawn(),this.player.maxAirJumps=0,this.wasInWater=!1,this._syncNetworkAndLights(),this.selected=0,this.renderer.setHeldItem(f[0]),this._lastFov=-1,this.emit(`selection`,{index:0}),this.emit(`inventory`,{})}_syncNetworkAndLights(){this.mechanics.recompute({checkBeacons:!1,silent:!0}),this.fx.setNetworks(this.mechanics.network.edges),this.player.maxAirJumps=this.awakeCount,this.refreshLights(!0),this.target=null,this.mineKey=``,this.mineTime=0,this.mineProgress=0,this.placeCooldown=0}loadSession(e){if(!e||typeof e!=`object`)throw Error(`Invalid save`);this.mode=e.mode===`creative`?`creative`:`survival`;let t=Array.isArray(e.mods)?e.mods:Array.isArray(e.diffs)?e.diffs:[],n=Array.isArray(e.beaconsAwake)?e.beaconsAwake:[];if(e.seed!==void 0&&e.seed!==null&&this.world.reseed(e.seed,e.realm||`isle`),this.world.loadDiffs(t,n),this.sky.setRealm(this.world.realm),this.fx.syncBeacons(this.world.beacons),this.inventory=dC(),e.inventory&&typeof e.inventory==`object`)for(let t of Object.keys(this.inventory)){let n=Number(e.inventory[t]);Number.isFinite(n)&&(this.inventory[t]=_(Math.floor(n),0,9999))}if(this.selected=_(Number.isInteger(e.selected)?e.selected:0,0,f.length-1),this.time=Number.isFinite(e.time)?(e.time%1+1)%1:.4,this.day=Number.isFinite(e.day)?Math.max(1,Math.floor(e.day)):1,this.playTime=Number.isFinite(e.playTime)?Math.max(0,e.playTime):0,this.stats=uC(),e.stats&&typeof e.stats==`object`)for(let t of Object.keys(this.stats)){let n=Number(e.stats[t]);Number.isFinite(n)&&n>=0&&(this.stats[t]=Math.floor(n))}let r=this.awakeCount>=this.world.beacons.length;this.completed=!!e.completed||r,this.pendingWin=0,this.air=10,this.drownTimer=0,this.stepAccum=0,this.mineKey=``,this.mineTime=0,this.mineProgress=0,this.mineTick=0,this.placeCooldown=0,this.target=null,this.playerUnderground=this.world.isUndergroundAt(this.player.pos.x,this.player.pos.y,this.player.pos.z),this.fovKick=0,this.starKick=0,this._restorePlayer(e.player),this.player.maxAirJumps=this.awakeCount,this.player.airJumpsUsed=0,this.player.flying=!1,this.wasInWater=this.player.inWater,this._syncNetworkAndLights(),this.renderer.setHeldItem(f[this.selected]),this._lastFov=-1,this.emit(`selection`,{index:this.selected}),this.emit(`inventory`,{})}serialize(){let t=this._serializePlayer();return{v:4,appVersion:e,mode:this.mode,seed:this.world.seed,realm:this.world.realm,time:this.time,day:this.day,playTime:this.playTime,stats:{...this.stats},completed:this.completed,selected:this.selected,inventory:{...this.inventory},beaconsAwake:this.world.beacons.filter(e=>e.awake).map(e=>e.id),mods:this.world.getDiffArray(),player:t,savedAt:Date.now()}}_serializePlayer(){let e=this.player,t=!e.dead&&e.health>0,n=this.world.spawn;return t?{x:e.pos.x,y:e.pos.y,z:e.pos.z,yaw:e.yaw,pitch:e.pitch,health:_(e.health,1,tC.maxHealth)}:{x:n.x,y:n.y,z:n.z,yaw:n.yaw||0,pitch:-.05,health:tC.maxHealth}}_restorePlayer(e){if(this.player.resetAtSpawn(),!e||typeof e!=`object`)return!1;let t=Number(e.x),n=Number(e.y),r=Number(e.z),i=Number(e.yaw),a=Number(e.pitch);if(!(Number.isFinite(t)&&Number.isFinite(n)&&Number.isFinite(r)&&t>.4&&t<191.6&&r>.4&&r<191.6&&n>.5&&n<this.world.height)||(this.player.pos.set(t,n,r),this.player.collides()))return!1;this.player.yaw=Number.isFinite(i)?i:0,this.player.pitch=Number.isFinite(a)?_(a,-1.52,1.52):-.05;let o=Number(e.health);return this.player.health=Number.isFinite(o)?_(o,1,tC.maxHealth):tC.maxHealth,this.player.vel.set(0,0,0),this.player.onGround=this.player._collidesAt(t,n-.025,r),this.player.fallPeak=n,this.player.dead=!1,this.player.spawnTimer=.8,!0}snapshotDimensionState(){return{mods:this.world.getDiffArray(),beaconsAwake:this.world.beacons.filter(e=>e.awake).map(e=>e.id),player:this._serializePlayer(),completed:!!this.completed}}switchDimension(e,t=null){return s[e]?(this.world.reseed(this.world.seed,e),t&&this.world.loadDiffs(t.mods||[],t.beaconsAwake||[]),this.sky.setRealm(e),this.fx.syncBeacons(this.world.beacons),this.player.resetAtSpawn(),t&&t.player&&this._restorePlayer(t.player),this.player.maxAirJumps=this.awakeCount,this.player.airJumpsUsed=0,this.player.flying=!1,this.completed=!!(t&&t.completed)||this.awakeCount>=this.world.beacons.length,this.pendingWin=0,this.air=10,this.drownTimer=0,this.stepAccum=0,this.mineKey=``,this.mineTime=0,this.mineProgress=0,this.mineTick=0,this.placeCooldown=0,this.target=null,this.playerUnderground=!1,this.fovKick=0,this.starKick=0,this.wasInWater=this.player.inWater,this._syncNetworkAndLights(),this.renderer.setHeldItem(f[this.selected]),this._lastFov=-1,this.emit(`selection`,{index:this.selected}),!0):!1}getCount(e){return this.inventory[e]||0}isInfinite(e){return this.mode===`creative`&&(f.includes(e)||e===`apple`)}addItem(e,t){if(!d[e]||!Number.isFinite(t)||t<=0)return 0;let n=this.inventory[e]||0;this.inventory[e]=_(n+Math.floor(t),0,9999);let r=this.inventory[e]-n;return r>0&&this.emit(`inventory`,{item:e,delta:r}),r}removeItem(e,t){if(!d[e]||t<=0)return!1;let n=this.inventory[e]||0;return n<t?!1:(this.inventory[e]=n-t,this.emit(`inventory`,{item:e,delta:-t}),!0)}canCraft(e){if(this.mode===`creative`)return!1;for(let[t,n]of Object.entries(e.inputs))if((this.inventory[t]||0)<n)return!1;return!0}craftRecipe(e){let t=m.find(t=>t.id===e);if(!t)return{ok:!1,reason:`unknown`};if(this.mode===`creative`)return this.audio.sfx(`deny`),{ok:!1,reason:`creative`};if(!this.canCraft(t))return this.audio.sfx(`deny`),{ok:!1,reason:`materials`};for(let[e,n]of Object.entries(t.inputs))this.inventory[e]-=n;for(let[e,n]of Object.entries(t.outputs))this.inventory[e]=_((this.inventory[e]||0)+n,0,9999);return this.stats.crafted++,this.audio.sfx(`craft`),this.emit(`inventory`,{crafted:t.id}),this.emit(`crafted`,{recipe:t}),this.toast(`制作完成 · ${t.name}`,`新的材料已经放进背包。`,{kind:`craft`,icon:t.icon}),{ok:!0}}eatApple(){if(this.mode===`creative`)return this.audio.sfx(`deny`),{ok:!1,reason:`creative`};if(this.player.health>=tC.maxHealth)return{ok:!1,reason:`full`};if((this.inventory.apple||0)<=0)return this.audio.sfx(`deny`),{ok:!1,reason:`none`};this.inventory.apple--;let e=this.player.heal(3);return this.audio.sfx(`eat`),this.emit(`inventory`,{item:`apple`,delta:-1}),this.emit(`health`,{health:this.player.health}),this.toast(`清甜的星屿苹果`,`恢复了 ${e} 颗心。`,{kind:`heal`,icon:`apple`}),{ok:!0,healed:e}}setSelected(e){let t=_(e|0,0,f.length-1);t!==this.selected&&(this.selected=t,this.renderer.setHeldItem(f[t]),this.audio.sfx(`select`),this.emit(`selection`,{index:t}))}update(e,t,n){if(this.player.dead){this.idleVisuals(e,n);return}this.time+=e/420,this.time>=1&&(--this.time,this.day++,this.audio.sfx(`quest`),this.toast(`第 ${this.day} 天 · 新的清晨`,`星灯仍然亮着，继续去唤醒下一座信标吧。`,{kind:`day`,icon:`sun`})),this.playTime+=e,this.pendingWin>0&&(this.pendingWin-=e,this.pendingWin<=0&&(this.pendingWin=0,this.emit(`victory`,{stats:{...this.stats},day:this.day,playTime:this.playTime}))),this.player.maxAirJumps=this.awakeCount;let r=this.player.update(e,t,this.mode);this._handlePlayerEvents(r,t,e,n),this.updateCameraState(e,t),this.playerUnderground=this.world.isUndergroundAt(this.player.pos.x,this.player.pos.y,this.player.pos.z),this._updateInteractions(e,t,n),this._updateBreath(e),this.lightTimer-=e,this.lightTimer<=0&&this.refreshLights(!0);let i=this.renderer.renderDistance*16+6,a=this.sky.update(this.time,n,i);this.env=a,this.renderer.updateEnvironment(a,n),this.fx.update(e,n),this.fx.emitLanternMotes(this.mechanics.network.resonantLanterns,e),this.renderer.setTarget(this.target,this.mineProgress);let o=this.player;this.renderer.animateHeld(e,n,{bobAmp:o.bobAmp,bobTime:o.bobTime,env:a,lookSway:-(t.mx||0)*.07})}_handlePlayerEvents(e,t,n,r){let i=this.player;if(e.jumped&&this.audio.sfx(`jump`),e.starJump&&(this.audio.sfx(`starJump`),this.starKick=2.8,this.fx.burst(i.pos.x,i.pos.y+.25,i.pos.z,`#a9f0e5`,24,{speed:2.3,life:.85,gravity:-.8,up:.6,spread:.25}),this.fx.burst(i.pos.x,i.pos.y+.3,i.pos.z,`#ffe4a2`,10,{speed:1.5,life:.7,gravity:-1.2,up:.5,spread:.2}),this.emit(`starJump`,{})),e.landed&&(e.fallDistance>.85&&this.audio.sfx(`land`),e.fallDamage>0&&this.applyDamage(e.fallDamage,`fall`)),e.inWater&&!this.wasInWater&&(this.audio.sfx(`splash`),this.fx.burst(i.pos.x,i.pos.y+.3,i.pos.z,`#b3e7f2`,16,{speed:1.9,life:.65,gravity:-5,up:1.6,spread:.3})),this.wasInWater=e.inWater,e.stepped>1e-4&&i.onGround&&!i.flying){this.stepAccum+=e.stepped;let n=t.sprintHeld&&Math.hypot(i.vel.x,i.vel.z)>5?2.35:1.85;if(this.stepAccum>=n){this.stepAccum%=n;let e=Math.floor(i.pos.x),t=Math.floor(i.pos.y-.12),r=Math.floor(i.pos.z),a=eC(R(this.world.getBlock(e,t,r)).name);this.audio.sfx(`step`,{material:a===`lantern`||a===`glass`?`stone`:a})}}}updateCameraState(e,t){let n=this.player,r=this.renderer.camera,i=Math.cos(n.yaw),a=-Math.sin(n.yaw),o=Math.sin(n.bobTime*.5)*.022*n.bobAmp,s=Math.sin(n.bobTime*2)*.016*n.bobAmp;r.position.set(n.pos.x+i*o,n.pos.y+tC.eyeHeight+s,n.pos.z+a*o),r.rotation.order=`YXZ`,r.rotation.set(n.pitch,n.yaw,Math.sin(n.bobTime)*.004*n.bobAmp);let c=n.onGround&&!n.flying&&t.sprintHeld&&Math.hypot(n.vel.x,n.vel.z)>4.8?3.2:0;this.fovKick+=(c-this.fovKick)*(1-Math.exp(-6*e)),this.starKick*=Math.exp(-3.8*e),this.starKick<.01&&(this.starKick=0);let l=(this.renderer.isMobile?76:72)+this.fovKick+this.starKick;(this._lastFov===void 0||Math.abs(l-this._lastFov)>.015)&&(r.fov=l,r.updateProjectionMatrix(),this._lastFov=l);let u=Math.floor(r.position.x/16),d=Math.floor(r.position.z/16);this.renderer.updateVisibility(u,d,this.renderer.renderDistance,!1)}_updateInteractions(e,t,n){let r=this.renderer.camera,i=this.player.getLookDir(this._tmpDir),a=this.mode===`creative`?tC.reachCreative:tC.reach;this.placeCooldown=Math.max(0,this.placeCooldown-e);let o=iC(this.world,r.position,i,a);if(this.target=o,o&&t.mining){let t=R(o.id);if(t.unbreakable)this.mineKey=``,this.mineTime=0,this.mineProgress=0,n-this.unbreakableToastAt>2.2&&(this.unbreakableToastAt=n,this.audio.sfx(`deny`),this.toast(`信标受到星辉守护`,`它无法被挖掘。试试在它周围点亮三盏星灯。`,{kind:`info`,icon:`beacon`}));else{let n=`${o.x},${o.y},${o.z}`;if(n!==this.mineKey&&(this.mineKey=n,this.mineTime=0,this.mineProgress=0,this.mineTick=0),this.mode===`creative`)this.mineTick-=e,this.mineTick<=0?(this._breakBlock(o),this.mineTick=.16,this.mineKey=``,this.mineTime=0,this.mineProgress=0,this.target=null,o=null):this.mineProgress=.55;else{this.mineTime+=e;let n=Math.max(.05,t.hardness);this.mineProgress=_(this.mineTime/n,0,1),this.mineTime>=n&&(this._breakBlock(o),this.mineKey=``,this.mineTime=0,this.mineProgress=0,this.target=null,o=null,this.mineTick=.08)}}}else this.mineKey=``,this.mineTime=0,this.mineProgress=0,t.mining||(this.mineTick=0);if(o&&(t.placeQueued||t.placing)){if(o.id===l.RIFT_PORTAL){(t.placeQueued||this.placeCooldown<=0)&&(this.placeCooldown=.45,t.placeQueued=!1,t.placing=!1,this.audio.sfx(`open`),this.emit(`portalUse`,{x:o.x,y:o.y,z:o.z}));return}if(o.id===l.RIFT_FRAME&&f[this.selected]===`rift_core`){(t.placeQueued||this.placeCooldown<=0)&&(this.placeCooldown=.45,t.placeQueued=!1,t.placing=!1,this._tryIgnitePortalFromFrame(o,n));return}}t.placeQueued||t.placing?(t.placeQueued||this.placeCooldown<=0)&&(this._placeSelected(o,n),t.placeQueued=!1,this.placeCooldown=.23):t.placeQueued=!1}_breakBlock(e){let t=R(e.id);if(t.unbreakable)return!1;if(e.id===l.RIFT_PORTAL)return this._closePortalAt(e.x,e.y,e.z)>0&&(this.stats.mined++,this.toast(`星界之门熄灭了`,`星界框石仍在；手持星界核心右键框石，可以重新点燃它。`,{kind:`info`,icon:`worlds`}),this.emit(`portalClosed`,{x:e.x,y:e.y,z:e.z}),!0);if(!this.world.setBlock(e.x,e.y,e.z,l.AIR,!0).changed)return!1;this.renderer.onBlockChanged(e.x,e.z),this.stats.mined++;let n=eC(t.name),r=lC[n]||lC.stone;if(e.id===l.LANTERN&&(r=lC.lantern),(e.id===l.STARFLOWER||e.id===l.SPROUT)&&(r=lC.grass),e.id===l.STAR_ORE&&(r=`#a9e7df`),e.id===l.RIFT_FRAME&&(r=`#5663b5`),e.id===l.RIFT_CORE&&(r=`#a9f4e8`),e.id===l.MOONBRICK&&(r=`#d4c1ef`),e.id===l.CLOUDLAMP&&(r=`#ffc79a`),this.fx.burst(e.x+.5,e.y+.5,e.z+.5,r,14,{speed:1.5,life:.55+Math.random()*.2,gravity:-4.2,up:.7,spread:.55}),this.audio.sfx(`break`,{material:e.id===l.LANTERN?`glass`:n}),this.mode!==`creative`){let t=it(e.id);if(t&&Math.random()<=(t.chance??1)){let e=t.min+Math.floor(Math.random()*(t.max-t.min+1));e>0&&(this.addItem(t.id,e),t.id===`stardust`?(this.audio.sfx(`pickup`),this.toast(`获得 星尘 ×${e}`,`在背包里用它和木板制作更多星灯。`,{kind:`pickup`,icon:`stardust`})):t.id===`apple`&&(this.audio.sfx(`pickup`),this.toast(`发现 星屿苹果 ×${e}`,`在背包里吃一个可以恢复 3 颗心。`,{kind:`pickup`,icon:`apple`})))}}return e.id===l.LANTERN?(this.toast(`收回一盏星灯`,`它已经回到你的背包。`,{kind:`info`,icon:`lantern`}),this.mechanics.recompute({checkBeacons:!0})):e.id===l.RIFT_FRAME&&this._closePortalsNear(e.x,e.y,e.z),this.emit(`blockBroken`,{x:e.x,y:e.y,z:e.z,id:e.id}),!0}_placeSelected(e,t){if(!e)return!1;let n=f[this.selected],r=u[n];if(r===void 0)return!1;let i=R(e.id),a,o,s;if(at(e.id)&&!i.liquid?(a=e.x,o=e.y,s=e.z):(a=e.place.x,o=e.place.y,s=e.place.z),!this.world.inBounds(a,o,s)||!at(this.world.getBlock(a,o,s)))return!1;if(this.player.intersectsBlock(a,o,s)&&R(r).solid)return t-this.placeDeniedAt>1.5&&(this.placeDeniedAt=t,this.audio.sfx(`deny`),this.toast(`这里太挤啦`,`别把方块放进自己站的位置。`,{kind:`info`,icon:`info`})),!1;if(this.mode!==`creative`&&(this.inventory[n]||0)<=0)return t-this.placeDeniedAt>1.5&&(this.placeDeniedAt=t,this.audio.sfx(`deny`),this.toast(`${d[n].name}用完了`,`按 E 打开背包，用星尘和木板制作更多星灯。`,{kind:`info`,icon:`lantern`})),!1;if(!this.world.setBlock(a,o,s,r,!0).changed)return!1;this.mode!==`creative`&&(this.inventory[n]--,this.emit(`inventory`,{item:n,delta:-1})),this.stats.placed++,this.renderer.onBlockChanged(a,s);let c=eC(R(r).name),p=r===l.RIFT_CORE&&this._tryIgnitePortalAt(a,o,s);return r===l.LANTERN?(this.audio.sfx(`lanternPlace`),this.fx.burst(a+.5,o+.5,s+.5,`#ffe29a`,20,{speed:2,life:.9,gravity:-1.1,up:1,spread:.35}),this.mechanics.recompute({checkBeacons:!0})):p||(this.audio.sfx(`place`,{material:c}),this.fx.burst(a+.5,o+.15,s+.5,lC[c]||`#d7c9a7`,7,{speed:.9,life:.4,gravity:-3.2,up:.6,spread:.4})),this.emit(`blockPlaced`,{x:a,y:o,z:s,id:r}),!0}_ignitePortal(e){if(!e)return!1;let t=new Set;for(let n of e.cells)this.world.setBlock(n.x,n.y,n.z,l.RIFT_PORTAL,!0),t.add(`${n.x},${n.z}`);for(let e of t){let[t,n]=e.split(`,`).map(Number);this.renderer.onBlockChanged(t,n)}let n=e.cells[Math.floor(e.cells.length/2)];return this.fx.burst(n.x+.5,n.y+.5,n.z+.5,`#9fe9ff`,26,{speed:1.8,life:1,gravity:-.7,up:1.2,spread:.55}),this.audio.sfx(`portal`),this.toast(`星界之门已点燃`,`右键发光的星界幕（手机：对准后点按「放置」），就能选择要去的星域。`,{kind:`info`,icon:`worlds`}),this.emit(`portalLit`,{axis:e.axis,width:e.width,height:e.height}),!0}_tryIgnitePortalAt(e,t,n){let r=sC(this.world,e,t,n);return r?this._ignitePortal(r):!1}_tryIgnitePortalFromFrame(e,t){if(!e||e.id!==l.RIFT_FRAME||f[this.selected]!==`rift_core`)return!1;if(this.mode!==`creative`&&(this.inventory.rift_core||0)<=0)return t-this.placeDeniedAt>1.2&&(this.placeDeniedAt=t,this.audio.sfx(`deny`),this.toast(`还没有星界核心`,`用星界框石与星尘制作，或在背包里看看材料。`,{kind:`info`,icon:`rift_core`})),!1;let n=null;for(let t=-2;t<=2&&!n;t++)for(let r=-2;r<=2&&!n;r++)for(let i=-2;i<=2&&!n;i++){if(i===0&&t===0&&r===0)continue;let a=e.x+i,o=e.y+t,s=e.z+r,c=this.world.getBlock(a,o,s);if(c!==l.AIR&&c!==l.RIFT_CORE)continue;let u=sC(this.world,a,o,s);u&&(n=u)}return n?(this.mode!==`creative`&&(this.inventory.rift_core=Math.max(0,(this.inventory.rift_core||0)-1),this.emit(`inventory`,{item:`rift_core`,delta:-1})),this._ignitePortal(n)):(t-this.placeDeniedAt>1.5&&(this.placeDeniedAt=t,this.audio.sfx(`deny`),this.toast(`星界框石还没有围成门`,`需要 4×5 的外框，内部留出至少 2×3 的空位（最大 5×6 内部）。`,{kind:`info`,icon:`rift_frame`})),!1)}_closePortalAt(e,t,n){let r=cC(this.world,e,t,n);if(!r.length)return 0;let i=new Set;for(let e of r)this.world.setBlock(e.x,e.y,e.z,l.AIR,!0),i.add(`${e.x},${e.z}`);for(let e of i){let[t,n]=e.split(`,`).map(Number);this.renderer.onBlockChanged(t,n)}return this.fx.burst(e+.5,t+.5,n+.5,`#b69cff`,20,{speed:1.4,life:.7,gravity:-1.2,up:.8,spread:.5}),this.audio.sfx(`portal`),r.length}_closePortalsNear(e,t,n){for(let r=-3;r<=3;r++)for(let i=-3;i<=3;i++)for(let a=-3;a<=3;a++){if(this.world.getBlock(e+a,t+r,n+i)!==l.RIFT_PORTAL)continue;let o=this._closePortalAt(e+a,t+r,n+i);if(o>0)return this.toast(`星界之门熄灭了`,`门框缺了一块；补好星界框石、再用星界核心点燃即可。`,{kind:`info`,icon:`worlds`}),this.emit(`portalClosed`,{x:e,y:t,z:n}),o}return 0}_updateBreath(e){this.mode===`creative`?(this.air=10,this.drownTimer=0):this.player.headUnderwater?(this.air=Math.max(0,this.air-e),this.air<=0?(this.drownTimer-=e,this.drownTimer<=0&&(this.drownTimer=1.25,this.applyDamage(1,`drown`))):this.drownTimer=0):(this.air=Math.min(10,this.air+e*5),this.drownTimer=0)}applyDamage(e,t=`fall`){if(this.mode===`creative`||this.player.dead)return;let n=this.player.hurt(e,t);n<=0||(this.audio.sfx(`hurt`),this.emit(`damage`,{amount:n,reason:t,health:this.player.health}),this.emit(`health`,{health:this.player.health}),this.player.dead&&(this.stats.deaths++,this.emit(`death`,{reason:t})))}respawn(){this.player.resetAtSpawn(),this.player.maxAirJumps=this.awakeCount,this.player.dead=!1,this.air=10,this.drownTimer=0,this.wasInWater=!1,this.mineKey=``,this.mineTime=0,this.mineProgress=0,this.target=null,this.audio.sfx(`respawn`),this._lastFov=-1,this.emit(`health`,{health:this.player.health}),this.emit(`respawn`,{})}toggleFlying(e=0){if(this.mode!==`creative`)return this.audio.sfx(`deny`),!1;let t=this.player.toggleFlying(this.mode);return this.audio.sfx(`ui`),t&&this.fx.burst(this.player.pos.x,this.player.pos.y+.4,this.player.pos.z,`#c6f2ef`,16,{speed:1.5,life:.7,gravity:-.6,up:.5,spread:.3}),this.emit(`flying`,{flying:t}),t}_onNetworkChange(e,t,n){this.fx.setNetworks(e.edges),this.refreshLights(!0);let r=new Set(t.resonantLanterns.map(e=>`${e.x},${e.y},${e.z}`)),i=e.resonantLanterns.filter(e=>!r.has(`${e.x},${e.y},${e.z}`)),a=0;for(let t of e.components)a=Math.max(a,t.nodes.length);if(this.stats.peakNetwork=Math.max(this.stats.peakNetwork||0,a),!(n&&n.instant)){if(i.length>0){this.audio.sfx(`resonance`);for(let e of i)this.fx.burst(e.x+.5,e.y+.9,e.z+.5,`#ffe6a5`,22,{speed:2.3,life:1.05,gravity:-1.4,up:1.25,spread:.28}),this.fx.burst(e.x+.5,e.y+.9,e.z+.5,`#9bece1`,8,{speed:1.2,life:.9,gravity:-.2,up:1,spread:.2});this.toast(`星网共鸣`,`${e.resonantLanterns.length} 盏星灯连成了发光的网络。把它带到信标旁吧。`,{kind:`resonance`,icon:`lantern`}),this.emit(`networkResonant`,{added:i.length,total:e.resonantLanterns.length})}else t.resonant&&!e.resonant&&(this.audio.sfx(`close`),this.toast(`星网共鸣消散`,`需要至少 3 盏星灯彼此相连（每两盏相距不超过 7.5 格）。`,{kind:`info`,icon:`lantern`}))}}_onBeaconAwake(e,t={}){let n=!!t.instant;this.fx.activateBeacon(e.index,n),this.refreshLights(!0);let r=this.awakeCount;if(this.player.maxAirJumps=r,!n){let t=e.x+.5,n=e.baseY+3.15,i=e.z+.5;this.fx.burst(t,n,i,e.color,56,{speed:4.4,life:1.85,gravity:-1,up:2.1,spread:.5}),this.fx.burst(t,n,i,`#fff4d5`,28,{speed:2.2,life:1.6,gravity:-.25,up:2.3,spread:.35}),this.audio.sfx(`beacon`),this.toast(`${e.name}苏醒`,`星辉光柱直抵天际。你获得了第 ${r} 次空中星跃！`,{kind:`beacon`,icon:`beacon`,accent:e.color}),this.emit(`beaconAwake`,{beacon:e,count:r})}r>=this.world.beacons.length&&!this.completed&&(this.completed=!0,n||(this.pendingWin=2.6,this.toast(`四座信标同辉`,`星屿的夜空被重新点亮，星门正在回应你……`,{kind:`victory`,icon:`star`})))}refreshLights(e=!1){if(!e&&this.lightTimer>0)return;this.lightTimer=.22;let t=this.renderer.camera.position,n=this.mechanics.network,r=new Set(n.resonantLanterns.map(e=>`${e.x},${e.y},${e.z}`)),i=[];for(let e of n.lanterns){let n=r.has(`${e.x},${e.y},${e.z}`),a=e.x+.5-t.x,o=e.y+.5-t.y,s=e.z+.5-t.z,c=n?this.lampColorOn:this.lampColor,l=n?1.08:.76;i.push({x:e.x+.5,y:e.y+.62,z:e.z+.5,r:c.r*l,g:c.g*l,b:c.b*l,range:n?9.6:6.8,_d2:a*a+o*o+s*s})}for(let e=0;e<this.world.beacons.length;e++){let n=this.world.beacons[e];if(!n.awake)continue;let r=this.beaconColors[e],a=n.x+.5,o=n.baseY+3.1,s=n.z+.5,c=a-t.x,l=o-t.y,u=s-t.z,d=1.04;i.push({x:a,y:o,z:s,r:r.r*d,g:r.g*d,b:r.b*d,range:13.5,_d2:c*c+l*l+u*u})}i.sort((e,t)=>e._d2-t._d2),this.renderer.setLights(i.slice(0,8))}idleVisuals(e,t,n={}){let r=n.fogFar||this.renderer.renderDistance*16+6,i=this.sky.update(this.time+(n.timeOffset||0),t,r);this.env=i,this.renderer.updateEnvironment(i,t),n.showAll&&this.renderer.updateVisibility(4,4,0,!0),this.lightTimer-=e,this.lightTimer<=0&&this.refreshLights(!0),this.fx.update(e,t),this.fx.emitLanternMotes(this.mechanics.network.resonantLanterns,e)}menuVisuals(e,t){let n=this.renderer.camera,r=t*.018+.12,i=this.world.size/2,a=this.world.size*.46;n.position.set(i+Math.cos(r)*a,this.world.height*.71+Math.sin(t*.05)*1.7+Math.sin(r*1.7)*2,i+Math.sin(r)*a),n.lookAt(i,this.world.height*.5,i),Math.abs(n.fov-56)>.01&&(n.fov=56,n.updateProjectionMatrix()),this.idleVisuals(e,t,{showAll:!0,fogFar:240}),this.env&&(this.env.fogNear=this.world.size*.65,this.env.fogFar=this.world.size*1.26,this.renderer.updateEnvironment(this.env,t))}},pC=`M12 20.6S4.5 15.8 2.7 11.2C1.3 7.7 3.1 4.2 6.5 3.6c2.1-.4 4.1.6 5.5 2.5 1.4-1.9 3.4-2.9 5.5-2.5 3.4.6 5.2 4.1 3.8 7.6C19.5 15.8 12 20.6 12 20.6Z`,mC=768,hC=[`stardust`,`log`,`planks`,`stone`,`lantern`,`brick`,`grass`,`dirt`,`sand`,`starflower`,`rift_frame`,`rift_core`,`moonbrick`,`cloudlamp`],gC={lantern:`lantern`,beacon:`beacon`,star:`spark`,spark:`spark`,sun:`sun`,moon:`moon`,info:`spark`,craft:`lantern`,bag:`bag`,heal:`leaf`,pick:`pick`,worlds:`worlds`,save:`save`};function _C(e){return((e+180)%360+360)%360-180}function ew(e){let t=Math.max(0,Math.floor(e||0)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n} 小时 ${r} 分`:`${r} 分 ${String(i).padStart(2,`0`)} 秒`}function tw(e){return(Number(e)>>>0).toString(16).toUpperCase().padStart(8,`0`)}function nw(e){if(!e)return`刚刚`;let t=new Date(e);if(Number.isNaN(t.getTime()))return`未知时间`;let n=new Date,r=`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`;return t.getFullYear()===n.getFullYear()&&t.getMonth()===n.getMonth()&&t.getDate()===n.getDate()?`今天 ${r}`:t.getFullYear()===n.getFullYear()?`${t.getMonth()+1} 月 ${t.getDate()} 日 ${r}`:`${t.getFullYear()}/${t.getMonth()+1}/${t.getDate()}`}function rw(e){return String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function iw(e,t,n=``){return`<div class="stat-card"><small>${e}</small><strong>${t}${n?`<span class="stat-unit">${n}</span>`:``}</strong></div>`}var aw=class{constructor(e,{icons:t,callbacks:n={}}={}){this.game=e,this.icons=t||{},this.callbacks=n,this.modal=null,this.toastTimers=new Set,this.hotbarSlots=[],this.compassTicks=[],this.compassPins=[],this._frame=0,this._slowTimer=0,this._vitalsKey=``,this._compassHalf=190,this._targetKey=``,this._clockKey=``,this._progressKey=``,this._heldNameTimer=null,this._mapCache=null,this.worlds=[],this._latestWorldByMode={survival:null,creative:null},this.newWorldRealm=`random`,this._buildHotbar(),this._buildVitals(),this._buildCompass(),this._buildMenuProgress(),this._bindEvents(),this._wireGame(),this.updateSoundLabels(e.audio.enabled),this.updateHotbar(),this.updateVitals(!0),this.updateProgress(!0)}$(e){return document.getElementById(e)}showLoading(e=`正在铺开星屿的土地…`,t=.02){this.$(`loading-screen`).classList.remove(`hidden`),this.$(`loading-label`).textContent=e,this.$(`loading-bar-fill`).style.width=`${Math.round(_(t,0,1)*100)}%`,this.$(`loading-progressbar`).setAttribute(`aria-valuenow`,String(Math.round(_(t,0,1)*100)))}setLoading(e,t){this.$(`loading-label`).textContent=e,this.$(`loading-bar-fill`).style.width=`${Math.round(_(t,0,1)*100)}%`,this.$(`loading-progressbar`).setAttribute(`aria-valuenow`,String(Math.round(_(t,0,1)*100)))}hideLoading(){this.$(`loading-screen`).classList.add(`hidden`)}setScreen(e){this.$(`menu-screen`).classList.toggle(`hidden`,e!==`menu`),this.$(`hud`).classList.toggle(`hidden`,e!==`game`),e!==`game`&&(this.$(`underwater-tint`).classList.remove(`on`),this.$(`hurt-flash`).classList.remove(`on`),this.$(`reticle`).style.display=``),e===`game`&&(this.updateHotbar(),this.updateVitals(!0),this.updateProgress(!0),this.showHeldName(!0),this._slowTimer=0)}setWorlds(e){this.worlds=Array.isArray(e)?e:[]}updateMenu(e){let t=Array.isArray(e)?e:[];this.setWorlds(t);let n=[...t].sort((e,t)=>(t.savedAt||0)-(e.savedAt||0)),r=n.filter(e=>e.mode===`survival`),i=n.filter(e=>e.mode===`creative`),a=r[0]||null,o=i[0]||null;this._latestWorldByMode={survival:a?a.id:null,creative:o?o.id:null};let s=this.$(`worlds-count`);s&&(s.textContent=String(t.length)),this.$(`survival-btn-label`).textContent=`开启新远征`,this.$(`survival-save-meta`).textContent=r.length?`已保存 ${r.length} 个世界 · 每个世界都含三座互通星域`:`每个世界含原初星屿 / 月砂境 / 镜云界三座维度`;let c=this.$(`btn-continue-survival`);a?(c.classList.remove(`hidden`),c.textContent=`继续「${a.name}」 · ${a.currentRealmName||a.realmName||`原初星屿`} · 第 ${a.day||1} 天 · 星域 ${a.visited||1}/3`):c.classList.add(`hidden`);let l=a?Math.max(0,Math.min(4,a.awake||0)):0,u=``;for(let e=0;e<4;e++)u+=`<span class="progress-pip${e<l?` on`:``}"></span>`;u+=`<span class="progress-label">${a?l>=4?`${a.currentRealmName||a.realmName||`原初星屿`}已重明`:`${a.currentRealmName||a.realmName||`原初星屿`}星辉进度 ${l} / 4`:`四座信标等待唤醒`}</span>`,this.$(`survival-progress`).innerHTML=u,this.$(`creative-btn-label`).textContent=`开启新创造`,this.$(`creative-save-meta`).textContent=i.length?`已保存 ${i.length} 个创造世界 · 每个世界都含三座互通星域`:`每个世界含原初星屿 / 月砂境 / 镜云界三座维度`;let d=this.$(`btn-continue-creative`);o?(d.classList.remove(`hidden`),d.textContent=`继续「${o.name}」 · ${o.currentRealmName||o.realmName||`原初星屿`} · 第 ${o.day||1} 天 · 星域 ${o.visited||1}/3`):d.classList.add(`hidden`)}_buildHotbar(){let e=this.$(`hotbar`);e.innerHTML=``,this.hotbarSlots=[];for(let t=0;t<9;t++){let n=document.createElement(`button`);n.type=`button`,n.className=`slot`,n.innerHTML=`<span class="slot-key">${t+1}</span><img alt="" draggable="false"><span class="slot-count"></span>`,n.addEventListener(`click`,e=>{e.preventDefault();let n=Math.floor(this.game.selected/9)*9+t;n>=f.length||(this.game.setSelected(n),this.updateHotbar(),this.showHeldName(!0))}),e.appendChild(n),this.hotbarSlots.push(n)}}_buildVitals(){let e=this.$(`hearts`);e.innerHTML=``;for(let t=0;t<10;t++){let t=document.createElement(`span`);t.className=`heart`,t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="heart-empty" d="${pC}"/><path class="heart-full" d="${pC}"/></svg>`,e.appendChild(t)}for(let e=0;e<10;e++){let e=document.createElement(`span`);e.className=`air-bubble`,this.$(`air-bubbles`).appendChild(e)}this.$(`mission-pips`).innerHTML=``;for(let e=0;e<4;e++){let t=document.createElement(`span`);t.className=`mission-pip`,t.title=[`晨星信标`,`潮汐信标`,`森语信标`,`暮光信标`][e],this.$(`mission-pips`).appendChild(t)}}_buildCompass(){let e=this.$(`compass-track`);e.innerHTML=``,this.compassTicks=[];let t={0:`N`,45:`NE`,90:`E`,135:`SE`,180:`S`,225:`SW`,270:`W`,315:`NW`};for(let n=0;n<360;n+=15){let r=document.createElement(`span`),i=`ctick`,a=``;t[n]?(a=t[n],i+=n%90==0?` cardinal`:` intercardinal`):n%30==0&&(i+=` major`),r.className=i,r.textContent=a,r.dataset.bearing=String(n),e.appendChild(r),this.compassTicks.push({el:r,bearing:n})}this.compassPins=[];for(let t of this.game.world.beacons){let n=document.createElement(`span`);n.className=`cpin`,n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-beacon"/></svg>`,n.dataset.kind=`beacon`,e.appendChild(n),this.compassPins.push({el:n,kind:`beacon`,beacon:t})}let n=document.createElement(`span`);n.className=`cpin home`,n.title=`星辉广场`,e.appendChild(n),this.compassPins.push({el:n,kind:`home`})}_buildMenuProgress(){}updateHotbar(){let e=this.game;if(!this.hotbarSlots.length)return;let t=Math.floor(e.selected/9),n=t*9;this.hotbarSlots.forEach((t,r)=>{let i=n+r,a=f[i],o=t.querySelector(`img`);if(!a){t.classList.add(`hidden`),t.classList.remove(`selected`,`empty`,`lantern-slot`);return}t.classList.remove(`hidden`),t.dataset.item!==a&&(t.dataset.item=a,t.title=`${d[a].name} · 按 ${r+1}`,o&&(o.src=this.icons[a]||``)),o&&o.getAttribute(`src`)!==(this.icons[a]||``)&&(o.src=this.icons[a]||``);let s=t.querySelector(`.slot-key`);s&&s.textContent!==String(r+1)&&(s.textContent=String(r+1)),t.classList.toggle(`lantern-slot`,a===`lantern`);let c=e.isInfinite(a),l=e.getCount(a),u=t.querySelector(`.slot-count`),p=c?`∞`:String(l);u.textContent!==p&&(u.textContent=p);let m=!c&&l<=0;t.classList.toggle(`selected`,i===e.selected),t.classList.toggle(`empty`,m),t.setAttribute(`aria-pressed`,i===e.selected?`true`:`false`),t.setAttribute(`aria-label`,`${d[a].name}，${c?`无限`:`${l} 个`}`)});let r=this.$(`hotbar-name`),i=f[e.selected],a=e.isInfinite(i)?`∞`:e.getCount(i);r.textContent=`${d[i].name} · ${a}`;let o=this.$(`btn-hotbar-page`);if(o){let e=Math.ceil(f.length/9);o.innerHTML=`<span>${t===0?`方块页`:`星界方块`}</span> ${t+1}/${e} <kbd>Q</kbd>`,o.classList.toggle(`on`,t>0),o.setAttribute(`aria-label`,`切换快捷栏方块页，当前第 ${t+1} 页，共 ${e} 页`)}this.updateBagDot()}showHeldName(e=!0){let t=this.$(`hotbar-name`);e?(t.classList.add(`show`),this._heldNameTimer&&clearTimeout(this._heldNameTimer),this._heldNameTimer=setTimeout(()=>{t.classList.remove(`show`),this._heldNameTimer=null},1900)):t.classList.remove(`show`)}updateBagDot(){let e=this.game,t=e.mode===`survival`&&m.some(t=>e.canCraft(t));this.$(`bag-dot`).classList.toggle(`hidden`,!t)}updateVitals(e=!1){let t=this.game,n=t.player,r=_(n.health,0,10),i=t.mode===`creative`?10:_(t.air,0,10),a=Math.ceil(i-.001),o=`${Math.round(r*2)}|${a}|${n.maxAirJumps}|${n.airJumpsUsed}|${t.mode}|${+!!n.headUnderwater}|${+!!n.dead}`;if(!e&&o===this._vitalsKey)return;this._vitalsKey=o;let s=this.$(`hearts`).children;for(let e=0;e<s.length;e++){let t=s[e],n=_(r-e,0,1),i=n<=.25,a=!i&&n<.75;t.classList.toggle(`empty`,i),t.classList.toggle(`half`,a),t.classList.toggle(`low`,r>0&&r<=3&&!i)}this.$(`hearts`).setAttribute(`aria-label`,`生命值 ${Math.ceil(r)} / 10 颗心`);let c=t.mode===`creative`,l=this.$(`leap-row`);l.style.display=c?`none`:`flex`;let u=this.$(`leap-pips`);if(c)u.innerHTML=``;else if(n.maxAirJumps<=0)u.innerHTML=`<span class="leap-zero">唤醒信标解锁</span>`;else{let e=Math.max(0,Math.min(4,n.maxAirJumps)),t=Math.max(0,Math.min(e,e-n.airJumpsUsed)),r=``;for(let n=0;n<4;n++){let i=`leap-pip`;n<e&&(i+=` earned`),n<t&&(i+=` ready`),r+=`<span class="${i}"></span>`}u.innerHTML=r}let d=this.$(`air-row`),f=!c&&(n.headUnderwater||i<9.95);if(d.classList.toggle(`hidden`,!f),f){let e=this.$(`air-bubbles`).children;for(let t=0;t<e.length;t++)e[t].classList.toggle(`gone`,t>=a)}}updateProgress(e=!1){let t=this.game,n=t.mechanics.network,r=t.awakeCount,i=`${r}|${n.lanterns.length}|${n.resonantLanterns.length}|${n.resonantComponents.length}|${t.mode}|${Math.floor(t.world.beacons.reduce((e,t)=>e+(t.nearResonantCount||0),0))}`;if(!e&&i===this._progressKey)return;this._progressKey=i;let a=this.$(`mission-pips`).children,o;for(let e=0;e<a.length;e++)a[e].classList.toggle(`awake`,!!t.world.beacons[e].awake);this.$(`mission-count`).textContent=`${r} / 4`,this.$(`network-chip`).classList.toggle(`on`,n.resonantComponents.length>0),o=n.resonantComponents.length>0?`星网共鸣中 · ${n.resonantLanterns.length} 盏星灯`:n.lanterns.length>0?`星网未共鸣 · ${n.lanterns.length} 盏星灯`:`尚未放置星灯`,this.$(`network-text`).textContent=o;let s=n.resonantComponents.length>0,c=r>=1,l=r>=4,u=this.$(`guide-steps`).children;for(let e of u){let t=e.dataset.step,n=!1,r=!1;t===`lantern`?(n=s,r=!s):t===`beacon`?(n=c,r=s&&!c):t===`all`&&(n=l,r=c&&!l),e.classList.toggle(`done`,n),e.classList.toggle(`current`,r)}let d=document.body.classList.contains(`touch`),f;f=s?c?l?`四座信标全部苏醒。继续建造、远行，或按 M 回看你的星图`:`星网正亮着。下一站：唤醒剩下的 ${4-r} 座信标`:`带着共鸣中的星网，去唤醒第一座信标（跟随左上角罗盘）`:n.lanterns.length===0?d?`采掘星辉矿获得星尘，点右上角背包制作星灯`:`采集星尘 → 按 E 制作星灯 → 放到地上`:d?`把 3 盏星灯放近一些（彼此相距 ≤ 7.5 格）`:`让 3 盏星灯彼此相连，每两盏相距不超过 7.5 格`,this.$(`guide-tip`).textContent=f,this.updateBagDot()}updateCompass(){let e=this.game;if(!this.compassTicks.length)return;this._frame++&31||(this._compassHalf=Math.max(60,(this.$(`compass`).clientWidth||380)/2));let t=this._compassHalf,n=(-e.player.yaw*180/Math.PI%360+360)%360;for(let e of this.compassTicks){let r=_C(e.bearing-n),i=r/90*t;e.el.style.transform=`translateX(calc(-50% + ${i.toFixed(1)}px))`;let a=_(1.12-Math.abs(r)/86,0,1);e.el.style.opacity=a.toFixed(2)}let r=e.player.pos;for(let i of this.compassPins){let a,o,s=!0;i.kind===`beacon`?(a=i.beacon.x+.5,o=i.beacon.z+.5,i.el.classList.toggle(`awake`,!!i.beacon.awake)):(a=e.world.spawn.x,o=e.world.spawn.z,s=Math.hypot(a-r.x,o-r.z)>7);let c=a-r.x,l=o-r.z,u=_C(Math.atan2(c,-l)*180/Math.PI-n),d=u/90*t;i.el.style.transform=`translateX(${d.toFixed(1)}px)`,i.el.style.opacity=s?_(1.08-Math.abs(u)/92,0,1).toFixed(2):`0`}}updateClockAndHint(){let e=this.game,t=e.env,n=t?t.phase:`白昼`,r=t?t.isNight:!1,i=`${e.day}|${n}|${+!!r}`;i!==this._clockKey&&(this._clockKey=i,this.$(`clock-text`).textContent=`第 ${e.day} 天 · ${n}`,this.$(`clock-sub`).textContent=r?`星夜 · 让星灯陪着你`:t&&t.daylight<.72?`黄昏 · 留意脚下的路`:`白昼 · 适合远行`,this.$(`clock-badge`).classList.toggle(`night`,r),this.$(`clock-icon`).querySelector(`use`).setAttribute(`href`,r?`#i-moon`:`#i-sun`));let a=e.player.pos,o=(-e.player.yaw*180/Math.PI%360+360)%360,s=this.$(`nearest-name`).parentElement,c=e.mechanics.nearestDormantBeacon(a);if(c){let e=c.beacon;s.classList.remove(`all-awake`),this.$(`nearest-name`).textContent=`最近信标 · ${e.name}`,this.$(`nearest-distance`).textContent=`${Math.round(c.distance)} 格`;let t=_C(Math.atan2(e.x+.5-a.x,-(e.z+.5-a.z))*180/Math.PI-o);this.$(`beacon-arrow`).querySelector(`svg`).style.transform=`rotate(${t.toFixed(1)}deg)`}else s.classList.add(`all-awake`),this.$(`nearest-name`).textContent=`四座信标已全部苏醒`,this.$(`nearest-distance`).textContent=`星屿重明`,this.$(`beacon-arrow`).querySelector(`svg`).style.transform=`rotate(0deg)`;let l=this.$(`context-hint`),u=e.mechanics.nearestAnyBeacon(a),d=``;if(u){let e=u.beacon,t=e.x+.5-a.x,n=e.baseY+2-a.y,r=e.z+.5-a.z,i=Math.sqrt(t*t+n*n+r*r);if(!e.awake&&i<16){let t=e.nearResonantCount||0;d=`${e.name} · 共鸣星灯 ${t} / 3 · 把 3 盏相连的星灯放在它 8 格内`}else e.awake&&i<10&&(d=`${e.name}已苏醒 · 去点亮下一座信标吧`)}l.classList.toggle(`hidden`,!d),l.textContent!==d&&(l.textContent=d)}updateHud(e){let t=this.game;if(!t)return;this.updateCompass(),this.updateVitals(),this.updateProgress(),this._slowTimer-=e,this._slowTimer<=0&&(this._slowTimer=.14,this.updateClockAndHint());let n=t.target,r=n?`${n.x},${n.y},${n.z},${n.id}|${t.selected}`:``;if(r!==this._targetKey){this._targetKey=r;let e=this.$(`target-pill`);if(n){e.classList.remove(`hidden`),this.$(`target-name`).textContent=rt(n.id);let r=R(n.id),i=document.body.classList.contains(`touch`),a;a=n.id===l.RIFT_PORTAL?i?`点按「放置」开启星界之门`:`右键开启星界之门`:n.id===l.RIFT_FRAME?f[t.selected]===`rift_core`?i?`点按「放置」点燃星界之门`:`右键点燃星界之门`:i?`手持星界核心点按「放置」点燃`:`手持星界核心右键点燃`:n.id===l.RIFT_CORE?`用于点燃星界框石`:r.unbreakable?`星辉守护 · 无法破坏`:i?`按住「采掘」· 点按「放置」`:`按住左键采掘 · 右键放置`,this.$(`target-hint`).textContent=a}else e.classList.add(`hidden`)}let i=n&&t.mineProgress>.001;this.$(`mine-wrap`).classList.toggle(`hidden`,!i),i&&(this.$(`mine-fill`).style.width=`${Math.round(_(t.mineProgress,0,1)*100)}%`,this.$(`mine-label`).textContent=t.mode===`creative`?`星辉重塑中…`:`采掘中 ${Math.round(t.mineProgress*100)}%`),this.$(`underwater-tint`).classList.toggle(`on`,!!t.player.headUnderwater&&!t.player.dead);let a=this.$(`btn-fly`);a.classList.toggle(`hidden`,t.mode!==`creative`),a.classList.toggle(`on`,!!t.player.flying),a.setAttribute(`aria-pressed`,t.player.flying?`true`:`false`),a.querySelector(`span`).textContent=t.player.flying?`飞行中`:`飞行`}hurtFlash(){let e=this.$(`hurt-flash`);e.classList.add(`on`),clearTimeout(this._hurtTimer),this._hurtTimer=setTimeout(()=>e.classList.remove(`on`),210)}toast(e){let t=this.$(`toast-stack`);for(;t.children.length>=3;)t.firstElementChild.remove();let n=e.icon||`star`,r=this.icons[n],i;i=r?`<img src="${r}" alt="">`:`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${gC[n]||`spark`}"/></svg>`;let a=document.createElement(`div`);a.className=`toast ${e.kind||`info`}`,a.setAttribute(`role`,`status`),a.innerHTML=`<div class="toast-icon">${i}</div><div class="toast-copy"><strong></strong><p></p></div>`,a.querySelector(`strong`).textContent=e.title||``,a.querySelector(`p`).textContent=e.text||``,e.elevated&&t.classList.add(`elevated`),t.appendChild(a);let o=e.kind===`beacon`||e.kind===`victory`?5200:e.kind===`resonance`?4300:3700,s=setTimeout(()=>{this.toastTimers.delete(s),a.isConnected&&(a.classList.add(`out`),setTimeout(()=>{a.remove(),t.children.length||t.classList.remove(`elevated`)},380))},o);this.toastTimers.add(s)}clearToasts(){for(let e of this.toastTimers)clearTimeout(e);this.toastTimers.clear();let e=this.$(`toast-stack`);e&&(e.innerHTML=``,e.classList.remove(`elevated`))}_hideModalEl(e){if(!e)return;let t=this.$(e===`bag`?`modal-bag`:`modal-${e}`);t&&t.classList.add(`hidden`)}openModal(e){if(this.modal===e)return;this.modal&&this._hideModalEl(this.modal),e===`bag`?this.renderBag():e===`map`?this.drawMap():e===`pause`?this.renderPauseStats():e===`worlds`?this.renderWorlds(this.worlds):e===`portal`&&this.renderPortalDestinations();let t=this.$(e===`bag`?`modal-bag`:`modal-${e}`);t&&(t.classList.remove(`hidden`),this.modal=e,this._modalChanged(e))}closeModal(){if(!this.modal)return;let e=this.modal;this._hideModalEl(e),this.modal=null,this.game.audio.sfx(`close`),this._modalChanged(null)}forceCloseModal(){this.modal&&(this._hideModalEl(this.modal),this.modal=null)}_modalChanged(e){this.callbacks.onModalChange&&this.callbacks.onModalChange(e)}renderBag(){let e=this.game,t=e.mode===`creative`,n=this.$(`bag-resources`),r=``;for(let n of hC){let i=d[n],a=t&&(f.includes(n)||n===`apple`)?`∞`:e.getCount(n);r+=`<div class="resource-item${n===`stardust`||n===`planks`||n===`lantern`?` important`:``}" title="${i.desc}"><img src="${this.icons[n]||``}" alt="" draggable="false"><div class="resource-copy"><span>${i.name}</span><strong>${a}</strong></div></div>`}n.innerHTML=r,this.$(`apple-icon`).src=this.icons.apple||``;let i=this.$(`btn-eat-apple`),a=e.getCount(`apple`);t?(i.textContent=`无需进食`,i.disabled=!0):e.player.health>=10?(i.textContent=`状态很好`,i.disabled=!0):a<=0?(i.textContent=`没有苹果`,i.disabled=!0):(i.textContent=`吃一个 · ${a}`,i.disabled=!1);let o=this.$(`recipe-list`),s=``;t&&(s+=`<div class="creative-banner"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-spark"/></svg><span>创造模式：所有方块无限使用，不需要消耗材料。直接回到世界尽情建造吧。</span></div>`);for(let n of m){let r=e.canCraft(n),i=Object.entries(n.inputs).map(([n,r])=>{let i=e.getCount(n);return`<span class="cost-chip${!t&&i<r?` lack`:``}">${d[n].name} ${i} / ${r}</span>`}).join(`<span>+</span>`),a=`制作`,o=!r;t?(a=`无限`,o=!0):r||(a=`材料不足`),s+=`<div class="recipe-card${r?` available`:``}">
        <div class="recipe-icon"><img src="${this.icons[n.icon]||``}" alt="" draggable="false"></div>
        <div class="recipe-copy"><strong>${n.name}</strong><div class="recipe-cost">${i}</div><small>${n.note}</small></div>
        <button type="button" class="btn ${r?`craft-ready`:`dark`}" data-recipe="${n.id}" ${o?`disabled`:``}>${a}</button>
      </div>`}o.innerHTML=s}renderPauseStats(){let e=this.game,t=e.awakeCount,n=e.mechanics.network,r=Math.max(e.stats.peakNetwork||0,...n.components.map(e=>e.nodes.length),0),i=n.lanterns.length,a=rw(e.worldName||`无名星屿`),o=s[e.world.realm]&&s[e.world.realm].name||`原初星屿`;this.$(`pause-world-meta`).innerHTML=`<b>${a}</b><span>·</span><span>${o}</span><span>·</span><span>星域 ${Math.min(3,e.visitedRealmCount||1)}/3</span><span>·</span><span>种子 <code>#${tw(e.world.seed)}</code></span><span>·</span><span>世界 ${e.world.size}×${e.world.size}×${e.world.height} · 已发现 ${e.world.mines.length} 处矿洞</span>`;let c=[iw(`已唤醒信标`,`${t}`,`/ 4`),iw(`旅程`,`第 ${e.day} 天`),iw(`已放置星灯`,`${i}`,`盏`),iw(`星网最大规模`,`${r}`,`盏`),iw(`放置方块`,`${e.stats.placed}`,`块`),iw(`采掘方块`,`${e.stats.mined}`,`块`),iw(`制作次数`,`${e.stats.crafted||0}`,`次`),iw(`游玩时间`,ew(e.playTime))].join(``);this.$(`pause-stats`).innerHTML=c}showConfirm({title:e,message:t,okText:n=`开始新的旅程`}){this.$(`confirm-title`).textContent=e,this.$(`confirm-message`).textContent=t,this.$(`btn-confirm-ok`).textContent=n,this.openModal(`confirm`)}renderPortalDestinations(){let e=this.game,t=e.world.realm,n=Math.min(3,e.visitedRealmCount||1),r=this.$(`portal-destinations`);if(!r)return;let i={isle:`青绿岛群 · 星海与海风`,moon:`银紫月砂 · 没有海洋的大陆`,cloud:`青粉群岛 · 粉叶林与浅海`},a={isle:`primary`,moon:`portal-moon`,cloud:`portal-cloud`};r.innerHTML=[`isle`,`moon`,`cloud`].map(e=>{let n=s[e],r=e===t;return`<article class="portal-dest ${e}${r?` current`:``}">
        <div class="portal-dest-head">
          <span class="portal-orb"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n.icon}"/></svg></span>
          <div><span class="portal-kicker">${r?`YOU ARE HERE`:`DESTINATION`}</span><h3>${n.name}</h3><small>${i[e]}</small></div>
        </div>
        <p>${n.desc}</p>
        <button class="btn ${r?`dark`:a[e]}" type="button" data-portal-realm="${e}" ${r?`disabled`:``}>${r?`当前所在`:`穿过星门`}</button>
      </article>`}).join(``);let o=this.$(`portal-note`);o&&(o.textContent=`背包、星灯、信标进度与星图会一起带过去 · 已踏足 ${n}/3 座星域 · 当前世界「${e.worldName||`无名星屿`}」`);let c=this.$(`portal-title`);c&&(c.textContent=`星界之门`)}renderWorlds(e=this.worlds){let t=Array.isArray(e)?[...e].sort((e,t)=>(t.savedAt||0)-(e.savedAt||0)):[];this.worlds=t;let n=this.$(`worlds-count`);n&&(n.textContent=String(t.length));let r=this.$(`world-list`);r&&(r.innerHTML=t.length?t.map(e=>{let t=e.mode===`creative`?`creative`:`survival`,n=s[e.realm]?e.realm:`isle`,r=e.realmName||s[n].name,i=Math.min(3,Math.max(1,Number(e.visited)||1)),a=_(Number(e.awake)||0,0,4),o=``;for(let e=0;e<4;e++)o+=`<span class="world-pip${e<a?` on`:``}"></span>`;return`<article class="world-card ${t} realm-${n}">
        <div class="world-card-head">
          <h3 class="world-name">${rw(e.name||`无名星屿`)}</h3>
          <div class="world-badges"><span class="world-tag realm-${n}">${rw(r)}出发</span><span class="world-tag ${t}">${t===`creative`?`自由创造`:`星屿远征`}</span>${e.completed?`<span class="world-tag done">星屿重明</span>`:``}</div>
        </div>
        <div class="world-sub"><span>种子 <code>#${tw(e.seed)}</code></span><span>上次保存：${nw(e.savedAt)}</span></div>
        <div class="world-stats-row"><span class="world-pips">${o}</span><span>信标 <b>${a}/4</b></span><span>第 <b>${e.day||1}</b> 天</span><span>星域 <b>${i}/3</b></span><span>星灯 <b>${e.lanterns||0}</b></span><span>采掘 <b>${e.mined||0}</b></span></div>
        <div class="world-actions">
          <button class="btn primary" type="button" data-world-action="continue" data-world-id="${rw(e.id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-play"/></svg>继续</button>
          <button class="btn dark world-delete" type="button" data-world-action="delete" data-world-id="${rw(e.id)}" title="删除这个世界" aria-label="删除世界 ${rw(e.name||``)}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-trash"/></svg></button>
          <span class="world-time">${t===`creative`?`已放置 ${e.placed||0} 块 · `:``}游玩 ${ew(e.playTime||0)}</span>
        </div>
      </article>`}).join(``):`<div class="world-empty"><strong>还没有保存的世界</strong>点击上方按钮开启一段新旅程。每个世界都含原初星屿、月砂境、镜云界三座维度；出生星域可选，进入游戏后通过星界之门随时往返。</div>`)}showWin(e){let t=this.game,n=e.stats||t.stats,r=t.mechanics.network.lanterns.length,i=[iw(`这一路用时`,ew(e.playTime??t.playTime)),iw(`星灯`,`${r}`,`盏`),iw(`最大星网`,`${n.peakNetwork||0}`,`盏`),iw(`亲手放置`,`${n.placed||0}`,`块`)].join(``);this.$(`win-stats`).innerHTML=i,this.openModal(`win`)}updateSoundLabels(e){document.querySelectorAll(`.sound-label`).forEach(t=>{t.textContent=e?`声音：开启`:`声音：已静音`});for(let t of[`btn-sound-menu`,`btn-sound-game`,`btn-sound-pause`]){let n=this.$(t);if(!n)continue;let r=n.querySelector(`use`);r&&r.setAttribute(`href`,e?`#i-sound`:`#i-mute`),n.setAttribute(`aria-label`,e?`关闭声音`:`开启声音`),n.setAttribute(`aria-pressed`,e?`true`:`false`)}}resetTouchControls(){this.$(`joystick`).classList.remove(`active`),this.$(`joystick-knob`).style.transform=`translate(0px, 0px)`;for(let e of[`btn-mine`,`btn-place`,`btn-jump`])this.$(e).classList.remove(`down`)}drawMap(){let e=this.game,t=e.world;s[t.realm]||s.isle;let n={isle:`ISLE`,moon:`MOON`,cloud:`CLOUD`},r={isle:`四座信标，藏在这座被星海环抱的岛屿上。`,moon:`四座信标，散落在没有海的银紫月砂大陆上，水晶尖塔是天然路标。`,cloud:`四座信标，藏在被碧色浅海切开的青粉群岛之间。`};this.$(`map-eyebrow`).textContent=`${n[t.realm]||`ISLE`} CHART · ${t.size} × ${t.size}`,this.$(`map-title`).textContent=t.realm===`moon`?`月砂星图`:t.realm===`cloud`?`镜云星图`:`星屿星图`,this.$(`map-subtitle`).textContent=r[t.realm]||r.isle;let i=this.$(`map-canvas`);i.width=mC,i.height=mC;let a=i.getContext(`2d`),o=t.size,c=mC/o,u=Math.PI*2;a.imageSmoothingEnabled=!1,a.fillStyle=`#0a2237`,a.fillRect(0,0,mC,mC);let d=[[94,148,88],[166,146,79],[69,143,121],[150,128,188],[102,172,170],[176,128,156]],f=[[65,119,78],[144,119,65],[50,116,106],[122,104,172],[74,150,149],[160,101,132]],p=t.heights,m=t.biomeMap,h=new Set([l.LEAVES,l.LOG,l.PLANKS,l.BRICK,l.GLASS,l.STARFLOWER,l.LANTERN,l.CRYSTAL,l.BEACON,l.RIFT_FRAME,l.RIFT_CORE,l.RIFT_PORTAL,l.MOONBRICK,l.CLOUDLAMP]);for(let e=0;e<o;e++)for(let n=0;n<o;n++){let r=p[e*o+n],i=m[e*o+n],s,u,g,b=Math.min(t.height-1,Math.max(r,t.seaLevel)+10),S=0;for(let i=b;i>r;i--){let r=t.getBlock(n,i,e);if(h.has(r)){S=r;break}}if(S===l.LANTERN&&(S=0),S){if(S===l.LEAVES||S===l.LOG){let t=f[i],r=.88+x(n,e,351)*.2;s=t[0]*r,u=t[1]*r,g=t[2]*r}else S===l.STARFLOWER?(s=113,u=153,g=103):S===l.GLASS||S===l.CRYSTAL?(s=135,u=203,g=213):S===l.BRICK||S===l.BEACON?(s=91,u=111,g=133):S===l.RIFT_FRAME||S===l.RIFT_CORE?(s=54,u=58,g=125):S===l.RIFT_PORTAL?(s=124,u=102,g=221):S===l.MOONBRICK?(s=167,u=144,g=202):S===l.CLOUDLAMP?(s=236,u=164,g=148):(s=163,u=126,g=84);let t=(x(n,e,352)-.5)*10;s+=t,u+=t,g+=t}else if(r<t.seaLevel){let i=_((t.seaLevel-r)/8,0,1)**.62;s=v(96,29,i),u=v(174,77,i),g=v(192,113,i),x(n,e,401)>.982&&(s+=45,u+=38,g+=25)}else if(r<=t.seaLevel+1){let t=.94+x(n,e,353)*.11;s=216*t,u=196*t,g=144*t}else{let a=d[i]||d[0],c=n>0?r-p[e*o+n-1]:0,l=e>0?r-p[(e-1)*o+n]:0,f=_((r-(t.seaLevel+2))/20,0,1),m=_(1+(c+l)*.014,.8,1.13)*(.88+f*.22),h=y(.55,1,f)*.2;s=v(a[0],132,h)*m,u=v(a[1],136,h)*m,g=v(a[2],130,h)*m,r%4==0&&(s+=7,u+=7,g+=5);let b=.97+x(n,e,354)*.08;s*=b,u*=b,g*=b}a.fillStyle=`rgb(${_(Math.round(s),0,255)},${_(Math.round(u),0,255)},${_(Math.round(g),0,255)})`,a.fillRect(n*c,e*c,c+.3,c+.3)}a.strokeStyle=`rgba(235, 246, 255, 0.055)`,a.lineWidth=1;let g=Math.round(t.size/16),b=mC/t.size*16;for(let e=1;e<g;e++)a.beginPath(),a.moveTo(e*b,0),a.lineTo(e*b,mC),a.stroke(),a.beginPath(),a.moveTo(0,e*b),a.lineTo(mC,e*b),a.stroke();a.strokeStyle=`rgba(195, 238, 238, 0.075)`,a.lineWidth=6,a.strokeRect(3,3,762,762);let S=e.mechanics.network;for(let e of S.edges)a.beginPath(),a.moveTo((e.a.x+.5)*c,(e.a.z+.5)*c),a.lineTo((e.b.x+.5)*c,(e.b.z+.5)*c),a.strokeStyle=e.resonant?`rgba(255, 226, 157, 0.65)`:`rgba(165, 218, 231, 0.3)`,a.lineWidth=e.resonant?2.4:1.4,a.stroke();let C=t.spawn.x*c,w=t.spawn.z*c;a.save(),a.translate(C,w),a.strokeStyle=`rgba(161, 238, 227, 0.82)`,a.fillStyle=`rgba(9, 30, 41, 0.7)`,a.lineWidth=2,a.beginPath(),a.arc(0,0,8,0,u),a.fill(),a.stroke(),a.beginPath();for(let e=0;e<8;e++){let t=e%2==0?6:2.6,n=e/8*u-Math.PI/2;a.lineTo(Math.cos(n)*t,Math.sin(n)*t)}if(a.closePath(),a.fillStyle=`#b0eee2`,a.fill(),a.restore(),t.gate){let e=(t.gate.x+.5)*c,n=(t.gate.z+.5)*c;a.save(),a.translate(e,n),a.shadowColor=`rgba(185, 156, 255, 0.9)`,a.shadowBlur=10,a.fillStyle=`rgba(26, 18, 54, 0.92)`,a.strokeStyle=`#d7c2ff`,a.lineWidth=1.8,a.beginPath(),a.moveTo(0,-8),a.lineTo(7,0),a.lineTo(0,8),a.lineTo(-7,0),a.closePath(),a.fill(),a.stroke(),a.shadowBlur=0,a.fillStyle=`#9ff0e8`,a.beginPath(),a.moveTo(0,-4.2),a.lineTo(3.6,0),a.lineTo(0,4.2),a.lineTo(-3.6,0),a.closePath(),a.fill(),a.restore()}for(let e of t.mines){let t=(e.x+.5)*c,n=(e.z+.5)*c;a.save(),a.translate(t,n),a.fillStyle=`rgba(8, 18, 30, 0.86)`,a.strokeStyle=`#ffcb7f`,a.lineWidth=1.8,a.beginPath(),a.arc(0,0,6.2,0,u),a.fill(),a.stroke(),a.lineCap=`round`,a.lineWidth=1.5,a.beginPath(),a.moveTo(-3.2,3.2),a.lineTo(2.6,-2.6),a.moveTo(-3.4,-2.7),a.quadraticCurveTo(.2,-4.2,3.1,-1.3),a.stroke(),a.restore()}let T=new Set(S.resonantLanterns.map(e=>`${e.x},${e.y},${e.z}`));for(let e of S.lanterns){let t=T.has(`${e.x},${e.y},${e.z}`),n=(e.x+.5)*c,r=(e.z+.5)*c;a.save(),a.shadowColor=t?`rgba(255, 208, 112, 0.95)`:`rgba(255, 208, 112, 0.45)`,a.shadowBlur=t?14:7,a.fillStyle=t?`#ffe6a8`:`#ffd391`,a.beginPath(),a.arc(n,r,t?4:3,0,u),a.fill(),a.restore()}a.textAlign=`center`,a.textBaseline=`top`,a.font=`600 13px "Microsoft YaHei UI", "PingFang SC", "Noto Sans SC", sans-serif`;for(let e of t.beacons){let t=(e.x+.5)*c,n=(e.z+.5)*c;a.save(),a.translate(t,n),e.awake?(a.shadowColor=e.color,a.shadowBlur=16,a.fillStyle=e.color,a.strokeStyle=`#fff5dd`):(a.shadowColor=`rgba(0,0,0,.4)`,a.shadowBlur=5,a.fillStyle=`rgba(7, 18, 35, 0.86)`,a.strokeStyle=`#ffe4aa`),a.lineWidth=2.2,a.beginPath(),a.moveTo(0,-11),a.lineTo(9,0),a.lineTo(0,11),a.lineTo(-9,0),a.closePath(),a.fill(),a.stroke(),a.shadowBlur=0,a.lineWidth=1.5,a.beginPath(),a.moveTo(0,-4.8),a.lineTo(4,0),a.lineTo(0,4.8),a.lineTo(-4,0),a.closePath(),e.awake?(a.fillStyle=`rgba(255,255,255,.9)`,a.fill()):(a.strokeStyle=`rgba(255,228,170,.78)`,a.stroke()),a.restore();let r=e.name;a.lineWidth=3.5,a.strokeStyle=`rgba(3, 10, 22, 0.82)`,a.strokeText(r,t,n+16),a.fillStyle=e.awake?`#fff1c9`:`#e6d5b6`,a.fillText(r,t,n+16)}let E=e.player.pos.x*c,D=e.player.pos.z*c;a.save(),a.translate(E,D),a.rotate(-e.player.yaw);let O=a.createRadialGradient(0,0,3,0,0,68);O.addColorStop(0,`rgba(198, 251, 244, 0.24)`),O.addColorStop(1,`rgba(198, 251, 244, 0)`),a.fillStyle=O,a.beginPath(),a.moveTo(0,0),a.arc(0,0,68,-Math.PI/2-.52,-Math.PI/2+.52),a.closePath(),a.fill(),a.shadowColor=`rgba(0, 0, 0, 0.55)`,a.shadowBlur=7,a.fillStyle=`#d4fbf5`,a.strokeStyle=`rgba(4, 17, 31, 0.9)`,a.lineWidth=3,a.beginPath(),a.moveTo(0,-13),a.lineTo(8.3,9),a.lineTo(0,4.6),a.lineTo(-8.3,9),a.closePath(),a.fill(),a.stroke(),a.restore();let k=e.mechanics.nearestDormantBeacon(e.player.pos),A=s[t.realm]&&s[t.realm].name||`原初星屿`;this.$(`map-info`).innerHTML=`<b>${e.mode===`creative`?`自由创造`:`星屿远征`}</b> · ${A} · 第 ${e.day} 天 · ${e.env?e.env.phase:e.sky.phaseName(e.time)} · 种子 <b>#${tw(t.seed)}</b><br>你的位置：x ${Math.floor(e.player.pos.x)} · z ${Math.floor(e.player.pos.z)} · 你脚下的高度 ${Math.floor(e.player.pos.y)} · ${e.playerUnderground?`正在地下`:`在地表`}<br>已唤醒信标：<b>${e.awakeCount} / 4</b> · 星灯：<b>${S.lanterns.length}</b> 盏 · 共鸣星网：<b>${S.resonantComponents.length}</b> 组 · 矿洞：<b>${t.mines.length}</b> 处`,this.$(`map-task`).textContent=k?`下一站：${k.beacon.name}（直线约 ${Math.round(k.distance)} 格），${k.beacon.hint}。在它 8 格内放置 3 盏共鸣中的星灯。`:`四座信标已全部苏醒，星屿的夜空重新亮了起来。现在，继续建造你心中的世界吧。`}_bindEvents(){let e=e=>this.$(e);e(`btn-survival`).addEventListener(`click`,()=>this.callbacks.onNewWorld?.(`survival`,`random`)),e(`btn-creative`).addEventListener(`click`,()=>this.callbacks.onNewWorld?.(`creative`,`random`)),e(`btn-continue-survival`).addEventListener(`click`,()=>{let e=this._latestWorldByMode.survival;e&&this.callbacks.onWorldContinue?.(e)}),e(`btn-continue-creative`).addEventListener(`click`,()=>{let e=this._latestWorldByMode.creative;e&&this.callbacks.onWorldContinue?.(e)}),e(`btn-worlds-menu`).addEventListener(`click`,()=>{this.game.audio.sfx(`open`),this.renderWorlds(this.worlds),this.openModal(`worlds`)}),e(`btn-save`).addEventListener(`click`,()=>this.callbacks.onSaveNow?.()),e(`btn-save-pause`).addEventListener(`click`,()=>this.callbacks.onSaveNow?.()),e(`btn-hotbar-page`).addEventListener(`click`,e=>{e.preventDefault(),this.callbacks.onToggleHotbarPage?.()}),e(`portal-destinations`).addEventListener(`click`,e=>{let t=e.target.closest(`button[data-portal-realm]`);t&&!t.disabled&&this.callbacks.onPortalTravel?.(t.dataset.portalRealm)}),e(`btn-world-new-survival`).addEventListener(`click`,()=>this.callbacks.onNewWorld?.(`survival`,this.newWorldRealm)),e(`btn-world-new-creative`).addEventListener(`click`,()=>this.callbacks.onNewWorld?.(`creative`,this.newWorldRealm));let t=Array.from(document.querySelectorAll(`.realm-chip`));for(let e of t)e.addEventListener(`click`,()=>{let n=s[e.dataset.realm]?e.dataset.realm:`random`;this.newWorldRealm=n;for(let n of t){let t=n===e;n.classList.toggle(`on`,t),n.setAttribute(`aria-pressed`,t?`true`:`false`)}this.game.audio.sfx(`select`)});e(`world-list`).addEventListener(`click`,e=>{let t=e.target.closest(`button[data-world-action]`);if(!t)return;let n=t.dataset.worldId;t.dataset.worldAction===`continue`?this.callbacks.onWorldContinue?.(n):t.dataset.worldAction===`delete`&&this.callbacks.onWorldDelete?.(n)}),e(`btn-guide-menu`).addEventListener(`click`,()=>{this.game.audio.sfx(`open`),this.openModal(`guide`)}),e(`btn-guide-pause`).addEventListener(`click`,()=>{this.game.audio.sfx(`open`),this.openModal(`guide`)}),e(`btn-bag`).addEventListener(`click`,()=>{this.game.audio.sfx(`open`),this.openModal(`bag`)}),e(`btn-map`).addEventListener(`click`,()=>{this.game.audio.sfx(`open`),this.openModal(`map`)}),e(`btn-pause`).addEventListener(`click`,()=>{this.game.audio.sfx(`ui`),this.openModal(`pause`)});for(let t of[`btn-sound-menu`,`btn-sound-game`,`btn-sound-pause`])e(t).addEventListener(`click`,()=>this.callbacks.onToggleSound?.());for(let t of[`btn-fullscreen-menu`,`btn-fullscreen-pause`])e(t).addEventListener(`click`,()=>this.callbacks.onToggleFullscreen?.());e(`btn-resume`).addEventListener(`click`,()=>this.closeModal()),e(`btn-confirm-cancel`).addEventListener(`click`,()=>this.closeModal()),e(`btn-confirm-ok`).addEventListener(`click`,()=>this.callbacks.onConfirmOk?.()),e(`btn-to-menu`).addEventListener(`click`,()=>this.callbacks.onToMenu?.()),e(`btn-respawn`).addEventListener(`click`,()=>this.callbacks.onRespawn?.()),e(`btn-death-menu`).addEventListener(`click`,()=>this.callbacks.onDeathMenu?.()),e(`btn-win-continue`).addEventListener(`click`,()=>{this.game.audio.sfx(`ui`),this.closeModal()}),e(`btn-win-menu`).addEventListener(`click`,()=>this.callbacks.onWinMenu?.()),e(`btn-eat-apple`).addEventListener(`click`,()=>{this.game.eatApple(),this.modal===`bag`&&this.renderBag()}),e(`recipe-list`).addEventListener(`click`,e=>{let t=e.target.closest(`button[data-recipe]`);t&&!t.disabled&&(this.game.craftRecipe(t.dataset.recipe),this.modal===`bag`&&this.renderBag())}),e(`btn-toggle-guide`).addEventListener(`click`,()=>{let t=e(`guide-card`).classList.toggle(`collapsed`);e(`btn-toggle-guide`).textContent=t?`+`:`−`,e(`btn-toggle-guide`).setAttribute(`aria-label`,t?`展开指引`:`收起指引`)});for(let t of[`bag`,`map`,`pause`,`guide`,`worlds`,`portal`]){let n=e(t===`bag`?`modal-bag`:`modal-${t}`);n.addEventListener(`pointerdown`,e=>{e.target===n&&this.closeModal()})}document.querySelectorAll(`.modal-overlay [data-close]`).forEach(e=>{e.addEventListener(`click`,()=>this.closeModal())}),this._bindTouchControls(),window.addEventListener(`resize`,()=>{this._targetKey=``,this._slowTimer=0})}_bindTouchControls(){let e=this.callbacks,t=(e,t,n)=>{let r=this.$(e),i=null,a=e=>{i!==null&&(e&&i!==e.pointerId||(i=null,r.classList.remove(`down`),n?.()))};r.addEventListener(`pointerdown`,e=>{if(i===null){e.preventDefault(),e.stopPropagation(),i=e.pointerId,r.classList.add(`down`);try{r.setPointerCapture(e.pointerId)}catch{}t?.(e)}}),r.addEventListener(`pointerup`,a),r.addEventListener(`pointercancel`,a),r.addEventListener(`lostpointercapture`,a),r.addEventListener(`contextmenu`,e=>e.preventDefault())};t(`btn-mine`,()=>e.onTouchMine?.(!0),()=>e.onTouchMine?.(!1)),t(`btn-place`,()=>e.onTouchPlace?.(!0),()=>e.onTouchPlace?.(!1)),t(`btn-jump`,()=>e.onTouchJump?.(!0),()=>e.onTouchJump?.(!1)),this.$(`btn-fly`).addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),e.onTouchFly?.()});let n=this.$(`joystick`),r=this.$(`joystick-knob`),i=null,a=0,o=0,s=40,c=t=>{let n=t.clientX-a,i=t.clientY-o,c=Math.hypot(n,i),l=c>s?s/c:1,u=n*l,d=i*l;r.style.transform=`translate(${u.toFixed(1)}px, ${d.toFixed(1)}px)`,e.onJoystick?.(n*l/s,-i*l/s)},l=t=>{i!==null&&(t&&i!==t.pointerId||(i=null,n.classList.remove(`active`),r.style.transform=`translate(0px, 0px)`,e.onJoystick?.(0,0)))};n.addEventListener(`pointerdown`,e=>{if(i!==null)return;e.preventDefault(),e.stopPropagation(),i=e.pointerId;let t=n.getBoundingClientRect();a=t.left+t.width/2,o=t.top+t.height/2,s=t.width*.34,n.classList.add(`active`);try{n.setPointerCapture(e.pointerId)}catch{}c(e)}),n.addEventListener(`pointermove`,e=>{e.pointerId===i&&(e.preventDefault(),c(e))}),n.addEventListener(`pointerup`,l),n.addEventListener(`pointercancel`,l),n.addEventListener(`lostpointercapture`,l),n.addEventListener(`contextmenu`,e=>e.preventDefault())}_wireGame(){let e=this.game;e.on(`toast`,e=>this.toast(e)),e.on(`inventory`,()=>{this.updateHotbar(),this.updateVitals(!1),this.updateProgress(!1),this.modal===`bag`&&this.renderBag()}),e.on(`selection`,()=>{this.updateHotbar(),this.showHeldName(!0)}),e.on(`health`,()=>this.updateVitals(!0)),e.on(`damage`,()=>{this.hurtFlash(),this.updateVitals(!0)}),e.on(`starJump`,()=>this.updateVitals(!0)),e.on(`blockPlaced`,()=>{this.updateProgress(!0),this.updateVitals(!1)}),e.on(`blockBroken`,()=>{this.updateProgress(!0),this.updateVitals(!1)}),e.on(`beaconAwake`,()=>{this.updateProgress(!0),this.updateVitals(!0)}),e.on(`networkResonant`,()=>this.updateProgress(!0)),e.on(`flying`,()=>this.updateVitals(!0)),e.on(`respawn`,()=>{this._targetKey=``,this.updateVitals(!0),this.updateProgress(!0)})}},ow=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`ShiftLeft`,`ShiftRight`]);function sw(){try{let e=new Uint32Array(1);return crypto.getRandomValues(e),e[0]>>>0}catch{return Math.random()*4294967296>>>0}}function cw(e){return(Number(e)>>>0).toString(16).toUpperCase().padStart(8,`0`)}function lw(e,t=`isle`){let n=e>>>0,r=c[t]||c.isle;return`${r.adjectives[n%r.adjectives.length]}${r.nouns[Math.floor(n/r.adjectives.length)%r.nouns.length]}`}var uw=class{constructor(){this.el={canvas:document.getElementById(`game-canvas`)};let e=!!(window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches),t=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||``);this.isTouch=e||t&&(navigator.maxTouchPoints||0)>0,document.body.classList.toggle(`touch`,this.isTouch),this.icons={},this.atlas=ue();for(let e of Object.keys(d))this.icons[e]=ge(e,this.atlas,B[e],64);this.world=new ct(V),this.renderer=new g9(this.el.canvas,this.world,this.atlas,{isMobile:this.isTouch}),this.sky=new sS(this.renderer.scene,this.renderer.camera),this.fx=new dS(this.renderer.scene),this.audio=new _S,this.game=new fC({world:this.world,renderer:this.renderer,sky:this.sky,fx:this.fx,audio:this.audio}),this.worlds=this.readWorldIndex(),this.currentWorldId=null,this.currentWorldName=``,this.currentWorldRealm=`isle`,this.currentHomeRealm=`isle`,this.dimensionStates={},this.pendingDeleteId=null;let n=!1;if(this.worlds.length){let e=this.worlds[0],t=this.loadWorldSave(e.id);if(t)try{t.worldId=e.id,t.worldName=e.name,this.game.loadSession(t),this.currentWorldId=e.id,this.currentHomeRealm=t.homeRealm||`isle`,this.currentWorldRealm=t.realm||`isle`,this.currentWorldName=e.name||lw(t.seed,this.currentHomeRealm),this.dimensionStates={...t.dimensions||{}},this.game.visitedRealmCount=Object.keys(this.dimensionStates).length||1,this.game.worldName=this.currentWorldName,n=!0}catch(e){console.warn(`Save could not be loaded, generating a preview island instead.`,e)}}if(!n){let e=o[Math.floor(Math.random()*o.length)];this.game.resetSession(`survival`,sw(),e),this.currentHomeRealm=e,this.currentWorldRealm=e,this.dimensionStates={},this.game.visitedRealmCount=1,this.game.time=.47}this.state=`boot`,this.hasActiveSession=!1,this.elapsed=0,this.lastTime=performance.now(),this.saveClock=0,this.locked=!1,this._expectUnlock=!1,this.keys=new Set,this.joy={x:0,y:0},this.touchJumpHeld=!1,this.lookTouch={id:null,lastX:0,lastY:0},this.mouseDrag=null,this.input={mx:0,mz:0,jumpHeld:!1,jumpPressed:!1,downHeld:!1,sprintHeld:!1,mining:!1,placing:!1,placeQueued:!1},this.ui=new aw(this.game,{icons:this.icons,callbacks:this._uiCallbacks()}),this.ui.updateMenu(this.worlds),this.ui.updateHotbar(),this.ui.updateVitals(!0),this.ui.updateProgress(!0),this.ui.updateSoundLabels(this.audio.enabled),this.renderer.heldGroup.visible=!1,this.game.on(`death`,e=>this._onDeath(e)),this.game.on(`victory`,e=>this._onVictory(e)),this.game.on(`portalUse`,()=>{this.state===`playing`&&!this.ui.modal&&(this.audio.sfx(`open`),this.ui.openModal(`portal`))}),this._bindWindowEvents(),this.resize(),this._loop=this._loop.bind(this),requestAnimationFrame(this._loop)}_uiCallbacks(){return{onModalChange:e=>this._onModalChange(e),onNewWorld:(e,t)=>this._handleModeClick(e,t),onWorldContinue:e=>this._continueWorld(e),onWorldDelete:e=>this._requestDeleteWorld(e),onSaveNow:()=>this.manualSave(),onPortalTravel:e=>this._travelToDimension(e),onToggleHotbarPage:()=>this._toggleHotbarPage(),onConfirmOk:()=>this._handleConfirmOk(),onToMenu:()=>this._handleToMenu(),onRespawn:()=>this._handleRespawn(),onDeathMenu:()=>this._handleToMenu(),onWinMenu:()=>this._handleToMenu(),onToggleSound:()=>this._toggleSound(),onToggleFullscreen:()=>this._toggleFullscreen(),onJoystick:(e,t)=>{this.joy.x=e,this.joy.y=t,this.syncInput()},onTouchJump:e=>{e?(this.input.jumpPressed=!0,this.touchJumpHeld=!0):this.touchJumpHeld=!1,this.syncInput()},onTouchMine:e=>{this.input.mining=e,this.syncInput()},onTouchPlace:e=>{e?(this.input.placing=!0,this.input.placeQueued=!0):this.input.placing=!1,this.syncInput()},onTouchFly:()=>{this.state===`playing`&&!this.ui.modal&&(this.game.toggleFlying(this.elapsed),this.syncInput())}}}readWorldIndex(){try{let e=localStorage.getItem(t);if(!e)return[];let n=JSON.parse(e);return Array.isArray(n)?n.filter(e=>e&&typeof e.id==`string`&&(e.mode===`survival`||e.mode===`creative`)).map(e=>{let t=s[e.realm]?e.realm:`isle`,n=s[e.currentRealm]?e.currentRealm:t;return{...e,realm:t,realmName:s[t].name,currentRealm:n,currentRealmName:s[n].name,visited:Number.isFinite(e.visited)?e.visited:1,mined:Number.isFinite(e.mined)?e.mined:0}}).sort((e,t)=>(t.savedAt||0)-(e.savedAt||0)):[]}catch(e){return console.warn(`Could not read world index`,e),[]}}writeWorldIndex(e){try{localStorage.setItem(t,JSON.stringify(e))}catch(e){console.warn(`Could not write world index`,e)}}loadWorldSave(e){try{let t=localStorage.getItem(n+e);if(!t)return null;let r=JSON.parse(t);return!r||typeof r!=`object`||![2,3,4].includes(r.v)||r.mode!==`survival`&&r.mode!==`creative`?null:(r.worldId=e,this._normalizeSave(r))}catch(e){return console.warn(`Could not read world save`,e),null}}_normalizeSave(e){let t=s[e.realm]?e.realm:`isle`,n=s[e.homeRealm]?e.homeRealm:t,r=s[e.dimension]?e.dimension:t,i=e.dimensions&&typeof e.dimensions==`object`?e.dimensions:{},a={};for(let[e,t]of Object.entries(i))s[e]&&t&&typeof t==`object`&&(a[e]={mods:Array.isArray(t.mods)?t.mods:[],beaconsAwake:Array.isArray(t.beaconsAwake)?t.beaconsAwake:[],player:t.player&&typeof t.player==`object`?t.player:null,completed:!!t.completed});a[r]||(a[r]={mods:Array.isArray(e.mods)?e.mods:[],beaconsAwake:Array.isArray(e.beaconsAwake)?e.beaconsAwake:[],player:e.player&&typeof e.player==`object`?e.player:null,completed:!!e.completed});let o=a[r];return{...e,homeRealm:n,realm:r,dimension:r,dimensions:a,mods:o.mods,beaconsAwake:o.beaconsAwake,player:o.player,completed:o.completed||!!e.completed}}_metaFromSave(e,t,n){let r=(Array.isArray(e.mods)?e.mods:[]).reduce((e,t)=>e+(Array.isArray(t)&&t[1]===l.LANTERN?1:0),0),i=e.stats||{},a=s[e.homeRealm]?e.homeRealm:s[e.realm]?e.realm:`isle`,o=s[e.dimension]?e.dimension:a,c=Math.max(1,Object.keys(e.dimensions||{}).filter(e=>s[e]).length||1);return{id:t,name:n||e.worldName||lw(e.seed,a),seed:e.seed>>>0,mode:e.mode,realm:a,realmName:s[a].name,currentRealm:o,currentRealmName:s[o].name,visited:c,day:Math.max(1,e.day||1),awake:Array.isArray(e.beaconsAwake)?e.beaconsAwake.length:0,lanterns:r,placed:i.placed||0,mined:i.mined||0,completed:!!e.completed,playTime:Math.floor(e.playTime||0),savedAt:e.savedAt||Date.now()}}saveGame(t=!1){if(!this.hasActiveSession||!this.currentWorldId)return!1;try{let r=this.game.serialize();r.v=4,r.worldId=this.currentWorldId,r.worldName=this.currentWorldName,r.appVersion=e,r.savedAt=Date.now(),r.homeRealm=this.currentHomeRealm,r.dimension=this.game.world.realm,r.realm=this.game.world.realm;let i={...this.dimensionStates||{}};i[this.game.world.realm]=this.game.snapshotDimensionState(),r.dimensions=i,this.dimensionStates=i,this.game.visitedRealmCount=Object.keys(i).length,localStorage.setItem(n+this.currentWorldId,JSON.stringify(r));let a=this._metaFromSave(r,this.currentWorldId,this.currentWorldName),o=this.readWorldIndex().filter(e=>e.id!==a.id);for(o.unshift(a),o.sort((e,t)=>(t.savedAt||0)-(e.savedAt||0));o.length>16;){let e=o.pop();if(e)try{localStorage.removeItem(n+e.id)}catch{}}return this.worlds=o,this.writeWorldIndex(o),this.ui&&(this.ui.setWorlds(o),this.state===`menu`?this.ui.updateMenu(o):this.ui.modal===`worlds`&&this.ui.renderWorlds(o)),t&&this.ui&&(this.audio.sfx(`quest`),this.ui.toast({kind:`craft`,icon:`save`,elevated:!0,title:`世界已保存`,text:`「${a.name}」· ${a.currentRealmName} · 第 ${a.day} 天 · 种子 #${cw(a.seed)}`})),!0}catch(e){return console.warn(`Could not save game`,e),t&&this.ui&&this.ui.toast({kind:`info`,icon:`info`,elevated:!0,title:`保存失败`,text:`当前浏览器存储空间不足或不可用，请清理空间后再试。`}),!1}}manualSave(){this.state===`playing`&&this.hasActiveSession&&(this.saveGame(!0),this.saveClock=0)}async boot(){this.state=`boot`,this.ui.showLoading(`正在堆叠星屿的方块…`,.06),await new Promise(e=>setTimeout(e,30)),await this.renderer.buildAllChunks(e=>{let t=.06+e*.88,n=e<.55?`正在堆叠星屿的方块…`:e<.95?`正在种下星光与树影…`:`正在点亮第一盏星灯…`;this.ui.setLoading(n,t)}),this.ui.setLoading(`星光已经就位`,1),this.game.menuVisuals(.016,0),this.ui.setScreen(`menu`),this.ui.updateMenu(this.worlds),this.renderer.render(),await new Promise(e=>setTimeout(e,80)),this.ui.hideLoading(),this.state=`menu`,this.lastTime=performance.now(),this.resize()}_loop(e){requestAnimationFrame(this._loop);let t=(e-this.lastTime)/1e3;this.lastTime=e,(!Number.isFinite(t)||t<0)&&(t=0),t=Math.min(t,.05),this.elapsed+=t,this.state===`playing`?(!this.ui.modal&&!this.game.player.dead?(this._updatePlaying(t),this.saveClock+=t,this.saveClock>=5&&(this.saveClock=0,this.saveGame(!1))):this.game.idleVisuals(t,this.elapsed),this.renderer.render(),this.audio.tick(this.game.env,`game`)):this.state===`menu`&&(this.game.menuVisuals(t,this.elapsed),this.renderer.render(),this.audio.tick(this.game.env,`menu`))}_updatePlaying(e){this.syncInput(),this.game.update(e,this.input,this.elapsed),this.ui.updateHud(e)}_handleModeClick(e,t=`random`){if(this.audio.unlock(),this.audio.sfx(`ui`),this.state!==`menu`)return;let n=s[t]?t:o[Math.floor(Math.random()*o.length)];this.ui.forceCloseModal(),this.startSession({mode:e===`creative`?`creative`:`survival`,realm:n,save:null})}_continueWorld(e){if(this.state!==`menu`)return;this.audio.unlock(),this.audio.sfx(`ui`);let t=this.loadWorldSave(e),n=this.worlds.find(t=>t.id===e);t?(t.worldName=n&&n.name||t.worldName||lw(t.seed,t.homeRealm||`isle`),t.worldId=e,this.ui.forceCloseModal(),this.startSession({mode:t.mode,save:t})):(this.ui.toast({kind:`info`,icon:`info`,title:`无法读取这个世界`,text:`存档可能已被浏览器清理或损坏，请选择其他世界。`,elevated:!0}),this.worlds=this.worlds.filter(t=>t.id!==e),this.writeWorldIndex(this.worlds),this.ui.setWorlds(this.worlds),this.ui.updateMenu(this.worlds),this.ui.modal===`worlds`&&this.ui.renderWorlds(this.worlds))}_requestDeleteWorld(e){let t=this.worlds.find(t=>t.id===e);t&&(this.pendingDeleteId=e,this.audio.sfx(`ui`),this.ui.showConfirm({title:`删除这个世界？`,message:`「${t.name}」· 第 ${t.day||1} 天 · 种子 #${cw(t.seed)}。删除后，这个世界里的建筑、星灯和存档都会消失，无法恢复。`,okText:`删除世界`}))}_handleConfirmOk(){let e=this.pendingDeleteId;if(this.pendingDeleteId=null,!e)return;this.audio.sfx(`ui`);try{localStorage.removeItem(n+e)}catch{}let t=this.readWorldIndex().filter(t=>t.id!==e);this.worlds=t,this.writeWorldIndex(t),this.ui.setWorlds(t),this.ui.forceCloseModal(),this.ui.updateMenu(t),this.state===`menu`&&this.ui.openModal(`worlds`)}async startSession({mode:e=`survival`,save:t=null,realm:n=`random`}={}){if(this.state===`loading`||this.state===`boot`)return;this.state=`loading`,this.releasePointerLock(),this.clearInput(),this.ui.forceCloseModal(),this.ui.clearToasts(),this.ui.setScreen(`loading`),this.ui.showLoading(t?`正在续写你的星屿…`:`正在随机生成一座新的星屿…`,.08),await new Promise(e=>setTimeout(e,40));let r=this.currentWorldId,i=this.currentWorldName,a=this.currentWorldRealm,c=this.currentHomeRealm,l=this.dimensionStates,u=!t;try{if(t)this.currentWorldId=t.worldId,this.currentWorldRealm=t.realm||`isle`,this.currentHomeRealm=t.homeRealm||this.currentWorldRealm,this.currentWorldName=t.worldName||lw(t.seed,this.currentHomeRealm),this.dimensionStates={...t.dimensions||{}},this.game.loadSession(t);else{let t=sw(),r=s[n]?n:o[Math.floor(Math.random()*o.length)],i=lw(t,r),a=`w${Date.now().toString(36)}-${Math.floor(Math.random()*1679616).toString(36)}`;this.currentWorldId=a,this.currentHomeRealm=r,this.currentWorldRealm=r,this.currentWorldName=i,this.dimensionStates={},this.game.resetSession(e,t,r),this.game.worldName=i}if(this.currentWorldRealm=this.game.world.realm,this.game.visitedRealmCount=Math.max(1,Object.keys(this.dimensionStates||{}).length),this.game.worldName=this.currentWorldName,await this.renderer.buildAllChunks(e=>{let t=e<.55?`正在堆叠星屿的方块…`:e<.95?`正在挂起云朵与星光…`:`正在校准罗盘…`;this.ui.setLoading(t,.1+e*.86)}),this.ui.setLoading(`星光已经就位`,1),await new Promise(e=>setTimeout(e,70)),this.hasActiveSession=!0,this.saveClock=0,this.clearInput(),this.ui.setScreen(`game`),this.ui.hideLoading(),this.state=`playing`,this.renderer.heldGroup.visible=!0,this.game.idleVisuals(0,this.elapsed),this.game.updateCameraState(0,this.input),this.lastTime=performance.now(),this.ui.updateHotbar(),this.ui.updateVitals(!0),this.ui.updateProgress(!0),this.ui.updateHud(0),this.saveGame(!1),this.requestLock(),this.audio.unlock(),u){let e=this._metaFromSave(this.game.serialize(),this.currentWorldId,this.currentWorldName),t=s[this.currentWorldRealm]||s.isle,n=`种子 #${cw(this.game.world.seed)} · ${t.name} · 192×192×64`,r=`这里没有怪物打扰，可以安心挖矿、建造与看星星。`;this.game.mode===`survival`?this.ui.toast({kind:`info`,icon:t.icon,elevated:!0,title:this.currentWorldRealm===`isle`?`欢迎来到「${e.name}」`:`欢迎来到${t.name}「${e.name}」`,text:`${n}。${{isle:`先放 3 盏相连的星灯，再把共鸣星网带到信标祭坛旁。`,moon:`银紫色的月砂大陆没有海；水晶尖塔是路标，四座信标仍等你点亮。`,cloud:`青粉群岛浮在碧色浅海之间，粉叶林与浅滩里藏着矿洞与四座信标。`}[this.currentWorldRealm]} ${r}`}):this.ui.toast({kind:`info`,icon:t.icon,elevated:!0,title:`${t.name}「${e.name}」· 自由创造`,text:`${n}。全新随机地貌，只有建造与探索；所有方块无限，按 F 或飞行按钮升空。${r}`}),this.ui.toast({kind:`info`,icon:`worlds`,title:`星界之门就在前方`,text:`对准发光的星界幕右键（手机点「放置」）即可选择要去的星域。按 Q 或点「方块页」切到第 2 页，可用星界框石与星界核心自己造一座星门。`}),this.isTouch&&this.ui.toast({kind:`info`,icon:`bag`,title:`给触屏旅人的提示`,text:`左下摇杆移动，在画面上滑动环顾；采掘、放置与跳跃按钮都在右下角。`})}}catch(e){console.error(`Failed to start session`,e),this.currentWorldId=r,this.currentWorldName=i,this.currentWorldRealm=a,this.currentHomeRealm=c,this.dimensionStates=l,this.state=`menu`,this.ui.hideLoading(),this.ui.setScreen(`menu`),this.ui.updateMenu(this.worlds),this.ui.toast({kind:`info`,icon:`info`,title:`世界没有完全醒来`,text:`加载时遇到了一点问题，请再试一次。`})}}_toggleHotbarPage(){if(this.state!==`playing`||this.ui.modal)return;let e=Math.ceil(f.length/9);if(e<2)return;let t=(Math.floor(this.game.selected/9)+1)%e;this.game.setSelected(t*9),this.ui.updateHotbar(),this.ui.showHeldName(!0),this.audio.sfx(`select`)}async _travelToDimension(e){if(this.state!==`playing`||!this.hasActiveSession||!s[e])return;let t=this.game;if(e===t.world.realm){this.ui.closeModal();return}let n=t.world.realm,r=t.snapshotDimensionState();this.state=`loading`,this.releasePointerLock(),this.ui.forceCloseModal(),this.clearInput(),this.ui.clearToasts(),this.ui.setScreen(`loading`),this.ui.showLoading(`正在穿过星界之门 · ${s[e].name}…`,.08),this.audio.sfx(`portal`),await new Promise(e=>setTimeout(e,45));try{this.dimensionStates[n]=r;let i=this.dimensionStates[e]||null;t.switchDimension(e,i),this.currentWorldRealm=e,this.game.worldName=this.currentWorldName,this.game.visitedRealmCount=Object.keys(this.dimensionStates).length,await this.renderer.buildAllChunks(e=>{let t=e<.5?`正在折叠星界通道…`:e<.9?`正在铺开新的土地与星空…`:`正在校准星图…`;this.ui.setLoading(t,.1+e*.86)}),this.ui.setLoading(`星界之门已开启`,1),await new Promise(e=>setTimeout(e,65)),this.state=`playing`,this.clearInput(),this.ui.setScreen(`game`),this.ui.hideLoading(),this.renderer.heldGroup.visible=!0,this.game.idleVisuals(0,this.elapsed),this.game.updateCameraState(0,this.input),this.lastTime=performance.now(),this.ui.updateHotbar(),this.ui.updateVitals(!0),this.ui.updateProgress(!0),this.ui.updateHud(0),this.saveClock=0,this.saveGame(!1),this.requestLock(),this.audio.unlock();let a=s[e]||s.isle;this.ui.toast({kind:`info`,icon:a.icon,elevated:!0,title:`穿过星界之门 · 抵达${a.name}`,text:`${a.desc} 这里也有四座信标、十处矿洞与一座可以继续通往其他星域的星界之门。`})}catch(e){console.error(`Failed to travel through portal`,e);try{t.switchDimension(n,r),this.currentWorldRealm=n,this.game.visitedRealmCount=Math.max(1,Object.keys(this.dimensionStates).length),await this.renderer.buildAllChunks()}catch(e){console.error(`Rollback after failed travel failed`,e)}this.state=`playing`,this.ui.hideLoading(),this.ui.setScreen(`game`),this.renderer.heldGroup.visible=!0,this.game.idleVisuals(0,this.elapsed),this.game.updateCameraState(0,this.input),this.lastTime=performance.now(),this.ui.updateHotbar(),this.ui.updateHud(0),this.requestLock(),this.ui.toast({kind:`info`,icon:`info`,elevated:!0,title:`星界通道暂时不稳`,text:`这次没有穿越成功，你仍留在原来的星域。请再试一次。`})}}_handleToMenu(){this.state===`playing`&&(this.saveGame(!1),this.ui.forceCloseModal(),this.releasePointerLock(),this.clearInput(),this.ui.clearToasts(),this.hasActiveSession=!1,this.state=`menu`,this.pendingDeleteId=null,this.currentWorldId=null,this.currentWorldName=``,this.dimensionStates={},this.renderer.heldGroup.visible=!1,this.renderer.setTarget(null),this.ui.setScreen(`menu`),this.ui.updateMenu(this.worlds),this.lastTime=performance.now())}_handleRespawn(){this.state===`playing`&&(this.ui.forceCloseModal(),this.game.respawn(),this.clearInput(),this.game.idleVisuals(0,this.elapsed),this.game.updateCameraState(0,this.input),this.lastTime=performance.now(),this.requestLock(),this.saveGame(!1))}_onModalChange(e){this.clearInput(),e?(this.releasePointerLock(),this.state===`playing`&&this.saveGame(!1)):(this.pendingDeleteId=null,this.state===`playing`&&(this.lastTime=performance.now(),this.requestLock()))}_onDeath(){this.state===`playing`&&this.ui.openModal(`death`)}_onVictory(e){this.state===`playing`&&(this.ui.modal||(this.audio.sfx(`win`),this.ui.showWin(e)))}syncInput(){let e=this.keys,t=(e.has(`KeyD`)||e.has(`ArrowRight`)?1:0)-(e.has(`KeyA`)||e.has(`ArrowLeft`)?1:0),n=(e.has(`KeyW`)||e.has(`ArrowUp`)?1:0)-(e.has(`KeyS`)||e.has(`ArrowDown`)?1:0),r=t+this.joy.x,i=n+this.joy.y,a=Math.hypot(r,i);a>1&&(r/=a,i/=a),this.input.mx=r,this.input.mz=i,this.input.jumpHeld=e.has(`Space`)||this.touchJumpHeld,this.input.downHeld=e.has(`ShiftLeft`)||e.has(`ShiftRight`),this.input.sprintHeld=this.input.downHeld}clearInput(){this.keys.clear(),this.joy.x=0,this.joy.y=0,this.touchJumpHeld=!1,this.lookTouch.id=null,this.mouseDrag=null;for(let e of Object.keys(this.input))typeof this.input[e]==`boolean`?this.input[e]=!1:this.input[e]=0;this.ui&&this.ui.resetTouchControls()}releasePointerLock(){if(document.pointerLockElement){this._expectUnlock=!0;try{document.exitPointerLock()}catch{}}}requestLock(){if(!this.isTouch&&!(this.state!==`playing`||this.ui.modal)&&document.pointerLockElement!==this.el.canvas)try{let e=this.el.canvas.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}_onPointerLockChange(){let e=this.locked;this.locked=document.pointerLockElement===this.el.canvas,this.locked||(this.input.mining=!1,this.input.placing=!1,this.input.placeQueued=!1,this.mouseDrag=null,e&&this.state===`playing`&&!this.ui.modal&&!this._expectUnlock&&this.ui.openModal(`pause`)),this._expectUnlock=!1}_keyDown(e){let t=e.code;if((e.ctrlKey||e.metaKey)&&t===`KeyS`){e.preventDefault(),this.state===`playing`&&this.hasActiveSession&&this.manualSave();return}if(t===`Escape`){e.preventDefault(),this._handleEscape();return}let n=this.ui.modal;if(n)n===`bag`&&(t===`KeyE`||t===`Tab`)||n===`map`&&t===`KeyM`?(e.preventDefault(),this.ui.closeModal()):n===`confirm`&&(t===`Enter`||t===`NumpadEnter`)?(e.preventDefault(),this._handleConfirmOk()):n===`win`&&(t===`Enter`||t===`NumpadEnter`)&&(e.preventDefault(),this.ui.closeModal());else if(this.state===`playing`){if(ow.has(t))t===`Space`&&!e.repeat&&(this.input.jumpPressed=!0),this.keys.add(t),this.syncInput(),e.preventDefault();else if(!e.repeat){if(/^Digit[1-9]$/.test(t)){let n=Math.floor(this.game.selected/9)*9+Number(t.slice(5))-1;n<f.length&&(this.game.setSelected(n),this.ui.updateHotbar(),this.ui.showHeldName(!0)),e.preventDefault()}else if(t===`KeyE`||t===`Tab`)e.preventDefault(),this.audio.sfx(`open`),this.ui.openModal(`bag`);else if(t===`KeyM`)e.preventDefault(),this.audio.sfx(`open`),this.ui.openModal(`map`);else if(t===`KeyF`)this.game.mode===`creative`&&(this.game.toggleFlying(this.elapsed),this.syncInput());else if(t===`KeyH`){let e=this.game.eatApple();e.reason===`full`&&this.ui.toast({kind:`info`,icon:`leaf`,title:`现在精神很好`,text:`等需要的时候再吃苹果吧。`}),e.reason===`none`&&this.ui.toast({kind:`info`,icon:`leaf`,title:`背包里没有苹果`,text:`摇一摇星纹树的树叶，也许能找到几个。`})}else t===`KeyQ`&&(e.preventDefault(),this._toggleHotbarPage())}}}_keyUp(e){ow.has(e.code)&&(this.keys.delete(e.code),this.syncInput())}_handleEscape(){if(this.ui.modal){if(this.ui.modal===`death`)return;this.ui.closeModal()}else this.state===`playing`&&(this.audio.sfx(`ui`),this.ui.openModal(`pause`))}_canvasPointerDown(e){if(this.audio.unlock(),!(this.state!==`playing`||this.ui.modal)){if(e.pointerType===`touch`){if(this.lookTouch.id!==null)return;this.lookTouch.id=e.pointerId,this.lookTouch.lastX=e.clientX,this.lookTouch.lastY=e.clientY;try{this.el.canvas.setPointerCapture(e.pointerId)}catch{}e.preventDefault()}else e.pointerType===`mouse`&&(this.locked||(this.requestLock(),this.mouseDrag={pointerId:e.pointerId,lastX:e.clientX,lastY:e.clientY,button:e.button}),e.button===0?this.input.mining=!0:e.button===2&&(this.input.placing=!0,this.input.placeQueued=!0),e.preventDefault())}}_canvasPointerMove(e){if(!(this.state!==`playing`||this.ui.modal)){if(e.pointerType===`touch`){if(this.lookTouch.id!==e.pointerId)return;let t=e.clientX-this.lookTouch.lastX,n=e.clientY-this.lookTouch.lastY;this.lookTouch.lastX=e.clientX,this.lookTouch.lastY=e.clientY,this.game.player.rotateLook(t,n,.0052),e.preventDefault()}else if(e.pointerType===`mouse`&&!this.locked&&this.mouseDrag&&this.mouseDrag.pointerId===e.pointerId){let t=e.clientX-this.mouseDrag.lastX,n=e.clientY-this.mouseDrag.lastY;this.mouseDrag.lastX=e.clientX,this.mouseDrag.lastY=e.clientY,this.game.player.rotateLook(t,n,.0038)}}}_canvasPointerUp(e){if(e.pointerType===`touch`){if(this.lookTouch.id===e.pointerId){this.lookTouch.id=null;try{this.el.canvas.releasePointerCapture(e.pointerId)}catch{}}}else this.mouseDrag&&this.mouseDrag.pointerId===e.pointerId&&(this.mouseDrag=null)}_windowPointerUp(e){e.pointerType===`mouse`&&(e.button===0&&(this.input.mining=!1),e.button===2&&(this.input.placing=!1),e.type===`pointercancel`&&(this.input.mining=!1,this.input.placing=!1,this.input.placeQueued=!1))}_mouseMove(e){if(this.state!==`playing`||this.ui.modal||!this.locked)return;let t=e.movementX||0,n=e.movementY||0;this.game.player.rotateLook(t,n,.0022)}_wheel(e){if(this.state!==`playing`||this.ui.modal)return;e.preventDefault();let t=e.deltaY>0?1:-1,n=(this.game.selected+t+f.length)%f.length;this.game.setSelected(n),this.ui.updateHotbar(),this.ui.showHeldName(!0)}_bindWindowEvents(){let e=this.el.canvas;window.addEventListener(`keydown`,e=>this._keyDown(e)),window.addEventListener(`keyup`,e=>this._keyUp(e)),window.addEventListener(`blur`,()=>{this.clearInput()}),document.addEventListener(`mousemove`,e=>this._mouseMove(e)),e.addEventListener(`pointerdown`,e=>this._canvasPointerDown(e)),e.addEventListener(`pointermove`,e=>this._canvasPointerMove(e)),e.addEventListener(`pointerup`,e=>this._canvasPointerUp(e)),e.addEventListener(`pointercancel`,e=>this._canvasPointerUp(e)),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`pointerup`,e=>this._windowPointerUp(e)),window.addEventListener(`pointercancel`,e=>this._windowPointerUp(e)),window.addEventListener(`wheel`,e=>this._wheel(e),{passive:!1}),window.addEventListener(`resize`,()=>this.resize()),window.visualViewport&&window.visualViewport.addEventListener(`resize`,()=>this.resize()),document.addEventListener(`pointerlockchange`,()=>this._onPointerLockChange()),document.addEventListener(`pointerlockerror`,()=>{this.locked=!1}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.saveGame(!1),this.clearInput()):this.lastTime=performance.now()}),window.addEventListener(`beforeunload`,()=>this.saveGame(!1)),window.addEventListener(`pointerdown`,()=>this.audio.unlock(),{passive:!0}),window.addEventListener(`keydown`,()=>this.audio.unlock()),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.ui.toast({kind:`info`,icon:`info`,title:`图形上下文暂时离开`,text:`请刷新页面重新进入星屿。你的进度已经自动保存。`})})}resize(){let e=Math.max(1,window.innerWidth||document.documentElement.clientWidth||1),t=Math.max(1,window.innerHeight||document.documentElement.clientHeight||1);this.renderer.resize(e,t),this.ui&&(this.ui._slowTimer=0)}_toggleSound(){this.audio.unlock();let e=this.audio.toggle();this.ui.updateSoundLabels(e),e&&this.audio.sfx(`ui`)}async _toggleFullscreen(){try{document.fullscreenElement?document.exitFullscreen&&await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():this.ui.toast({kind:`info`,icon:`info`,title:`已经是沉浸式游玩`,text:`当前设备不支持网页全屏。把手机横过来，或使用主屏幕上的星灯屿图标，就可以更沉浸地游玩。`})}catch{this.ui.toast({kind:`info`,icon:`info`,title:`已经是沉浸式游玩`,text:`当前设备不支持网页全屏。把手机横过来，或使用主屏幕上的星灯屿图标，就可以更沉浸地游玩。`})}setTimeout(()=>this.resize(),120)}};(async function(){try{let e=new uw;window.__STARLIGHT__={app:e,game:e.game,world:e.world,renderer:e.renderer,sky:e.sky,fx:e.fx,ui:e.ui,audio:e.audio,async start(t=`survival`,n=!1){return e.ui.forceCloseModal(),e.startSession({mode:t,save:null})},teleport(t,n,r=null){r===null?e.game.player.teleportTo(t,n):(e.game.player.pos.set(t+.5,r,n+.5),e.game.player.vel.set(0,0,0),e.game.player.onGround=e.game.player._collidesAt(t+.5,r-.02,n+.5),e.game.player.fallPeak=r),e.game.idleVisuals(0,e.elapsed),e.game.updateCameraState(0,e.input)},lookAt(t,n,r,i=!1){let a=e.game.player.eyePosition,o=t-a.x,s=n-a.y,c=r-a.z;e.game.player.yaw=Math.atan2(-o,-c),e.game.player.pitch=Math.atan2(s,Math.hypot(o,c)),i&&(e.game.player.yaw=Math.atan2(-(t-e.game.player.pos.x),-(r-e.game.player.pos.z))),e.game.updateCameraState(0,e.input)},setTime(t){e.game.time=(Number(t)%1+1)%1,e.game.idleVisuals(0,e.elapsed)},give(t,n=1){e.game.addItem(t,n)},placeLantern(t,n,r){e.game.world.setBlock(t,n,r,11,!0),e.renderer.onBlockChanged(t,r),e.game.mechanics.recompute({checkBeacons:!0}),e.game._lastFov=-1},select(t){e.game.setSelected(t),e.ui.updateHotbar()},save(){return e.saveGame(!0)}},await e.boot();let t=!!(window.Capacitor&&typeof window.Capacitor.isNativePlatform==`function`&&window.Capacitor.isNativePlatform());if(`serviceWorker`in navigator&&/^https?:$/.test(window.location.protocol)&&!t)try{let e=new URL(`./sw.js`,window.location.href).href;navigator.serviceWorker.register(e,{scope:`./`}).catch(e=>{console.warn(`离线缓存暂不可用`,e)})}catch{}}catch(e){console.error(`星灯屿启动失败`,e);let t=document.getElementById(`loading-label`);t&&(t.textContent=`星屿没能醒来：请用支持 WebGL 的现代浏览器打开，例如 Chrome、Edge 或 Safari。`,t.style.maxWidth=`520px`,t.style.color=`#ffd3b5`,t.style.lineHeight=`1.8`);let n=document.getElementById(`loading-bar-fill`);n&&(n.style.background=`#e8a571`)}})();