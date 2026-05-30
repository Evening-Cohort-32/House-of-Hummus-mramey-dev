export const SideChoices = async () => {
  const response = await fetch("http://localhost:8088/sides");
  const sides = await response.json();
  let html = `
    <div class ="order-input">
    <h2>Sides</h2>`;

  html += sides
    .map(
      (side) => `
        <div>
         <input type="radio"
            name="selectedSide" 
            value="${side.id}"
        />
        ${side.title} ($${side.price.toFixed(2)})
        </div>

`,
    )
    .join("");

  /* for (const side of sides) {
    html += `
    <div>
        <input type="radio" 
        name="selectedSide" 
        value="${side.id}"
        />
        ${side.title} ($${side.price.toFixed(2)})
        </div>`;
  } */
  html += `</div>`;

  return html;
};
