// Yazı boyutu: yalnızca bu cihazda hatırlanır.
const kok = document.documentElement;
const dugme = document.querySelector(".boyut");
const yaz = () => { dugme.textContent = kok.classList.contains("buyuk") ? "Yazıyı küçült" : "Yazıyı büyüt"; };
yaz();
dugme.hidden = false;
dugme.addEventListener("click", () => {
  const buyuk = kok.classList.toggle("buyuk");
  try { localStorage.setItem("buyukYazi", buyuk ? "1" : ""); } catch {}
  yaz();
});

// Linkle gelinen hizmeti açık göster.
const ac = () => {
  const hedef = location.hash && document.getElementById(location.hash.slice(1));
  if (hedef && hedef.tagName === "DETAILS") { hedef.open = true; hedef.scrollIntoView(); }
};
ac();
addEventListener("hashchange", ac);
