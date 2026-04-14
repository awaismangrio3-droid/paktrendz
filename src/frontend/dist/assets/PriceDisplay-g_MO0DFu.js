import "./index-DXtAS-rr.js";
function formatPKR(amount) {
  const num = typeof amount === "bigint" ? Number(amount) : amount;
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0
  }).format(num);
}
export {
  formatPKR as f
};
