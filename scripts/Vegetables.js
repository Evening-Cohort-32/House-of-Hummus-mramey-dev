export const VeggieChoices = async () => {
  const response = await fetch("http://localhost:8088/vegetables");
  const veggies = await response.json();
  let html = `
    <div class ="order-input">
    <h2>Vegetables</h2>`;

  //map()
  html += veggies
    .map(
      (veggie) => `
        <div>
            <input type="radio" 
                name="selectedVegetable" 
                value="${veggie.id}"
            />
            ${veggie.type} ($${veggie.price.toFixed(2)})
         </div>
        `,
    )
    .join("");

  /* for loop example:
  
  for (const veggie of veggies) {
    html += `
    <div>
        <input type="radio" 
        name="selectedVegetable" 
        value="${veggie.id}"
        />
        ${veggie.type} ($${veggie.price.toFixed(2)})
        </div>`;
  }
    */

  html += `</div>`;

  return html;
};
