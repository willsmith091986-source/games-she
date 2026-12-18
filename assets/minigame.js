(function(){
"use strict";

/* Danh sách phần thưởng. Mỗi lượt chạm 1 ô sẽ random 1 phần thưởng trong danh sách này cho riêng ô đó — tỉ lệ trúng luôn là 100%.
   Để gắn ảnh quà thật: điền đường dẫn vào "img" (vd "./assets/images/qua-set-cam.webp").
   Để trống "img" thì khu vực quà sẽ hiện placeholder hộp quà 🎁 mặc định. */
var PRIZES = [
 { name: "Xoài nhúng sô-cô-la túi 50g",          img: "" },
 { name: "Chuối phủ sô-cô-la sữa túi 50g",       img: "" },
 { name: "Sô-cô-la viên nhân dâu túi 50g",       img: "" },
 { name: "Sô-cô-la viên hạt sen túi 50g",        img: "" },
 { name: "Sô-cô-la hạt điều tiramisu túi 50g",   img: "" },
 { name: "Sô-cô-la macca tiramisu túi 50g",      img: "" },
 { name: "Mã giảm giá 10%",                       img: "" },
 { name: "Mã giảm giá 20%",                       img: "" },
 { name: "Mã giảm giá 30%",                       img: "" }
];

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

var board = document.getElementById("mgBoard");
var hint = document.getElementById("mgHint");
var result = document.getElementById("mgResult");
var resultImg = document.getElementById("mgResultImg");
var resultName = document.getElementById("mgResultName");
var replayBtn = document.getElementById("mgReplay");
var fxCanvas = document.getElementById("mgFx");
if(!board) return;
var tiles = Array.prototype.slice.call(board.querySelectorAll(".tile"));
var played = false;

function randomPrize(){
 return PRIZES[Math.floor(Math.random() * PRIZES.length)];
}

function paintTileBack(tile, prize){
 var img = tile.querySelector(".tile-prize-img");
 var name = tile.querySelector(".tile-prize-name");
 name.textContent = prize.name;
 if(prize.img){
  img.style.backgroundImage = "url('" + prize.img + "')";
  img.setAttribute("data-has-img", "1");
 } else {
  img.style.backgroundImage = "";
  img.removeAttribute("data-has-img");
 }
}

function paintResult(prize){
 resultName.textContent = prize.name;
 if(prize.img){
  resultImg.style.backgroundImage = "url('" + prize.img + "')";
  resultImg.setAttribute("data-has-img", "1");
 } else {
  resultImg.style.backgroundImage = "";
  resultImg.removeAttribute("data-has-img");
 }
}

/* --- Pháo hoa: vật lý Rocket/explode() copy từ
   phygital-tapquest-project/tapquest-bana/public/bana-v4/stitch_tapquest_cinematic_ui_design/
   tapquest_vuon_thien_thai_immersive_glass/code.html — bảng màu "Lễ hội / Tết (Ấm áp & Sang trọng)":
   đỏ son, vàng đồng đậm, cam cháy, tím mận. */
var fwAnimationFrameId = null;
var fwResizeHandler = null;

function startFireworks(){
 var canvas = fxCanvas;
 if(!canvas) return;
 var ctx = canvas.getContext("2d");

 function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
 }
 resizeCanvas();
 fwResizeHandler = resizeCanvas;
 window.addEventListener("resize", fwResizeHandler);
 window.addEventListener("orientationchange", fwResizeHandler);

 var fireworkRockets = [];
 var fireworkParticles = [];
 var colors = ["#E63946", "#D97706", "#F97316", "#9D174D"];

 function Rocket(){
  this.x = Math.random() * canvas.width;
  this.y = canvas.height;
  this.targetY = canvas.height * 0.15 + Math.random() * (canvas.height * 0.35);
  this.speed = 7 + Math.random() * 6;
  this.angle = Math.atan2(this.targetY - this.y, (canvas.width / 2 + (Math.random() - 0.5) * 120) - this.x);
  this.active = true;
 }
 Rocket.prototype.update = function(){
  this.x += Math.cos(this.angle) * this.speed;
  this.y += Math.sin(this.angle) * this.speed;

  ctx.beginPath();
  ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(48, 32, 22, 0.75)";
  ctx.fill();

  if(this.y <= this.targetY || this.x < 0 || this.x > canvas.width){
   this.active = false;
   this.explode();
  }
 };
 Rocket.prototype.explode = function(){
  var numParticles = 35 + Math.floor(Math.random() * 25);
  var color = colors[Math.floor(Math.random() * colors.length)];
  for(var i = 0; i < numParticles; i++){
   var angle = Math.random() * Math.PI * 2;
   var speed = 1 + Math.random() * 5.5;
   fireworkParticles.push({
    x: this.x,
    y: this.y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    color: color,
    radius: 1 + Math.random() * 1.5,
    alpha: 1,
    decay: 0.02 + Math.random() * 0.025
   });
  }
 };

 function spawnRocket(){
  if(fireworkRockets.length < 3 && Math.random() < 0.035){
   fireworkRockets.push(new Rocket());
  }
 }

 function animate(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  spawnRocket();

  fireworkRockets = fireworkRockets.filter(function(r){ return r.active; });
  fireworkRockets.forEach(function(r){ r.update(); });

  fireworkParticles.forEach(function(p){
   p.x += p.vx;
   p.y += p.vy + 0.05;
   p.vx *= 0.97;
   p.vy *= 0.97;
   p.alpha -= p.decay;

   if(p.alpha > 0){
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 5;
    ctx.shadowColor = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
   }
  });

  fireworkParticles = fireworkParticles.filter(function(p){ return p.alpha > 0; });
  fwAnimationFrameId = window.requestAnimationFrame(animate);
  canvas.dataset.animationId = fwAnimationFrameId;
 }

 animate();
}

function stopFireworks(){
 var canvas = fxCanvas;
 if(fwResizeHandler){
  window.removeEventListener("resize", fwResizeHandler);
  window.removeEventListener("orientationchange", fwResizeHandler);
  fwResizeHandler = null;
 }
 if(canvas && canvas.dataset.animationId){
  window.cancelAnimationFrame(parseInt(canvas.dataset.animationId));
  var ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  delete canvas.dataset.animationId;
 }
}

/* --- Game: chạm 1 ô, chỉ ô đó mở quà --- */
function playTile(tile){
 if(played) return;
 played = true;
 var prize = randomPrize();
 paintTileBack(tile, prize);
 tile.classList.add("flipped");
 hint.textContent = "Đã mở quà!";

 window.setTimeout(function(){
  paintResult(prize);
  result.hidden = false;
  startFireworks();
 }, 550);
}

function resetBoard(){
 played = false;
 tiles.forEach(function(tile){ tile.classList.remove("flipped"); });
 hint.textContent = "Chạm vào 1 ô bất kỳ để mở quà";
 result.hidden = true;
 stopFireworks();
}

tiles.forEach(function(tile){
 tile.addEventListener("click", function(){ playTile(tile); });
});
if(replayBtn) replayBtn.addEventListener("click", resetBoard);
})();
