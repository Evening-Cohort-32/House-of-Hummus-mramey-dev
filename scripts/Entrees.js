export const EntreeChoices = async () => {
  const response = await fetch("http://localhost:8088/entrees");
  const entrees = await response.json();
  let html = `
    <div class ="order-input">
    <h2>Entrees</h2>`;

  html += entrees
    .map(
      (entree) => `
    <div>
        <input type="radio" 
        name="selectedEntree" 
        value="${entree.id}"
        />
        ${entree.name} ($${entree.price.toFixed(2)})
        </div>
    
    `,
    )
    .join("");

  /* for loop:

  for (const entree of entrees) {
    html += `
    <div>
        <input type="radio" 
        name="selectedEntree" 
        value="${entree.id}"
        />
        ${entree.name} ($${entree.price.toFixed(2)})
        </div>`;
    }
    */

  html += `</div>`;

  return html;
};
