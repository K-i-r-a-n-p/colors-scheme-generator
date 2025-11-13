const btnEl = document.getElementById("btn");
const colorPicker = document.getElementById("color-picker");
const colorMode = document.getElementById("mySelect");
const mainEl = document.getElementById("main");

btnEl.addEventListener("click", function() {
  fetch(`https://www.thecolorapi.com/scheme?hex=${colorPicker.value.slice(1)}&mode=${colorMode.value}`)
    .then(res => res.json())
    .then(datas => {
      mainEl.innerHTML = "";
      const colors = datas.colors.map(c => c.hex.value);
      const count = colors.length;

      for (let i = 0; i < count; i++) {
        const color = colors[i]
        mainEl.innerHTML += `
          <div class="color-block" data-color="${color}">
            <div class="color-box" style="background-color:${color}" data-color="${color}"></div>
            <p data-color="${color}">${color}</p>
          </div>
        `;
      }

      const colorElements = document.querySelectorAll("[data-color]");
      colorElements.forEach(el => {
        el.addEventListener("click", function() {
          const colorCode = this.getAttribute("data-color");
          navigator.clipboard.writeText(colorCode).then(() => {
            alert(`${colorCode} copied to clipboard!`);
          });
        });
      });
    });
});
