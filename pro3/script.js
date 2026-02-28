const upload = document.getElementById("upload");
const origCanvas = document.getElementById("original");
const enhCanvas = document.getElementById("enhanced");
const line = document.getElementById("line");

const oCtx = origCanvas.getContext("2d");
const eCtx = enhCanvas.getContext("2d");

let img = new Image();
let dragging = false;

upload.addEventListener("change", e => {
  const file = e.target.files[0];
  const reader = new FileReader();
  reader.onload = () => img.src = reader.result;
  reader.readAsDataURL(file);
});

img.onload = () => {
  [origCanvas, enhCanvas].forEach(c => {
    c.width = img.width;
    c.height = img.height;
  });

  oCtx.drawImage(img, 0, 0);
  eCtx.drawImage(img, 0, 0);
};

// Enhance effect
document.getElementById("enhance").onclick = () => {
  let data = eCtx.getImageData(0,0,enhCanvas.width,enhCanvas.height);
  let d = data.data;

  for(let i=0;i<d.length;i+=4){
    d[i]+=20;
    d[i+1]+=20;
    d[i+2]+=20;
    d[i]=((d[i]-128)*1.2)+128;
    d[i+1]=((d[i+1]-128)*1.2)+128;
    d[i+2]=((d[i+2]-128)*1.2)+128;
  }
  eCtx.putImageData(data,0,0);
};

// Drag logic
line.addEventListener("mousedown", ()=> dragging=true);
window.addEventListener("mouseup", ()=> dragging=false);

window.addEventListener("mousemove", e=>{
  if(!dragging) return;

  const rect = origCanvas.getBoundingClientRect();
  let x = e.clientX - rect.left;
  x = Math.max(0, Math.min(x, rect.width));

  const percent = (x / rect.width) * 100;

  enhCanvas.style.clipPath = `inset(0 ${100-percent}% 0 0)`;
  line.style.left = percent + "%";
});
