document.getElementById("stringForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const address = document.getElementById("address").value.trim();

  // Name handling
  document.getElementById("originalName").textContent = name;
  document.getElementById("paddedName").textContent = name.padStart(15, "*").padEnd(20, "*");
  document.getElementById("capitalizedName").textContent = name.split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
  document.getElementById("nameArray").textContent = Array.from(name).join(", ");

  // Address handling
  document.getElementById("originalAddress").textContent = address;
  document.getElementById("reversedAddress").textContent = address.split("").reverse().join("");
  document.getElementById("splitAddress").textContent = address.split(/[\s,.-]+/).join(", ");
  document.getElementById("containsStreet").textContent = address.includes("Street") ? "Yes" : "No";
  document.getElementById("startsNo").textContent = address.startsWith("No") ? "Yes" : "No";
  document.getElementById("endsIndia").textContent = address.endsWith("India") ? "Yes" : "No";
  document.getElementById("replaceRoad").textContent = address.replace(/road/gi, "Rd.");

  // Show results
  document.getElementById("results").style.display = "block";
});
