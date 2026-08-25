const desserts = [
  {name:"ข้าวเหนียวมะม่วง",price:"฿89",emoji:"🥭",cat:"popular",desc:"ข้าวเหนียวมูนหอมกะทิ เสิร์ฟคู่มะม่วงสุกหวานฉ่ำ"},
  {name:"ลูกชุบ",price:"฿69",emoji:"🍡",cat:"classic",desc:"ขนมไทยสีสันสดใส รูปทรงผลไม้น่ารัก"},
  {name:"ทองหยิบ",price:"฿59",emoji:"🌼",cat:"classic",desc:"ขนมมงคลสีทอง เนื้อนุ่ม หอมหวานละมุน"},
  {name:"บัวลอยมะพร้าวอ่อน",price:"฿79",emoji:"🥥",cat:"cold",desc:"บัวลอยแป้งนุ่มในน้ำกะทิหอม พร้อมมะพร้าวอ่อน"},
  {name:"ทองหยอด",price:"฿59",emoji:"🟡",cat:"classic",desc:"เม็ดทองหยอดนุ่ม หอมไข่และน้ำเชื่อม"},
  {name:"ทับทิมกรอบ",price:"฿75",emoji:"🍧",cat:"cold",desc:"ทับทิมกรอบกรุบ ๆ กับกะทิหอมและน้ำแข็งเย็น"},
  {name:"ฝอยทอง",price:"฿65",emoji:"🍰",cat:"popular",desc:"เส้นฝอยทองละเอียด หวานกำลังดี"},
  {name:"สาคูเปียกลำไย",price:"฿69",emoji:"🍨",cat:"cold",desc:"สาคูนุ่มกับลำไยและกะทิหอมมัน"}
];

function cardHTML(d){
  return `<article class="card menu-item" data-cat="${d.cat}">
    <div class="card-img">${d.emoji}</div>
    <div class="card-body"><span class="price">${d.price}</span><h3>${d.name}</h3><p>${d.desc}</p></div>
  </article>`;
}

const popular = document.querySelector("#popular");
if(popular) popular.innerHTML = desserts.filter(d=>d.cat==="popular" || d.name==="ลูกชุบ").slice(0,3).map(cardHTML).join("");

const menuList = document.querySelector("#menu-list");
if(menuList){
  menuList.innerHTML = desserts.map(cardHTML).join("");
  document.querySelectorAll(".filter-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
      document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      const filter=btn.dataset.filter;
      document.querySelectorAll(".menu-item").forEach(item=>{
        item.classList.toggle("hidden", filter!=="all" && item.dataset.cat!==filter);
      });
    });
  });
}

const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
if(toggle) toggle.addEventListener("click",()=>nav.classList.toggle("open"));

document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>nav?.classList.remove("open")));
