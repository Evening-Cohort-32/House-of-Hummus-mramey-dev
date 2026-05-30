// Fetch purchase data

export const Sales = async () => {
  const purchases = await fetch("http://localhost:8088/purchases").then((res) =>
    res.json(),
  );

  // Fetch menu data

  const entrees = await fetch("http://localhost:8088/entrees").then((res) =>
    res.json(),
  );
  const vegetables = await fetch("http://localhost:8088/vegetables").then(
    (res) => res.json(),
  );
  const sides = await fetch("http://localhost:8088/sides").then((res) =>
    res.json(),
  );

  // Calculate totals and generate receipt HTML

  let salesDivs = purchases.map((purchase) => {
    const entree = entrees.find((entree) => entree.id === purchase.entreeId);

    const vegetable = vegetables.find(
      (vegetable) => vegetable.id === purchase.vegetableId,
    );

    const side = sides.find((side) => side.id === purchase.sideId);

    const total = entree.price + vegetable.price + side.price;

    return `<div>Receipt #${purchase.id} = $${total.toFixed(2)}</div>`;
  });

  salesDivs = salesDivs.join("");

  return salesDivs;
};
