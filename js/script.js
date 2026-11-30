// Shared loot array: the single source of truth for loot
let loot = [];

// Validate input, add the item to the array, then update the screen
function addLoot() {
  let name = document.getElementById("lootName").value.trim();
  let valueText = document.getElementById("lootValue").value;
  let quantityText = document.getElementById("lootQuantity").value;
  let value = Number(valueText);
  let quantity = Number(quantityText);
  let message = document.getElementById("message");

  if (name === "") {
    message.innerText = "Loot name cannot be empty.";
    return;
  }
  if (valueText === "" || isNaN(value) || !isFinite(value)) {
    message.innerText = "Loot value must be a valid number.";
    return;
  }
  if (value < 0) {
    message.innerText = "Loot value cannot be negative.";
    return;
  }
  if (quantityText === "" || isNaN(quantity) || quantity % 1 !== 0 || quantity < 1) {
    message.innerText = "Quantity must be a whole number of 1 or more.";
    return;
  }

  message.innerText = "";
  loot.push({ name: name, value: value, quantity: quantity });

  document.getElementById("lootName").value = "";
  document.getElementById("lootValue").value = "";
  document.getElementById("lootQuantity").value = "";

  updateUI();
}

// Remove the chosen item from the array, then update the screen
function removeLoot(index) {
  loot.splice(index, 1);
  updateUI();
}

// Reads the state and draws everything on the page
function updateUI() {
  // 1. Calculate totals
  let total = 0;
  for (let i = 0; i < loot.length; i++) {
    total += loot[i].value * loot[i].quantity;
  }

  // 2. Render loot list
  let lootRows = document.getElementById("lootRows");
  lootRows.innerHTML = "";
  for (let i = 0; i < loot.length; i++) {
    let row = document.createElement("div");
    row.className = "loot-row";

    let nameCell = document.createElement("div");
    nameCell.className = "loot-cell";
    nameCell.innerText = loot[i].name;

    let valueCell = document.createElement("div");
    valueCell.className = "loot-cell";
    valueCell.innerText = loot[i].value.toFixed(2);

    let quantityCell = document.createElement("div");
    quantityCell.className = "loot-cell";
    quantityCell.innerText = loot[i].quantity;

    let actionCell = document.createElement("div");
    actionCell.className = "loot-cell loot-actions";

    let removeBtn = document.createElement("button");
    removeBtn.innerText = "Remove";
    removeBtn.addEventListener("click", function () {
      removeLoot(i);
    });

    actionCell.appendChild(removeBtn);
    row.appendChild(nameCell);
    row.appendChild(valueCell);
    row.appendChild(quantityCell);
    row.appendChild(actionCell);
    lootRows.appendChild(row);
  }

  // 3. Calculate split
  let partyText = document.getElementById("partySize").value;
  let party = Number(partyText);
  let partyValid = true;
  if (partyText === "" || isNaN(party) || party % 1 !== 0 || party < 1) {
    partyValid = false;
  }
  let perMember = 0;
  if (partyValid) {
    perMember = total / party;
  }

  document.getElementById("listTotal").innerText = total.toFixed(2);
  document.getElementById("splitTotal").innerText = total.toFixed(2);
  document.getElementById("perMember").innerText = perMember.toFixed(2);

  // 4. Enable/disable Split button
  let hasLoot = loot.length > 0;
  if (hasLoot && partyValid) {
    document.getElementById("splitLoot").disabled = false;
  } else {
    document.getElementById("splitLoot").disabled = true;
  }

  // 5. Show/hide results
  if (hasLoot) {
    document.getElementById("noLootMessage").classList.add("hidden");
    document.getElementById("lootTable").classList.remove("hidden");
    document.getElementById("listTotalRow").classList.remove("hidden");
  } else {
    document.getElementById("noLootMessage").classList.remove("hidden");
    document.getElementById("lootTable").classList.add("hidden");
    document.getElementById("listTotalRow").classList.add("hidden");
  }

  if (hasLoot && partyValid) {
    document.getElementById("splitResults").classList.remove("hidden");
  } else {
    document.getElementById("splitResults").classList.add("hidden");
  }

  if (partyValid) {
    document.getElementById("partyMessage").innerText = "";
  } else {
    document.getElementById("partyMessage").innerText = "Enter a whole number of party members, 1 or more, to split the loot.";
  }
}

document.getElementById("addLoot").addEventListener("click", addLoot);
document.getElementById("splitLoot").addEventListener("click", updateUI);
document.getElementById("partySize").addEventListener("input", updateUI);

updateUI();
